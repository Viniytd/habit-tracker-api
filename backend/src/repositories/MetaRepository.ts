import { prisma } from '../../lib/prisma.js';
import type { Meta } from '../../generated/prisma/client.js';

export class MetaRepository {
    public async findAll(): Promise<Meta[]> {
        return prisma.meta.findMany();
    }

    public async findById(id: number): Promise<Meta | null> {
        return prisma.meta.findUnique({
            where: { id }
        });
    }
    public async findByUsuarioId(usuarioId: number) {
  return prisma.meta.findMany({
    where: {
      habito: {
        usuarioId
      }
    }
  });
}
    public async create(data: Omit<Meta, 'id'>): Promise<Meta> {
        return prisma.meta.create({ data });
    }

    public async update(
        id: number,
        data: Partial<Omit<Meta, 'id'>>
    ): Promise<Meta> {
        return prisma.meta.update({
            where: { id },
            data
        });
    }

    public async delete(id: number): Promise<Meta> {
        return prisma.meta.delete({
            where: { id }
        });
    }
}