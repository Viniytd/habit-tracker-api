import type { FastifyRequest, FastifyReply } from 'fastify';
import { RegistroHabitoRepository } from '../repositories/RegistroHabitoRepository.js';
import type { RegistroHabito } from '../../generated/prisma/client.js';

export class RegistroHabitoController {
    private registroRepository = new RegistroHabitoRepository();

    post = async (
        request: FastifyRequest<{ Body: Omit<RegistroHabito, 'id'> }>,
        reply: FastifyReply
    ) => {
        const json = await this.registroRepository.create(request.body);
        reply.status(201).send(json);
    };

    get = async (request: FastifyRequest, reply: FastifyReply) => {
        const json = await this.registroRepository.findAll();
        reply.status(200).send(json);
    };

    getParamId = async (
        request: FastifyRequest<{ Params: { id: string } }>,
        reply: FastifyReply
    ) => {
        const json = await this.registroRepository.findById(parseInt(request.params.id));

        if (json) {
            reply.status(200).send(json);
        } else {
            reply.status(404).send({ message: 'Registro not found' });
        }
    };

    putParamId = async (
        request: FastifyRequest<{
            Params: { id: string },
            Body: Omit<RegistroHabito, 'id'>
        }>,
        reply: FastifyReply
    ) => {
        try {
            const json = await this.registroRepository.update(
                parseInt(request.params.id),
                request.body
            );
            reply.status(200).send(json);
        } catch {
            reply.status(404).send({ message: 'Registro not found' });
        }
    };

    deleteParamId = async (
        request: FastifyRequest<{ Params: { id: string } }>,
        reply: FastifyReply
    ) => {
        const json = await this.registroRepository.delete(parseInt(request.params.id));
        reply.status(200).send(json);
    };
}

export const registroHabitoController = new RegistroHabitoController();