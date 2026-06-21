import type { FastifyInstance } from 'fastify';
import { metaController } from '../controllers/MetaController.js';

import {
  getMetaSchema,
  getMetaByIdSchema,
  postMetaSchema,
  putMetaByIdSchema,
  deleteMetaByIdSchema
} from '../schemas/meta.schema.js';

async function metaRoutes(fastify: FastifyInstance) {

  fastify.get('/', getMetaSchema, metaController.get);

  fastify.get('/:id', getMetaByIdSchema, metaController.getParamId);

  fastify.post('/', postMetaSchema, metaController.post);

  fastify.put('/:id', putMetaByIdSchema, metaController.putParamId);

  fastify.delete('/:id', deleteMetaByIdSchema, metaController.deleteParamId);
}

export default metaRoutes;