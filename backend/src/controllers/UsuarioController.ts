import type { FastifyRequest, FastifyReply } from 'fastify';
import { UsuarioRepository } from '../repositories/UsuarioRepository.js';
import argon2 from 'argon2';

// ✅ DTO correto (não usa Prisma direto)
type CreateUsuarioDTO = {
  nome: string;
  email: string;
  senha: string;
};

type UpdateUsuarioDTO = {
  nome?: string;
  email?: string;
  senha?: string;
};

export class UsuarioController {
  private usuarioRepository = new UsuarioRepository();

  // ✅ CREATE (com hash)
  post = async (
    request: FastifyRequest<{ Body: CreateUsuarioDTO }>,
    reply: FastifyReply
  ) => {
    try {
      const { nome, email, senha } = request.body;

      const senhaHash = await argon2.hash(senha);

      const usuario = await this.usuarioRepository.create({
        nome,
        email,
        senha: senhaHash
      });

      reply.status(201).send(usuario);
    } catch (error) {
      reply.status(500).send({ message: 'Erro ao criar usuário' });
    }
  };

  // ✅ GET ALL
  get = async (_request: FastifyRequest, reply: FastifyReply) => {
    const usuarios = await this.usuarioRepository.findAll();
    reply.status(200).send(usuarios);
  };

  // ✅ GET BY ID
  getParamId = async (
    request: FastifyRequest<{ Params: { id: string } }>,
    reply: FastifyReply
  ) => {
    const { id } = request.params;
    const usuario = await this.usuarioRepository.findById(Number(id));

    if (!usuario) {
      reply.status(404).send({ message: 'Usuario not found' });
      return;
    }

    reply.status(200).send(usuario);
  };

  putParamId = async (
  request: FastifyRequest<{
    Params: { id: string };
    Body: UpdateUsuarioDTO;
  }>,
  reply: FastifyReply
) => {
  const user = (request as any).user; // 🔐 vem do JWT
  const { id } = request.params;
  const body = request.body;

  // 🚫 bloqueia se tentar alterar outro usuário
  if (user.id !== Number(id)) {
    reply.status(403).send({ message: 'Sem permissão' });
    return;
  }

  try {
    // 🔐 hash da senha se vier
    if (body.senha) {
      body.senha = await argon2.hash(body.senha);
    }

    const usuario = await this.usuarioRepository.update(
      Number(id),
      body
    );

    reply.status(200).send(usuario);
  } catch {
    reply.status(404).send({ message: 'Usuario not found' });
  }
};

  // ✅ DELETE
  deleteParamId = async (
    request: FastifyRequest<{ Params: { id: string } }>,
    reply: FastifyReply
  ) => {
    const user = (request as any).user;
    const { id } = request.params;
    if (user.id !== Number(id)) {
        reply.status(403).send({ message: 'Sem permissão' });
        return;
     }
    const usuario = await this.usuarioRepository.delete(Number(id));

    reply.status(200).send(usuario);
  };
}

export const usuarioController = new UsuarioController();