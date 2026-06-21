export const progressoSchema = {
  type: 'object',
  properties: {
    id: { type: 'number' },
    percentual: { type: 'number' },
    sequenciaDias: { type: 'number' },
    habitoId: { type: 'number' }
  },
} as const;

export const progressoBodySchema = {
  type: 'object',
  required: ['percentual', 'sequenciaDias', 'habitoId'],
  properties: {
    percentual: { type: 'number' },
    sequenciaDias: { type: 'number' },
    habitoId: { type: 'number' }
  },
} as const;

const progressoIdParamsSchema = {
  type: 'object',
  required: ['id'],
  properties: {
    id: { type: 'string' }
  },
} as const;

export const getProgressoSchema = {
  schema: {
    tags: ['Progresso'],
    summary: 'Lista todos os progressos',
    security: [{ bearerAuth: [] }],
    response: {
      200: {
        type: 'array',
        items: progressoSchema
      }
    }
  }
};

export const getProgressoByIdSchema = {
  schema: {
    tags: ['Progresso'],
    summary: 'Busca progresso por ID',
    params: progressoIdParamsSchema,
    security: [{ bearerAuth: [] }],
    response: {
      200: progressoSchema
    }
  }
};

export const postProgressoSchema = {
  schema: {
    tags: ['Progresso'],
    summary: 'Cria progresso (1 por hábito)',
    body: progressoBodySchema,
    security: [{ bearerAuth: [] }],
    response: {
      201: progressoSchema
    }
  }
};

export const putProgressoByIdSchema = {
  schema: {
    tags: ['Progresso'],
    summary: 'Atualiza progresso',
    params: progressoIdParamsSchema,
    body: {
      type: 'object',
      properties: {
        percentual: { type: 'number' },
        sequenciaDias: { type: 'number' }
      }
    },
    security: [{ bearerAuth: [] }],
    response: {
      200: progressoSchema
    }
  }
};

export const deleteProgressoByIdSchema = {
  schema: {
    tags: ['Progresso'],
    summary: 'Deleta progresso',
    params: progressoIdParamsSchema,
    security: [{ bearerAuth: [] }],
    response: {
      200: progressoSchema
    }
  }
};