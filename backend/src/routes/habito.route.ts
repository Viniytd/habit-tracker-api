import type { FastifyInstance } from 'fastify';
import { habitoController } from '../controllers/HabitoController.js';

import {
  getHabitoSchema,
  getHabitoByIdSchema,
  postHabitoSchema,
  putHabitoByIdSchema,
  deleteHabitoByIdSchema
} from '../schemas/habito.schema.js';

async function habitoRoutes(fastify: FastifyInstance) {

  fastify.get('/', getHabitoSchema, habitoController.get);

  fastify.get('/:id', getHabitoByIdSchema, habitoController.getParamId);

  fastify.post('/', postHabitoSchema, habitoController.post);

  fastify.put('/:id', putHabitoByIdSchema, habitoController.putParamId);

  fastify.delete('/:id', deleteHabitoByIdSchema, habitoController.deleteParamId);
}

export default habitoRoutes;