import type { FastifyInstance } from 'fastify';
import { configuracaoController } from '../controllers/ConfiguracaoController.js';

import {
  getConfiguracaoSchema,
  getConfiguracaoByIdSchema,
  postConfiguracaoSchema,
  putConfiguracaoByIdSchema,
  deleteConfiguracaoByIdSchema
} from '../schemas/configuracao.schema.js';

async function configuracaoRoutes(fastify: FastifyInstance) {

  fastify.get('/', getConfiguracaoSchema, configuracaoController.get);

  fastify.get('/:id', getConfiguracaoByIdSchema, configuracaoController.getParamId);

  fastify.post('/', postConfiguracaoSchema, configuracaoController.post);

  fastify.put('/:id', putConfiguracaoByIdSchema, configuracaoController.putParamId);

  fastify.delete('/:id', deleteConfiguracaoByIdSchema, configuracaoController.deleteParamId);
}

export default configuracaoRoutes;