import { prisma } from '../../lib/prisma.js';
import type { Progresso } from '../../generated/prisma/client.js';

export class ProgressoRepository {
    public async findAll(): Promise<Progresso[]> {
        return prisma.progresso.findMany();
    }

    public async findById(id: number): Promise<Progresso | null> {
        return prisma.progresso.findUnique({
            where: { id }
        });
    }

    public async create(data: Omit<Progresso, 'id'>): Promise<Progresso> {
        return prisma.progresso.create({ data });
    }

    public async update(
        id: number,
        data: Partial<Omit<Progresso, 'id'>>
    ): Promise<Progresso> {
        return prisma.progresso.update({
            where: { id },
            data
        });
    }

    public async delete(id: number): Promise<Progresso> {
        return prisma.progresso.delete({
            where: { id }
        });
    }
}