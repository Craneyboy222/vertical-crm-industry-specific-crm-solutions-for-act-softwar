import { SwaggerUI } from 'swagger-ui-express';
import swaggerJsDoc from 'swagger-jsdoc';

const swaggerOptions = {
  swaggerDefinition: {
    openapi: '3.0.0',
    info: {
      title: 'Enterprise CRM API',
      version: '1.0.0',
      description: 'API documentation for the Enterprise CRM application',
    },
    servers: [{ url: 'https://api.enterprise-crm.com' }],
    components: {
      securitySchemes: {
        BearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT'
        }
      }
    },
    security: [{ BearerAuth: [] }],
  },
  apis: ['./src/routes/*.ts'],
};

const swaggerDocs = swaggerJsDoc(swaggerOptions);

export default (app) => {
  app.use('/api-docs', SwaggerUI.serve, SwaggerUI.setup(swaggerDocs));
};