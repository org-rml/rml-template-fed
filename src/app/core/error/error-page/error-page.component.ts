import { Component } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';

@Component({
  selector: 'app-error-page',
  imports: [RouterLink],
  template: `
    <div class="d-flex flex-column align-items-center justify-content-center min-vh-100 text-center p-4">
      <div class="mb-4">
        <i class="bi bi-exclamation-triangle-fill text-warning" style="font-size: 4rem;"></i>
      </div>
      <h1 class="display-1 fw-bold text-muted">{{ status }}</h1>
      <h2 class="h4 mb-3">{{ message }}</h2>
      <p class="text-muted mb-4">Ocorreu um erro inesperado. Tente novamente ou volte ao início.</p>
      <a routerLink="/home" class="btn btn-primary">
        <i class="bi bi-house-fill me-2"></i>Voltar ao início
      </a>
    </div>
  `,
})
export class ErrorPageComponent {
  status = '500';
  message = 'Erro interno';

  private readonly statusMessages: Record<string, string> = {
    '400': 'Requisição inválida',
    '401': 'Não autorizado',
    '403': 'Acesso proibido',
    '404': 'Página não encontrada',
    '500': 'Erro interno do servidor',
  };

  constructor(route: ActivatedRoute) {
    route.params.subscribe((params) => {
      this.status = params['status'] ?? '500';
      this.message = this.statusMessages[this.status] ?? 'Erro inesperado';
    });
  }
}
