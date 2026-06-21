export const notificacaoSchema = {
  type: 'object',
  properties: {
    id: { type: 'number' },
    mensagem: { type: 'string' },
    dataEnvio: { type: 'string', format: 'date-time' },
    lida: { type: 'boolean' },
    usuarioId: { type: 'number' }
  },
} as const;

export const notificacaoBodySchema = {
  type: 'object',
  required: ['mensagem', 'usuarioId'],
  properties: {
    mensagem: { type: 'string' },
    usuarioId: { type: 'number' }
  },
} as const;

const notificacaoIdParamsSchema = {
  type: 'object',
  required: ['id'],
  properties: {
    id: { type: 'string' }
  },
} as const;

export const getNotificacaoSchema = {
  schema: {
    tags: ['Notificacoes'],
    summary: 'Lista todas as notificações',
    security: [{ bearerAuth: [] }],
    response: {
      200: {
        type: 'array',
        items: notificacaoSchema
      }
    }
  }
};

export const getNotificacaoByIdSchema = {
  schema: {
    tags: ['Notificacoes'],
    summary: 'Busca notificação por ID',
    params: notificacaoIdParamsSchema,
    security: [{ bearerAuth: [] }],
    response: {
      200: notificacaoSchema
    }
  }
};

export const postNotificacaoSchema = {
  schema: {
    tags: ['Notificacoes'],
    summary: 'Cria uma notificação',
    body: notificacaoBodySchema,
    security: [{ bearerAuth: [] }],
    response: {
      201: notificacaoSchema
    }
  }
};

export const putNotificacaoByIdSchema = {
  schema: {
    tags: ['Notificacoes'],
    summary: 'Atualiza uma notificação (ex: marcar como lida)',
    params: notificacaoIdParamsSchema,
    body: {
      type: 'object',
      properties: {
        mensagem: { type: 'string' },
        lida: { type: 'boolean' }
      }
    },
    security: [{ bearerAuth: [] }],
    response: {
      200: notificacaoSchema
    }
  }
};

export const deleteNotificacaoByIdSchema = {
  schema: {
    tags: ['Notificacoes'],
    summary: 'Deleta uma notificação',
    params: notificacaoIdParamsSchema,
    security: [{ bearerAuth: [] }],
    response: {
      200: notificacaoSchema
    }
  }
};