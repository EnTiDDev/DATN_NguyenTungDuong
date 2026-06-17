import swaggerJsdoc from 'swagger-jsdoc';

export const swaggerSpec = swaggerJsdoc({
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'EASY INVEST API',
      version: '1.0.0',
      description: 'REST API cho hệ thống tài chính mô phỏng EASY INVEST'
    },
    servers: [{ url: 'http://localhost:8081/api/v1' }],
    components: {
      securitySchemes: {
        bearerAuth: { type: 'http', scheme: 'bearer', bearerFormat: 'JWT' }
      }
    }
  },
  apis: ['./src/routes/*.ts']
});
