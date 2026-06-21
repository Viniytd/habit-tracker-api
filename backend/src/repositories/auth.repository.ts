import { prisma } from '../../lib/prisma.js';

export async function findUsuarioByEmail(email: string) {
  return prisma.usuario.findUnique({
    where: { email }
  });
}