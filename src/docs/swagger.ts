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
  tags: [
    { name: 'Accounts', description: 'Accounts management' },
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
      ErrorResponse: {
        type: 'object',
        properties: {
          message: { type: 'string' },
          errors: { type: 'array', items: { type: 'object' } },
        },
      },
    },
  },
  paths: {
    '/accounts': {
      post: {
        tags: ['Accounts'],
        summary: 'Create an account',
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: { $ref: '#/components/schemas/AccountPayload' },
            },
          },
        },
        responses: {
          '201': {
            description: 'Created',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/Account' },
              },
            },
          },
          '400': {
            description: 'Validation error',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/ErrorResponse' },
              },
            },
          },
        },
      },
    },
    '/accounts/{id}': {
      put: {
        tags: ['Accounts'],
        summary: 'Update an account',
        parameters: [
          {
            name: 'id',
            in: 'path',
            required: true,
            schema: { type: 'string' },
            description: 'Account ObjectId',
          },
        ],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: { $ref: '#/components/schemas/AccountPayload' },
            },
          },
        },
        responses: {
          '200': {
            description: 'Updated',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/Account' },
              },
            },
          },
          '400': {
            description: 'Validation error',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/ErrorResponse' },
              },
            },
          },
          '404': {
            description: 'Not found',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/ErrorResponse' },
              },
            },
          },
        },
      },
    },
    '/accounts/stats': {
      get: {
        tags: ['Accounts'],
        summary: 'Get accounts stats',
        responses: {
          '200': {
            description: 'Stats',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/Stats' },
              },
            },
          },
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
