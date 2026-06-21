import type { FastifyRequest, FastifyReply } from 'fastify';
import { HabitoRepository } from '../repositories/HabitoRepository.js';
import type { Habito } from '../../generated/prisma/client.js';

export class HabitoController {
    private habitoRepository = new HabitoRepository();

    // ✅ POST (força usuarioId do token)
    post = async (
        request: FastifyRequest<{ Body: Omit<Habito, 'idHabito'> }>,
        reply: FastifyReply
    ) => {
        const user = (request as any).user;

        const json = await this.habitoRepository.create({
            ...request.body,
            usuarioId: user.id // 🔒 garante dono correto
        });

        reply.status(201).send(json);
    };

    // ✅ GET (lista só os hábitos do usuário)
    get = async (request: FastifyRequest, reply: FastifyReply) => {
        const user = (request as any).user;

        const json = await this.habitoRepository.findByUsuarioId(user.id);

        reply.status(200).send(json);
    };

    // ✅ GET BY ID (bloqueia acesso a outros)
    getParamId = async (
        request: FastifyRequest<{ Params: { id: string } }>,
        reply: FastifyReply
    ) => {
        const user = (request as any).user;
        const id = parseInt(request.params.id);

        const json = await this.habitoRepository.findById(id);

        if (!json) {
            reply.status(404).send({ message: 'Habito not found' });
            return;
        }

        if (json.usuarioId !== user.id) {
            reply.status(403).send({ message: 'Sem permissão' });
            return;
        }

        reply.status(200).send(json);
    };

    // ✅ PUT (bloqueia alteração de outros)
    putParamId = async (
        request: FastifyRequest<{
            Params: { id: string },
            Body: Omit<Habito, 'idHabito'>
        }>,
        reply: FastifyReply
    ) => {
        const user = (request as any).user;
        const id = parseInt(request.params.id);

        const habito = await this.habitoRepository.findById(id);

        if (!habito) {
            reply.status(404).send({ message: 'Habito not found' });
            return;
        }

        if (habito.usuarioId !== user.id) {
            reply.status(403).send({ message: 'Sem permissão' });
            return;
        }

        try {
            const json = await this.habitoRepository.update(
                id,
                request.body
            );
            reply.status(200).send(json);
        } catch {
            reply.status(404).send({ message: 'Habito not found' });
        }
    };

    // ✅ DELETE (bloqueia exclusão de outros)
    deleteParamId = async (
        request: FastifyRequest<{ Params: { id: string } }>,
        reply: FastifyReply
    ) => {
        const user = (request as any).user;
        const id = parseInt(request.params.id);

        const habito = await this.habitoRepository.findById(id);

        if (!habito) {
            reply.status(404).send({ message: 'Habito not found' });
            return;
        }

        if (habito.usuarioId !== user.id) {
            reply.status(403).send({ message: 'Sem permissão' });
            return;
        }

        const json = await this.habitoRepository.delete(id);

        reply.status(200).send(json);
    };
}

export const habitoController = new HabitoController();