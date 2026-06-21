import type { FastifyRequest, FastifyReply } from 'fastify';
import { CategoriaRepository } from '../repositories/CategoriaRepository.js';
import type { Categoria } from '../../generated/prisma/client.js';

export class CategoriaController {
    private categoriaRepository = new CategoriaRepository();

    post = async (
        request: FastifyRequest<{ Body: Omit<Categoria, 'id'> }>,
        reply: FastifyReply
    ) => {
        const json = await this.categoriaRepository.create(request.body);
        reply.status(201).send(json);
    };

    get = async (request: FastifyRequest, reply: FastifyReply) => {
        const json = await this.categoriaRepository.findAll();
        reply.status(200).send(json);
    };

    getParamId = async (
        request: FastifyRequest<{ Params: { id: string } }>,
        reply: FastifyReply
    ) => {
        const json = await this.categoriaRepository.findById(parseInt(request.params.id));

        if (json) {
            reply.status(200).send(json);
        } else {
            reply.status(404).send({ message: 'Categoria not found' });
        }
    };

    putParamId = async (
        request: FastifyRequest<{
            Params: { id: string },
            Body: Omit<Categoria, 'id'>
        }>,
        reply: FastifyReply
    ) => {
        try {
            const json = await this.categoriaRepository.update(
                parseInt(request.params.id),
                request.body
            );
            reply.status(200).send(json);
        } catch {
            reply.status(404).send({ message: 'Categoria not found' });
        }
    };

    deleteParamId = async (
        request: FastifyRequest<{ Params: { id: string } }>,
        reply: FastifyReply
    ) => {
        const json = await this.categoriaRepository.delete(parseInt(request.params.id));
        reply.status(200).send(json);
    };
}

export const categoriaController = new CategoriaController();