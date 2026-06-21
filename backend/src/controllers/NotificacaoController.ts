import type { FastifyRequest, FastifyReply } from 'fastify';
import { NotificacaoRepository } from '../repositories/NotificacaoRepository.js';
import type { Notificacao } from '../../generated/prisma/client.js';

export class NotificacaoController {
    private notificacaoRepository = new NotificacaoRepository();

    post = async (
        request: FastifyRequest<{ Body: Omit<Notificacao, 'id' | 'dataEnvio' | 'lida'> }>,
        reply: FastifyReply
    ) => {
        const json = await this.notificacaoRepository.create(request.body);
        reply.status(201).send(json);
    };

    get = async (request: FastifyRequest, reply: FastifyReply) => {
        const json = await this.notificacaoRepository.findAll();
        reply.status(200).send(json);
    };

    getParamId = async (
        request: FastifyRequest<{ Params: { id: string } }>,
        reply: FastifyReply
    ) => {
        const json = await this.notificacaoRepository.findById(parseInt(request.params.id));

        if (json) {
            reply.status(200).send(json);
        } else {
            reply.status(404).send({ message: 'Notificacao not found' });
        }
    };

    putParamId = async (
        request: FastifyRequest<{
            Params: { id: string },
            Body: Partial<Omit<Notificacao, 'id'>>
        }>,
        reply: FastifyReply
    ) => {
        try {
            const json = await this.notificacaoRepository.update(
                parseInt(request.params.id),
                request.body
            );
            reply.status(200).send(json);
        } catch {
            reply.status(404).send({ message: 'Notificacao not found' });
        }
    };

    deleteParamId = async (
        request: FastifyRequest<{ Params: { id: string } }>,
        reply: FastifyReply
    ) => {
        const json = await this.notificacaoRepository.delete(parseInt(request.params.id));
        reply.status(200).send(json);
    };
}

export const notificacaoController = new NotificacaoController();