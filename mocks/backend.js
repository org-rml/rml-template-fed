/**
 * Mock server para desenvolvimento local.
 * Inicia um servidor Express simulando o backend.
 *
 * Uso: npm run start:mock
 *
 * @todo Adicione suas rotas de mock conforme necessidade.
 */
const http = require('http');

const PORT = 8080;
const MOCK_DELAY_MS = 200;

const routes = {
  'POST /api/auth/login': (body) => {
    const { email, password } = body;
    if (email === 'admin@template.dev' && password === '123456') {
      return {
        status: 200,
        body: {
          success: true,
          token: 'mock-jwt-token-' + Date.now(),
          name: 'Admin Template',
          email: 'admin@template.dev',
          profile: 'ADMIN',
        },
      };
    }
    return { status: 401, body: { message: 'Credenciais inválidas' } };
  },

  'GET /api/auth/me': () => ({
    status: 200,
    body: {
      name: 'Admin Template',
      email: 'admin@template.dev',
      profile: 'ADMIN',
    },
  }),
};

const server = http.createServer((req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');

  if (req.method === 'OPTIONS') {
    res.writeHead(204);
    res.end();
    return;
  }

  let body = '';
  req.on('data', (chunk) => (body += chunk));
  req.on('end', () => {
    const routeKey = `${req.method} ${req.url.split('?')[0]}`;
    const handler = routes[routeKey];

    setTimeout(() => {
      if (handler) {
        const parsedBody = body ? JSON.parse(body) : {};
        const result = handler(parsedBody);
        res.writeHead(result.status, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify(result.body));
      } else {
        res.writeHead(404, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ message: `Rota não encontrada: ${routeKey}` }));
      }
    }, MOCK_DELAY_MS);
  });
});

server.listen(PORT, () => {
  console.log(`[Mock Server] Rodando em http://localhost:${PORT}`);
  console.log('[Mock Server] Rotas disponíveis:');
  Object.keys(routes).forEach((r) => console.log(`  ${r}`));
});
