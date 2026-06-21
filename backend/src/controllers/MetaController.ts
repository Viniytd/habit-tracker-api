import type { FastifyRequest, FastifyReply } from 'fastify';
import { MetaRepository } from '../repositories/MetaRepository.js';
import type { Meta } from '../../generated/prisma/client.js';

export class MetaController {
    private metaRepository = new MetaRepository();

    post = async (
        request: FastifyRequest<{ Body: Omit<Meta, 'id'> }>,
        reply: FastifyReply
    ) => {
        try {
            const json = await this.metaRepository.create(request.body);
            reply.status(201).send(json);
        } catch (err) {
            reply.status(400).send({
                message: 'Erro ao criar meta (verifique se o hábito já possui meta)'
            });
        }
    };

    get = async (request: FastifyRequest, reply: FastifyReply) => {
        const json = await this.metaRepository.findAll();
        reply.status(200).send(json);
    };

    getParamId = async (
        request: FastifyRequest<{ Params: { id: string } }>,
        reply: FastifyReply
    ) => {
        const json = await this.metaRepository.findById(parseInt(request.params.id));

        if (json) {
            reply.status(200).send(json);
        } else {
            reply.status(404).send({ message: 'Meta not found' });
        }
    };

    putParamId = async (
        request: FastifyRequest<{
            Params: { id: string },
            Body: Omit<Meta, 'id'>
        }>,
        reply: FastifyReply
    ) => {
        try {
            const json = await this.metaRepository.update(
                parseInt(request.params.id),
                request.body
            );
            reply.status(200).send(json);
        } catch {
            reply.status(404).send({ message: 'Meta not found' });
        }
    };

    deleteParamId = async (
        request: FastifyRequest<{ Params: { id: string } }>,
        reply: FastifyReply
    ) => {
        const json = await this.metaRepository.delete(parseInt(request.params.id));
        reply.status(200).send(json);
    };
}

export const metaController = new MetaController();