import type { FastifyRequest, FastifyReply } from 'fastify';
import { ProgressoRepository } from '../repositories/ProgressoRepository.js';
import type { Progresso } from '../../generated/prisma/client.js';

export class ProgressoController {
    private progressoRepository = new ProgressoRepository();

    post = async (
        request: FastifyRequest<{ Body: Omit<Progresso, 'id'> }>,
        reply: FastifyReply
    ) => {
        try {
            const json = await this.progressoRepository.create(request.body);
            reply.status(201).send(json);
        } catch {
            reply.status(400).send({
                message: 'Erro ao criar progresso (verifique se o hábito já possui progresso)'
            });
        }
    };

    get = async (request: FastifyRequest, reply: FastifyReply) => {
        const json = await this.progressoRepository.findAll();
        reply.status(200).send(json);
    };

    getParamId = async (
        request: FastifyRequest<{ Params: { id: string } }>,
        reply: FastifyReply
    ) => {
        const json = await this.progressoRepository.findById(parseInt(request.params.id));

        if (json) {
            reply.status(200).send(json);
        } else {
            reply.status(404).send({ message: 'Progresso not found' });
        }
    };

    putParamId = async (
        request: FastifyRequest<{
            Params: { id: string },
            Body: Partial<Omit<Progresso, 'id'>>
        }>,
        reply: FastifyReply
    ) => {
        try {
            const json = await this.progressoRepository.update(
                parseInt(request.params.id),
                request.body
            );
            reply.status(200).send(json);
        } catch {
            reply.status(404).send({ message: 'Progresso not found' });
        }
    };

    deleteParamId = async (
        request: FastifyRequest<{ Params: { id: string } }>,
        reply: FastifyReply
    ) => {
        const json = await this.progressoRepository.delete(parseInt(request.params.id));
        reply.status(200).send(json);
    };
}

export const progressoController = new ProgressoController();