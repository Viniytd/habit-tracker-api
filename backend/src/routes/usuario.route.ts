import type { FastifyInstance } from 'fastify';
import { usuarioController } from '../controllers/UsuarioController.js';

import {
  getUsuarioSchema,
  getUsuarioByIdSchema,
  postUsuarioSchema,
  putUsuarioByIdSchema,
  deleteUsuarioByIdSchema
} from '../schemas/usuario.schema.js';

async function usuarioRoutes(fastify: FastifyInstance) {

  fastify.get('/', getUsuarioSchema, usuarioController.get);

  fastify.get('/:id', getUsuarioByIdSchema, usuarioController.getParamId);

  fastify.post('/', postUsuarioSchema, usuarioController.post);

  fastify.put('/:id', putUsuarioByIdSchema, usuarioController.putParamId);

  fastify.delete('/:id', deleteUsuarioByIdSchema, usuarioController.deleteParamId);
}

export default usuarioRoutes;