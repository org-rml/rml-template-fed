# RML Template FED - Template Frontend Angular

![Angular](https://img.shields.io/badge/Angular-21-red?style=flat&logo=angular)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9-blue?style=flat&logo=typescript)
![Bootstrap](https://img.shields.io/badge/Bootstrap-5.3-purple?style=flat&logo=bootstrap)
![Vitest](https://img.shields.io/badge/Vitest-4.1-green?style=flat&logo=vitest)

Template moderno e pronto para produção, baseado na arquitetura do **fed-node-npm-template** (Bradesco) com melhores práticas do projeto **sovarais-frontend**.

## ✨ Recursos

- ✅ **Angular 21** com standalone components
- ✅ **TypeScript 5.9** com strict mode
- ✅ **Vitest** com cobertura de testes integrada ao SonarQube
- ✅ **Autenticação JWT** com persistência via localStorage
- ✅ **Layout responsivo** com sidebar colapsável
- ✅ **Bootstrap 5** + **Bootstrap Icons**
- ✅ **Interceptor HTTP** para autenticação automática
- ✅ **Error Handler global** com rota de erro
- ✅ **Config dinâmica** via `app-config.js` por ambiente
- ✅ **Mock server** Node.js integrado para desenvolvimento offline
- ✅ **PostBuild script** para versionamento e limpeza

## 🚀 Quick Start

### Instalação

```bash
npm install --legacy-peer-deps --userconfig .npmrc-personal
```

### Desenvolvimento

```bash
# Terminal 1: Dev server
npm run start

# Terminal 2: Mock backend (opcional)
npm run start:mock
```

Acesse `http://localhost:4200`

**Credenciais de teste:** `admin@template.dev` / `123456`

### Build & Deploy

```bash
# Build production
npm run build

# Após o build, postbuild script é executado automaticamente (npm scripts)
# Se necessário, execute manualmente:
node mocks/scripts/postbuild.js
```

### Testes

```bash
# Executar testes uma vez
npm run test

# Watch mode
npm run test:watch
```

## 📁 Estrutura do Projeto

```
src/
├── app/
│   ├── app.ts                   # Root component
│   ├── app.config.ts            # Configuração do Angular (providers)
│   ├── app.routes.ts            # Rotas principais
│   ├── auth/
│   │   ├── auth.service.ts      # Serviço de autenticação (JWT + signals)
│   │   ├── auth.guard.ts        # Guard para proteger rotas
│   │   └── auth.model.ts        # Tipos de autenticação
│   ├── core/
│   │   ├── error/
│   │   │   ├── app-error-handler.ts      # ErrorHandler global
│   │   │   ├── error-page/              # Componente de erro
│   │   │   └── error.routes.ts
│   │   ├── interceptors/
│   │   │   └── auth.interceptor.ts      # JWT interceptor funcional
│   │   ├── services/
│   │   │   ├── config/                  # Acesso a app-config.js
│   │   │   └── notification/            # Notificações Toast
│   │   └── components/
│   │       ├── abstract.component.ts    # Classe base para componentes
│   │       └── toast/                   # Componente de notificação
│   ├── layout/
│   │   └── default-layout/              # Layout principal (sidebar + header)
│   └── views/
│       ├── login/                       # Tela de login
│       └── home/                        # Home (exemplo)
├── scss/
│   └── _variables.scss          # Variáveis SCSS customizadas
├── index.html                   # HTML template
├── main.ts                      # Bootstrap da app
└── styles.scss                  # Estilos globais
```

## 🔧 Configuração por Ambiente

### app-config.js

Arquivo carregado dinamicamente no `index.html`:

```html
<script src="assets/config/app-config.js?v=[[VERSION]]" defer></script>
```

**Produção:** Gerado pela esteira CI/CD a partir de um template Jinja2  
**Desenvolvimento:** Servido em `public/config/app-config.js`

### Exemplo de app-config.js

```javascript
var appConfig = {
  apiUrl: 'http://localhost:8080/api',
};
```

Acesse via:

```typescript
import { getAppConfig } from './core/services/config/config.service';

const config = getAppConfig();
console.log(config.apiUrl); // http://localhost:8080/api
```

## 🔐 Autenticação

### Login

```typescript
constructor(private authService: AuthService) {}

login(email: string, password: string) {
  this.authService.login({ email, password }).subscribe({
    next: () => this.router.navigate(['/home']),
    error: (err) => console.error(err),
  });
}
```

### Verificar se autenticado

```typescript
const isAuth = this.authService.isAuthenticated(); // boolean
const token = this.authService.token(); // signal<string | null>
const user = this.authService.user(); // signal<LoggedInUser | null>
```

### Logout

```typescript
this.authService.clearSession();
this.router.navigate(['/login']);
```

## 📢 Notificações

Serviço estático (não requer injeção):

```typescript
import { NotificationService } from './core/services/notification/notification.service';

NotificationService.success('Sucesso!', 'Operação realizada.');
NotificationService.error('Erro', 'Algo deu errado.');
NotificationService.info('Info', 'Informação importante.');
NotificationService.warning('Atenção', 'Aviso de segurança.');
NotificationService.loading('Processando...');
NotificationService.hideLoading();
```

## 📡 Mock Server

Servidor Node.js para simular o backend em desenvolvimento:

```bash
npm run start:mock
# Rodando em http://localhost:8080
```

### Adicionar novas rotas de mock

Edite `mocks/backend.js`:

```javascript
const routes = {
  'POST /api/auth/login': (body) => {
    // lógica aqui
    return { status: 200, body: { /* resposta */ } };
  },
};
```

## 🧪 Testes com Vitest

### Exemplo de teste

```typescript
import { describe, it, expect } from 'vitest';

describe('Meu Componente', () => {
  it('deve exibir um título', () => {
    const component = new MeuComponent();
    expect(component.titulo).toBe('Bem-vindo');
  });
});
```

### Coverage

```bash
npm run test
# Relatório em ./coverage/index.html
```

Thresholds configurados em `vitest.config.ts`:

```
Lines: 80%
Functions: 80%
Branches: 80%
Statements: 80%
```

## 📋 Checklist para novo projeto

- [ ] Renomear projeto em `package.json` e `angular.json`
- [ ] Atualizar logo e brand em `layout.component.ts` e `login.component.ts`
- [ ] Configurar URLs da API em `public/config/app-config.js`
- [ ] Definir rotas em `app.routes.ts` e `layout.component.ts` (NAV_ITEMS)
- [ ] Criar seus componentes em `src/app/views/`
- [ ] Criar serviços em `src/app/core/services/`
- [ ] Escrever testes para componentes e serviços
- [ ] Ajustar variáveis SCSS em `src/scss/_variables.scss`
- [ ] Configurar proxy em `proxy.conf.json` (se necessário)
- [ ] Atualizar README.md com instruções específicas do projeto

## 🌐 Deployment

### Build

```bash
npm run build
# Gera em dist/
```

### PostBuild automático

O script `postbuild.js` executa automaticamente após o build:

1. Substitui `[[VERSION]]` pela versão do `package.json`
2. Remove comentários do HTML

### Configuração da esteira CI/CD

1. **Instalar dependências:** `npm install --legacy-peer-deps`
2. **Executar testes:** `npm run test`
3. **Build:** `npm run build` (postbuild é executado automaticamente)
4. **Deploy:** Copiar `dist/` para o servidor

### Gerar app-config.js por ambiente

Template Jinja2 em `config/all/config/app-config.js.j2`:

```jinja2
var appConfig = {
  apiUrl: '{{ API_URL }}',
};
```

Processar durante deploy:

```bash
# Exemplo com Jinja2
jinja2 config/all/config/app-config.js.j2 -D API_URL="https://api.prod.com" > public/config/app-config.js
```

## 📚 Referências

- [Angular 21 Docs](https://angular.io/)
- [TypeScript](https://www.typescriptlang.org/)
- [Bootstrap 5](https://getbootstrap.com/)
- [Vitest](https://vitest.dev/)
- [Bootstrap Icons](https://icons.getbootstrap.com/)

## 📝 Licença

MIT
