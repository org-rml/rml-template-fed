import { Component } from '@angular/core';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { AuthService } from '../../auth/auth.service';
import { LoggedInUser } from '../../auth/auth.model';
import { ToastComponent } from '../../core/components/toast/toast.component';
import { AbstractComponent } from '../../core/components/abstract.component';

export interface NavItem {
  label: string;
  icon: string;
  route?: string;
  children?: NavItem[];
}

// @todo: Defina os itens de navegação do seu projeto
export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', icon: 'house-fill', route: '/home' },
  // Exemplo de grupo com filhos:
  // { label: 'Cadastros', icon: 'folder2', children: [
  //   { label: 'Usuários', icon: 'people-fill', route: '/usuarios' },
  // ]},
];

@Component({
  selector: 'app-layout',
  imports: [RouterOutlet, RouterLink, RouterLinkActive, ToastComponent],
  templateUrl: './layout.component.html',
  styleUrl: './layout.component.scss',
})
export class LayoutComponent extends AbstractComponent {
  sidebarOpen = false;
  navItems = NAV_ITEMS;
  openGroups = new Set<number>();

  constructor(
    private readonly router: Router,
    private readonly authService: AuthService
  ) {
    super();
  }

  get user(): LoggedInUser | null {
    return this.authService.user();
  }

  toggleSidebar(): void {
    this.sidebarOpen = !this.sidebarOpen;
  }

  toggleGroup(index: number): void {
    this.openGroups.has(index) ? this.openGroups.delete(index) : this.openGroups.add(index);
  }

  isGroupOpen(index: number): boolean {
    return this.openGroups.has(index);
  }

  onLogout(): void {
    this.authService.clearSession();
    this.router.navigate(['/login']);
  }
}
