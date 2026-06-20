export interface LoginCredentials {
  email: string;
  password: string;
}

export interface AuthResponse {
  success: boolean;
  token: string | null;
  name: string;
  email: string;
  profile: string;
}

export interface LoggedInUser {
  name: string;
  email: string;
  profile: string;
}
