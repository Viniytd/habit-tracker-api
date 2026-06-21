export const configuracaoSchema = {
  type: 'object',
  properties: {
    id: { type: 'number' },
    tema: { type: 'string' },
    notificacoesAtivas: { type: 'boolean' },
    usuarioId: { type: 'number' }
  },
} as const;

export const configuracaoBodySchema = {
  type: 'object',
  required: ['tema', 'notificacoesAtivas', 'usuarioId'],
  properties: {
    tema: { type: 'string' },
    notificacoesAtivas: { type: 'boolean' },
    usuarioId: { type: 'number' }
  },
} as const;

const configuracaoIdParamsSchema = {
  type: 'object',
  required: ['id'],
  properties: {
    id: { type: 'string' }
  },
} as const;

export const getConfiguracaoSchema = {
  schema: {
    tags: ['Configuracoes'],
    summary: 'Lista todas as configurações',
    security: [{ bearerAuth: [] }],
    response: {
      200: {
        type: 'array',
        items: configuracaoSchema
      }
    }
  }
};

export const getConfiguracaoByIdSchema = {
  schema: {
    tags: ['Configuracoes'],
    summary: 'Busca configuração por ID',
    params: configuracaoIdParamsSchema,
    security: [{ bearerAuth: [] }],
    response: {
      200: configuracaoSchema
    }
  }
};

export const postConfiguracaoSchema = {
  schema: {
    tags: ['Configuracoes'],
    summary: 'Cria configuração (1 por usuário)',
    body: configuracaoBodySchema,
    security: [{ bearerAuth: [] }],
    response: {
      201: configuracaoSchema
    }
  }
};

export const putConfiguracaoByIdSchema = {
  schema: {
    tags: ['Configuracoes'],
    summary: 'Atualiza configuração',
    params: configuracaoIdParamsSchema,
    security: [{ bearerAuth: [] }],
    body: {
      type: 'object',
      properties: {
        tema: { type: 'string' },
        notificacoesAtivas: { type: 'boolean' }
      }
    },
    response: {
      200: configuracaoSchema
    }
  }
};

export const deleteConfiguracaoByIdSchema = {
  schema: {
    tags: ['Configuracoes'],
    summary: 'Deleta configuração',
    params: configuracaoIdParamsSchema,
    security: [{ bearerAuth: [] }],
    response: {
      200: configuracaoSchema
    }
  }
};