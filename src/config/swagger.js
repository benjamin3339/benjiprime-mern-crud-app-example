import swaggerJSDoc from 'swagger-jsdoc';

const openApiDefinition = {
  openapi: '3.0.0',
  info: {
    title: 'API Documentation',
    version: '1.0.0',
    description: 'REST API de autentificación y gestión de productos. Regístrate o inicia sesión para obtener un JWT, luego usa el botón **Authorize** para desbloquear los endpoints protegidos.',
  },
  servers: [
    {
      url: 'http://localhost:5000',
      description: 'Servidor local de desarrollo'
    }
  ],
  components: {
    securitySchemes: {
      bearerAuth: {
        type: 'http',
        scheme: 'bearer',
        bearerFormat: 'JWT',
        description: 'Pega aquí el token JWT para autenticación sin el prefijo Bearer. Obtenlo ejecutando POST /api/auth/login desde la UI.'
      }
    },
    schemas: {
      User: {
        type: 'object',
        properties: {
          id: { type: 'string', example: '12345' },
          username: { type: 'string', example: 'john_doe' },
          email: { type: 'string', example: 'john.doe@example.com' },
          createdAt: { type: 'string', format: 'date-time', example: '2024-01-01T00:00:00Z' }
        }
      },
      Product: {
        type: 'object',
        properties: {
          id: { type: 'string', example: '67890' },
          stock: { type: 'string', example: '10' },
          price: { type: 'number', example: 19.99 },
          createdAt: { type: 'string', format: 'date-time', example: '2024-01-01T00:00:00Z' }
        }
      },
      ErrorResponse: {
        type: 'object',
        properties: {
          message: { type: 'string', example: 'Error message describing the issue' }
        }
      }
    }
  }
};

const options = {
  swaggerDefinition: openApiDefinition,
  // Apunta a los archivos donde tienes tus anotaciones de rutas (JSDoc)
  apis: ['./app.js', './routes/*.js'], 
};

const swaggerSpec = swaggerJSDoc(options);
export default swaggerSpec;