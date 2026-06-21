import type { FastifyInstance } from 'fastify';
import { registroHabitoController } from '../controllers/RegistroHabitoController.js';

import {
  getRegistroHabitoSchema,
  getRegistroHabitoByIdSchema,
  postRegistroHabitoSchema,
  putRegistroHabitoByIdSchema,
  deleteRegistroHabitoByIdSchema
} from '../schemas/registroHabito.schema.js';

async function registroHabitoRoutes(fastify: FastifyInstance) {

  fastify.get('/', getRegistroHabitoSchema, registroHabitoController.get);

  fastify.get('/:id', getRegistroHabitoByIdSchema, registroHabitoController.getParamId);

  fastify.post('/', postRegistroHabitoSchema, registroHabitoController.post);

  fastify.put('/:id', putRegistroHabitoByIdSchema, registroHabitoController.putParamId);

  fastify.delete('/:id', deleteRegistroHabitoByIdSchema, registroHabitoController.deleteParamId);
}

export default registroHabitoRoutes;