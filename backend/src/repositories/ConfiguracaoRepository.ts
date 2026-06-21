import { prisma } from '../../lib/prisma.js';
import type { Configuracao } from '../../generated/prisma/client.js';

export class ConfiguracaoRepository {
    public async findAll(): Promise<Configuracao[]> {
        return prisma.configuracao.findMany();
    }

    public async findById(id: number): Promise<Configuracao | null> {
        return prisma.configuracao.findUnique({
            where: { id }
        });
    }

    public async create(data: Omit<Configuracao, 'id'>): Promise<Configuracao> {
        return prisma.configuracao.create({ data });
    }

    public async update(
        id: number,
        data: Partial<Omit<Configuracao, 'id'>>
    ): Promise<Configuracao> {
        return prisma.configuracao.update({
            where: { id },
            data
        });
    }

    public async delete(id: number): Promise<Configuracao> {
        return prisma.configuracao.delete({
            where: { id }
        });
    }
}