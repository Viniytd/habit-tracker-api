import { prisma } from '../../lib/prisma.js';
import type { Usuario, Prisma } from '../../generated/prisma/client.js';

export class UsuarioRepository {

    public async findAll(): Promise<Usuario[]> {
        return prisma.usuario.findMany();
    }

    public async findById(id: number): Promise<Usuario | null> {
        return prisma.usuario.findUnique({
            where: { id: id }
        });
    }

    // ✅ CORRIGIDO AQUI
    public async create(data: Prisma.UsuarioCreateInput): Promise<Usuario> {
        return prisma.usuario.create({ data });
    }

    // ✅ CORRIGIDO AQUI
    public async update(
        id: number,
        data: Prisma.UsuarioUpdateInput
    ): Promise<Usuario> {
        return prisma.usuario.update({
            where: { id: id },
            data
        });
    }

    public async delete(id: number): Promise<Usuario> {
        return prisma.usuario.delete({
            where: { id: id }
        });
    }
}