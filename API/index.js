const app = require('./src/app');

const DEFAULT_PORT = 3000;
const MAX_PORT_ATTEMPTS = 10;

function normalizePort(value) {
  const port = Number.parseInt(value, 10);
  return Number.isInteger(port) && port > 0 ? port : DEFAULT_PORT;
}

function startServer(startPort, attemptsLeft = MAX_PORT_ATTEMPTS) {
  const server = app.listen(startPort, () => {
    console.log(`API de produtos rodando em http://localhost:${startPort}`);
  });

  server.on('error', (error) => {
    // Retry on the next ports so local development does not fail when 3000 is busy.
    if (error.code === 'EADDRINUSE' && attemptsLeft > 1) {
      console.warn(`Porta ${startPort} em uso. Tentando ${startPort + 1}...`);
      return startServer(startPort + 1, attemptsLeft - 1);
    }

    console.error('Falha ao iniciar o servidor:', error.message);
    process.exit(1);
  });
}

startServer(normalizePort(process.env.PORT));
