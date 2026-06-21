export const metaSchema = {
  type: 'object',
  properties: {
    id: { type: 'number' },
    descricao: { type: 'string' },
    valorObjetivo: { type: 'number' },
    dataLimite: { type: 'string', format: 'date-time' },
    habitoId: { type: 'number' }
  },
} as const;

export const metaBodySchema = {
  type: 'object',
  required: ['descricao', 'valorObjetivo', 'dataLimite', 'habitoId'],
  properties: {
    descricao: { type: 'string' },
    valorObjetivo: { type: 'number' },
    dataLimite: { type: 'string', format: 'date-time' },
    habitoId: { type: 'number' }
  },
} as const;

const metaIdParamsSchema = {
  type: 'object',
  required: ['id'],
  properties: {
    id: { type: 'string' }
  },
} as const;

export const getMetaSchema = {
  schema: {
    tags: ['Metas'],
    summary: 'Lista todas as metas',
    security: [{ bearerAuth: [] }],
    response: {
      200: {
        type: 'array',
        items: metaSchema
      }
    }
  }
};

export const getMetaByIdSchema = {
  schema: {
    tags: ['Metas'],
    summary: 'Busca meta por ID',
    params: metaIdParamsSchema,
    security: [{ bearerAuth: [] }],
    response: {
      200: metaSchema
    }
  }
};

export const postMetaSchema = {
  schema: {
    tags: ['Metas'],
    summary: 'Cria uma meta (1 por hábito)',
    body: metaBodySchema,
    security: [{ bearerAuth: [] }],
    response: {
      201: metaSchema
    }
  }
};

export const putMetaByIdSchema = {
  schema: {
    tags: ['Metas'],
    summary: 'Atualiza uma meta',
    params: metaIdParamsSchema,
    security: [{ bearerAuth: [] }],
    body: {
      type: 'object',
      properties: {
        descricao: { type: 'string' },
        valorObjetivo: { type: 'number' },
        dataLimite: { type: 'string', format: 'date-time' }
      }
    },
    response: {
      200: metaSchema
    }
  }
};

export const deleteMetaByIdSchema = {
  schema: {
    tags: ['Metas'],
    summary: 'Deleta uma meta',
    params: metaIdParamsSchema,
    security: [{ bearerAuth: [] }],
    response: {
      200: metaSchema
    }
  }
};