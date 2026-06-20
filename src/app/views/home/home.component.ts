import { Component } from '@angular/core';

@Component({
  selector: 'app-home',
  template: `
    <div class="container-fluid">
      <h1 class="mb-4">Bem-vindo ao RML Template FED</h1>
      <div class="alert alert-info">
        <i class="bi bi-info-circle me-2"></i>
        Este é um template de frontend pronto para começar seu próximo projeto Angular.
      </div>

      <div class="row">
        <div class="col-md-6">
          <div class="card">
            <div class="card-body">
              <i class="bi bi-lightning-fill text-primary" style="font-size: 2rem;"></i>
              <h5 class="card-title mt-3">Stack moderno</h5>
              <p class="card-text">
                Angular 21 + TypeScript 5.9 + SCSS + Bootstrap 5 + Vitest integrado com cobertura de testes.
              </p>
            </div>
          </div>
        </div>

        <div class="col-md-6">
          <div class="card">
            <div class="card-body">
              <i class="bi bi-shield-lock text-success" style="font-size: 2rem;"></i>
              <h5 class="card-title mt-3">Auth JWT</h5>
              <p class="card-text">Autenticação com JWT, persistência de sessão via localStorage e interceptor HTTP configurado.</p>
            </div>
          </div>
        </div>
      </div>

      <div class="row mt-4">
        <div class="col-md-6">
          <div class="card">
            <div class="card-body">
              <i class="bi bi-gear-fill text-warning" style="font-size: 2rem;"></i>
              <h5 class="card-title mt-3">Config dinâmica</h5>
              <p class="card-text">app-config.js carregado dinamicamente. Perfeito para múltiplos ambientes (DEV, HOM, PRD).</p>
            </div>
          </div>
        </div>

        <div class="col-md-6">
          <div class="card">
            <div class="card-body">
              <i class="bi bi-layout-sidebar text-info" style="font-size: 2rem;"></i>
              <h5 class="card-title mt-3">Layout responsivo</h5>
              <p class="card-text">Sidebar colapsável, header sticky, e layout totalmente responsivo com Bootstrap.</p>
            </div>
          </div>
        </div>
      </div>

      <div class="alert alert-warning mt-5">
        <strong>Próximos passos:</strong>
        <ul class="mb-0 mt-2">
          <li>Atualize <code>NAV_ITEMS</code> em <code>layout.component.ts</code> com suas rotas</li>
          <li>Configure a URL da API em <code>public/config/app-config.js</code></li>
          <li>Crie seus componentes em <code>src/app/views/</code></li>
          <li>Adicione seus serviços em <code>src/app/core/services/</code></li>
          <li>Escreva testes com Vitest: <code>npm run test:watch</code></li>
        </ul>
      </div>
    </div>
  `,
  styles: [
    `
      .card {
        border: 1px solid #e2e8f0;
        transition: box-shadow 0.2s ease;
      }

      .card:hover {
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
      }

      code {
        background: #f1f5f9;
        padding: 0.2rem 0.5rem;
        border-radius: 0.3rem;
        font-size: 0.85rem;
      }
    `,
  ],
})
export class HomeComponent {}
