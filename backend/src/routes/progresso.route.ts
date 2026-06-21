import type { FastifyInstance } from 'fastify';
import { progressoController } from '../controllers/ProgressoController.js';

import {
  getProgressoSchema,
  getProgressoByIdSchema,
  postProgressoSchema,
  putProgressoByIdSchema,
  deleteProgressoByIdSchema
} from '../schemas/progresso.schema.js';

async function progressoRoutes(fastify: FastifyInstance) {

  fastify.get('/', getProgressoSchema, progressoController.get);

  fastify.get('/:id', getProgressoByIdSchema, progressoController.getParamId);

  fastify.post('/', postProgressoSchema, progressoController.post);

  fastify.put('/:id', putProgressoByIdSchema, progressoController.putParamId);

  fastify.delete('/:id', deleteProgressoByIdSchema, progressoController.deleteParamId);
}

export default progressoRoutes;