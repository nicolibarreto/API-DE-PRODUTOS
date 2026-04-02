const express = require('express');
const swaggerUi = require('swagger-ui-express');

const productsRouter = require('./routes/products');
const swaggerSpec = require('./swagger');

const app = express();

app.use(express.json());
app.use('/products', productsRouter);

app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.use('/api-docs', swaggerUi.serve, (req, res, next) => {
  // Build the server URL from the current request so Swagger stays correct
  // even when the API moves to the next available port.
  const specForCurrentRequest = {
    ...swaggerSpec,
    servers: [
      {
        url: `${req.protocol}://${req.get('host')}`,
        description: 'Current server'
      }
    ]
  };

  return swaggerUi.setup(specForCurrentRequest)(req, res, next);
});

app.use((err, req, res, next) => {
  console.error('Unhandled server error:', err);
  res.status(500).json({ error: 'Internal server error' });
});

module.exports = app;
