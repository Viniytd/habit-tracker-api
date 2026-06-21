import { prisma } from '../../lib/prisma.js';
import type { RegistroHabito } from '../../generated/prisma/client.js';

export class RegistroHabitoRepository {
    public async findAll(): Promise<RegistroHabito[]> {
        return prisma.registroHabito.findMany();
    }

    public async findById(id: number): Promise<RegistroHabito | null> {
        return prisma.registroHabito.findUnique({
            where: { id }
        });
    }

    public async create(data: Omit<RegistroHabito, 'id'>): Promise<RegistroHabito> {
        return prisma.registroHabito.create({ data });
    }
    public async findByUsuarioId(usuarioId: number) {
  return prisma.registroHabito.findMany({
    where: {
      habito: {
        usuarioId
      }
    }
  });
}
    public async update(
        id: number,
        data: Partial<Omit<RegistroHabito, 'id'>>
    ): Promise<RegistroHabito> {
        return prisma.registroHabito.update({
            where: { id },
            data
        });
    }

    public async delete(id: number): Promise<RegistroHabito> {
        return prisma.registroHabito.delete({
            where: { id }
        });
    }
}