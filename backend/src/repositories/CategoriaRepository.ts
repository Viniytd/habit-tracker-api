import { prisma } from '../../lib/prisma.js';
import type { Categoria } from '../../generated/prisma/client.js';

export class CategoriaRepository {
    public async findAll(): Promise<Categoria[]> {
        return prisma.categoria.findMany();
    }

    public async findById(id: number): Promise<Categoria | null> {
        return prisma.categoria.findUnique({
            where: { id }
        });
    }

    public async create(data: Omit<Categoria, 'id'>): Promise<Categoria> {
        return prisma.categoria.create({ data });
    }

    public async update(
        id: number,
        data: Partial<Omit<Categoria, 'id'>>
    ): Promise<Categoria> {
        return prisma.categoria.update({
            where: { id },
            data
        });
    }

    public async delete(id: number): Promise<Categoria> {
        return prisma.categoria.delete({
            where: { id }
        });
    }
}