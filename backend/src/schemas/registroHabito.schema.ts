export const registroHabitoSchema = {
  type: 'object',
  properties: {
    id: { type: 'number' },
    data: { type: 'string', format: 'date-time' },
    concluido: { type: 'boolean' },
    habitoId: { type: 'number' }
  },
} as const;

export const registroHabitoBodySchema = {
  type: 'object',
  required: ['data', 'concluido', 'habitoId'],
  properties: {
    data: { type: 'string', format: 'date-time' },
    concluido: { type: 'boolean' },
    habitoId: { type: 'number' }
  },
} as const;

const registroHabitoIdParamsSchema = {
  type: 'object',
  required: ['id'],
  properties: {
    id: { type: 'string' }
  },
} as const;

export const getRegistroHabitoSchema = {
  schema: {
    tags: ['RegistroHabito'],
    summary: 'Lista todos os registros de hábitos',
    security: [{ bearerAuth: [] }],
    response: {
      200: {
        type: 'array',
        items: registroHabitoSchema
      }
    }
  }
};

export const getRegistroHabitoByIdSchema = {
  schema: {
    tags: ['RegistroHabito'],
    summary: 'Busca registro por ID',
    params: registroHabitoIdParamsSchema,
    security: [{ bearerAuth: [] }],
    response: {
      200: registroHabitoSchema
    }
  }
};

export const postRegistroHabitoSchema = {
  schema: {
    tags: ['RegistroHabito'],
    summary: 'Cria um registro de hábito',
    body: registroHabitoBodySchema,
    security: [{ bearerAuth: [] }],
    response: {
      201: registroHabitoSchema
    }
  }
};

export const putRegistroHabitoByIdSchema = {
  schema: {
    tags: ['RegistroHabito'],
    summary: 'Atualiza um registro',
    params: registroHabitoIdParamsSchema,
    body: {
      type: 'object',
      properties: {
        data: { type: 'string', format: 'date-time' },
        concluido: { type: 'boolean' }
      }
    },
    security: [{ bearerAuth: [] }],
    response: {
      200: registroHabitoSchema
    }
  }
};

export const deleteRegistroHabitoByIdSchema = {
  schema: {
    tags: ['RegistroHabito'],
    summary: 'Deleta um registro',
    params: registroHabitoIdParamsSchema,
    security: [{ bearerAuth: [] }],
    response: {
      200: registroHabitoSchema
    }
  }
};