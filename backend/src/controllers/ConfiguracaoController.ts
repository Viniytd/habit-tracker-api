import type { FastifyRequest, FastifyReply } from 'fastify';
import { ConfiguracaoRepository } from '../repositories/ConfiguracaoRepository.js';
import type { Configuracao } from '../../generated/prisma/client.js';

export class ConfiguracaoController {
    private configuracaoRepository = new ConfiguracaoRepository();

    post = async (
        request: FastifyRequest<{ Body: Omit<Configuracao, 'id'> }>,
        reply: FastifyReply
    ) => {
        try {
            const json = await this.configuracaoRepository.create(request.body);
            reply.status(201).send(json);
        } catch {
            reply.status(400).send({
                message: 'Erro ao criar configuração (usuário já possui configuração)'
            });
        }
    };

    get = async (request: FastifyRequest, reply: FastifyReply) => {
        const json = await this.configuracaoRepository.findAll();
        reply.status(200).send(json);
    };

    getParamId = async (
        request: FastifyRequest<{ Params: { id: string } }>,
        reply: FastifyReply
    ) => {
        const json = await this.configuracaoRepository.findById(parseInt(request.params.id));

        if (json) {
            reply.status(200).send(json);
        } else {
            reply.status(404).send({ message: 'Configuracao not found' });
        }
    };

    putParamId = async (
        request: FastifyRequest<{
            Params: { id: string },
            Body: Partial<Omit<Configuracao, 'id'>>
        }>,
        reply: FastifyReply
    ) => {
        try {
            const json = await this.configuracaoRepository.update(
                parseInt(request.params.id),
                request.body
            );
            reply.status(200).send(json);
        } catch {
            reply.status(404).send({ message: 'Configuracao not found' });
        }
    };

    deleteParamId = async (
        request: FastifyRequest<{ Params: { id: string } }>,
        reply: FastifyReply
    ) => {
        const json = await this.configuracaoRepository.delete(parseInt(request.params.id));
        reply.status(200).send(json);
    };
}

export const configuracaoController = new ConfiguracaoController();