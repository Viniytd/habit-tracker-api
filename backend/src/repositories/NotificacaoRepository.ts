import { prisma } from '../../lib/prisma.js';
import type { Notificacao } from '../../generated/prisma/client.js';

export class NotificacaoRepository {
    public async findAll(): Promise<Notificacao[]> {
        return prisma.notificacao.findMany();
    }

    public async findById(id: number): Promise<Notificacao | null> {
        return prisma.notificacao.findUnique({
            where: { id }
        });
    }

    public async create(data: Omit<Notificacao, 'id' | 'dataEnvio' | 'lida'>): Promise<Notificacao> {
        return prisma.notificacao.create({ data });
    }
    public async findByUsuarioId(usuarioId: number) {
  return prisma.notificacao.findMany({
    where: { usuarioId }
  });
}
    public async update(
        id: number,
        data: Partial<Omit<Notificacao, 'id'>>
    ): Promise<Notificacao> {
        return prisma.notificacao.update({
            where: { id },
            data
        });
    }

    public async delete(id: number): Promise<Notificacao> {
        return prisma.notificacao.delete({
            where: { id }
        });
    }
}