export const categoriaSchema = {
  type: 'object',
  properties: {
    id: { type: 'number' },
    nome: { type: 'string' }
  },
} as const;

export const categoriaBodySchema = {
  type: 'object',
  required: ['nome'],
  properties: {
    nome: { type: 'string' }
  },
} as const;

const categoriaIdParamsSchema = {
  type: 'object',
  required: ['id'],
  properties: {
    id: { type: 'string' }
  },
} as const;

export const getCategoriaSchema = {
  schema: {
    tags: ['Categorias'],
    summary: 'Lista todas as categorias',
    security: [{ bearerAuth: [] }],
    response: {
      200: {
        type: 'array',
        items: categoriaSchema
      }
    }
  }
};

export const getCategoriaByIdSchema = {
  schema: {
    tags: ['Categorias'],
    summary: 'Busca categoria por ID',
    params: categoriaIdParamsSchema,
    security: [{ bearerAuth: [] }],
    response: {
      200: categoriaSchema
    }
  }
};

export const postCategoriaSchema = {
  schema: {
    tags: ['Categorias'],
    summary: 'Cria uma categoria',
    body: categoriaBodySchema,
    security: [{ bearerAuth: [] }],
    response: {
      201: categoriaSchema
    }
  }
};

export const putCategoriaByIdSchema = {
  schema: {
    tags: ['Categorias'],
    summary: 'Atualiza uma categoria',
    params: categoriaIdParamsSchema,
    security: [{ bearerAuth: [] }],
    body: {
      type: 'object',
      properties: {
        nome: { type: 'string' }
      }
    },
    response: {
      200: categoriaSchema
    }
  }
};

export const deleteCategoriaByIdSchema = {
  schema: {
    tags: ['Categorias'],
    summary: 'Deleta uma categoria',
    params: categoriaIdParamsSchema,
    security: [{ bearerAuth: [] }],
    response: {
      200: categoriaSchema
    }
  }
};