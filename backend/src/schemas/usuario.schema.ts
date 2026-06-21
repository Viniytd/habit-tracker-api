export const usuarioSchema = {
  type: 'object',
  properties: {
    id: { type: 'number' },
    nome: { type: 'string' },
    email: { type: 'string', format: 'email' }
  },
} as const;

export const usuarioBodySchema = {
  type: 'object',
  required: ['nome', 'email', 'senha'],
  properties: {
    nome: { type: 'string' },
    email: { type: 'string', format: 'email' },
    senha: { type: 'string' }
  },
} as const;

const usuarioIdParamsSchema = {
  type: 'object',
  required: ['id'],
  properties: {
    id: { type: 'string' }
  },
} as const;

export const getUsuarioSchema = {
  schema: {
    tags: ['Usuarios'],
    summary: 'Lista todos os usuários',
    security: [{ bearerAuth: [] }],
    response: {
      200: {
        type: 'array',
        items: usuarioSchema
      }
    }
  }
};

export const getUsuarioByIdSchema = {
  schema: {
    tags: ['Usuarios'],
    summary: 'Busca usuário por ID',
    params: usuarioIdParamsSchema,
    security: [{ bearerAuth: [] }],
    response: {
      200: usuarioSchema
    }
  }
};

export const postUsuarioSchema = {
  schema: {
    tags: ['Usuarios'],
    summary: 'Cria um usuário',
    security: [],
    body: usuarioBodySchema,
    response: {
      201: usuarioSchema
    }
  }
};

export const putUsuarioByIdSchema = {
  schema: {
    tags: ['Usuarios'],
    summary: 'Atualiza um usuário',
    params: usuarioIdParamsSchema,
    security: [{ bearerAuth: [] }],
    body: {
      type: 'object',
      properties: {
        nome: { type: 'string' },
        email: { type: 'string' },
        senha: { type: 'string' }
      }
    },
    response: {
      200: usuarioSchema
    }
  }
};

export const deleteUsuarioByIdSchema = {
  schema: {
    tags: ['Usuarios'],
    summary: 'Deleta um usuário',
    params: usuarioIdParamsSchema,
    security: [{ bearerAuth: [] }],
    response: {
      200: usuarioSchema
    }
  }
};