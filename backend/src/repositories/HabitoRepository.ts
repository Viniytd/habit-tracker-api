import { prisma } from '../../lib/prisma.js';
import type { Habito } from '../../generated/prisma/client.js';

export class HabitoRepository {
    public async findAll(): Promise<Habito[]> {
        return prisma.habito.findMany();
    }

    public async findById(id: number): Promise<Habito | null> {
        return prisma.habito.findUnique({
            where: { id: id }
        });
    }

    public async create(data: Omit<Habito, 'idHabito'>): Promise<Habito> {
        return prisma.habito.create({ data });
    }
    public async findByUsuarioId(usuarioId: number): Promise<Habito[]> {
        return prisma.habito.findMany({
            where: { usuarioId }
        });
    }
    public async update(
        id: number,
        data: Partial<Omit<Habito, 'idHabito'>>
    ): Promise<Habito> {
        return prisma.habito.update({
            where: { id: id },
            data
        });
    }

    public async delete(id: number): Promise<Habito> {
        return prisma.habito.delete({
            where: { id: id }
        });
    }
}