const swaggerJSDoc = require('swagger-jsdoc');

const swaggerDefinition = {
  openapi: '3.0.3',
  info: {
    title: 'Products API',
    version: '1.0.0',
    description: 'REST API for product management using Express and SQLite.'
  },
  servers: [
    {
      url: 'http://localhost:3000',
      description: 'Default local server'
    }
  ]
};

module.exports = swaggerJSDoc({
  definition: swaggerDefinition,
  apis: ['./src/routes/*.js']
});
