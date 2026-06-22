import { HttpClient } from '@angular/common/http';
import { Injectable, signal } from '@angular/core';
import { tap } from 'rxjs';
import { getAppConfig } from '../core/services/config/config.service';
import { AuthResponse, LoginCredentials, LoggedInUser } from './auth.model';

interface PersistedSession {
  token: string;
  expiresAt: number;
  user: LoggedInUser | null;
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly API_URL = `${getAppConfig().apiUrl}/auth`;

  // Chave usada no localStorage para persistir a sessão
  // @todo: Altere para um nome único do seu projeto
  private readonly STORAGE_KEY = 'rml.auth.session';

  // Tempo de sessão: 8 horas
  private readonly SESSION_TTL_MS = 8 * 60 * 60 * 1000;

  private readonly _token = signal<string | null>(null);
  private readonly _user = signal<LoggedInUser | null>(null);

  readonly token = this._token.asReadonly();
  readonly user = this._user.asReadonly();

  constructor(private readonly http: HttpClient) {
    this.hydrateSession();
  }

  login(credentials: LoginCredentials) {
    return this.http.post<AuthResponse>(`${this.API_URL}/login`, credentials).pipe(
      tap((response: AuthResponse) => {
        if (response.token) {
          const user: LoggedInUser = { name: response.name, email: response.email, profile: response.profile };
          this.persistSession(response.token, user);
        }
      })
    );
  }

  isAuthenticated(): boolean {
    return !!this._token();
  }

  clearSession(): void {
    this._token.set(null);
    this._user.set(null);
    try {
      localStorage.removeItem(this.STORAGE_KEY);
    } catch {
      // modo privado ou storage bloqueado
    }
  }

  private persistSession(token: string, user: LoggedInUser): void {
    this._token.set(token);
    this._user.set(user);
    try {
      const session: PersistedSession = { token, user, expiresAt: Date.now() + this.SESSION_TTL_MS };
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(session));
    } catch {
      // modo privado ou storage bloqueado
    }
  }

  private hydrateSession(): void {
    try {
      const raw = localStorage.getItem(this.STORAGE_KEY);
      if (!raw) return;

      const session: PersistedSession = JSON.parse(raw);
      if (Date.now() > session.expiresAt) {
        this.clearSession();
        return;
      }

      this._token.set(session.token);
      this._user.set(session.user);
    } catch {
      this.clearSession();
    }
  }
}
