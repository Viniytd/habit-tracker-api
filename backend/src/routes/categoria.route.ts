import type { FastifyInstance } from 'fastify';
import { categoriaController } from '../controllers/CategoriaController.js';

import {
  getCategoriaSchema,
  getCategoriaByIdSchema,
  postCategoriaSchema,
  putCategoriaByIdSchema,
  deleteCategoriaByIdSchema
} from '../schemas/categoria.schema.js';

async function categoriaRoutes(fastify: FastifyInstance) {

  fastify.get('/', getCategoriaSchema, categoriaController.get);

  fastify.get('/:id', getCategoriaByIdSchema, categoriaController.getParamId);

  fastify.post('/', postCategoriaSchema, categoriaController.post);

  fastify.put('/:id', putCategoriaByIdSchema, categoriaController.putParamId);

  fastify.delete('/:id', deleteCategoriaByIdSchema, categoriaController.deleteParamId);
}

export default categoriaRoutes;