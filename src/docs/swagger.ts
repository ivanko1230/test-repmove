import swaggerJSDoc from 'swagger-jsdoc';

const swaggerDefinition = {
  openapi: '3.0.0',
  info: {
    title: 'Accounts API',
    version: '1.0.0',
  },
  servers: [
    { url: '/api/v1' },
  ],
  components: {
    schemas: {
      AccountPayload: {
        type: 'object',
        required: ['name', 'scope'],
        properties: {
          name: { type: 'string' },
          scope: { type: 'string', enum: ['account', 'prospect', 'child'] },
        },
      },
      BaseModel: {
        type: 'object',
        properties: {
          createdAt: { type: 'string', format: 'date-time' },
          updatedAt: { type: 'string', format: 'date-time' },
        },
      },
      Account: {
        allOf: [
          { $ref: '#/components/schemas/AccountPayload' },
          { $ref: '#/components/schemas/BaseModel' },
        ],
      },
      Stats: {
        type: 'object',
        properties: {
          accounts: { type: 'integer' },
          prospects: { type: 'integer' },
          children: { type: 'integer' },
        },
      },
    },
  },
};

const options = {
  definition: swaggerDefinition,
  apis: [],
};

export const swaggerSpec = swaggerJSDoc(options);
