export const habitoSchema = {
  type: 'object',
  properties: {
    id: { type: 'number' },
    nome: { type: 'string' },
    descricao: { type: 'string' },
    frequencia: { type: 'string' },
    ativo: { type: 'boolean' },
    usuarioId: { type: 'number' },
    categoriaId: { type: 'number' }
  },
} as const;

export const habitoBodySchema = {
  type: 'object',
  required: ['nome', 'descricao', 'frequencia', 'ativo', 'usuarioId', 'categoriaId'],
  properties: {
    nome: { type: 'string' },
    descricao: { type: 'string' },
    frequencia: { type: 'string' },
    ativo: { type: 'boolean' },
    usuarioId: { type: 'number' },
    categoriaId: { type: 'number' }
  },
} as const;

const habitoIdParamsSchema = {
  type: 'object',
  required: ['id'],
  properties: {
    id: { type: 'string' }
  },
} as const;

export const getHabitoSchema = {
  schema: {
    tags: ['Habitos'],
    summary: 'Lista todos os hábitos',
    security: [{ bearerAuth: [] }],
    response: {
      200: {
        type: 'array',
        items: habitoSchema
      }
    }
  }
};

export const getHabitoByIdSchema = {
  schema: {
    tags: ['Habitos'],
    summary: 'Busca um hábito por ID',
    security: [{ bearerAuth: [] }],
    params: habitoIdParamsSchema,
    response: {
      200: habitoSchema
    }
  }
};

export const postHabitoSchema = {
  schema: {
    tags: ['Habitos'],
    summary: 'Cria um novo hábito',
    security: [{ bearerAuth: [] }],
    body: habitoBodySchema,
    response: {
      201: habitoSchema
    }
  }
};

export const putHabitoByIdSchema = {
  schema: {
    tags: ['Habitos'],
    summary: 'Atualiza um hábito',
    params: habitoIdParamsSchema,
    security: [{ bearerAuth: [] }],
    body: {
      type: 'object',
      properties: {
        nome: { type: 'string' },
        descricao: { type: 'string' },
        frequencia: { type: 'string' },
        ativo: { type: 'boolean' }
      }
    },
    response: {
      200: habitoSchema
    }
  }
};

export const deleteHabitoByIdSchema = {
  schema: {
    tags: ['Habitos'],
    summary: 'Deleta um hábito',
    params: habitoIdParamsSchema,
    security: [{ bearerAuth: [] }],
    response: {
      200: habitoSchema
    }
  }
};