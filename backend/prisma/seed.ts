import { prisma } from '../lib/prisma.js'
import argon2 from 'argon2';

async function main() {
  // 🔐 hash das senhas
  const senhaVinicius = await argon2.hash('12345678');
  const senhaJoao = await argon2.hash('12345678');

  // 🧹 limpa tabelas (ordem importa por causa de FK)
  await prisma.categoria.deleteMany();
  await prisma.usuario.deleteMany();

  // 👤 cria usuários
  await prisma.usuario.createMany({
    data: [
      {
        nome: 'Vinicius',
        email: 'vini@gmail.com',
        senha: senhaVinicius
      },
      {
        nome: 'Joao',
        email: 'joao@gmail.com',
        senha: senhaJoao
      }
    ]
  });

  // 📂 cria categorias padrão
  await prisma.categoria.createMany({
    data: [
      { nome: 'Exercício físico' },
      { nome: 'Estudo' },
      { nome: 'Leitura' },
      { nome: 'Alimentação saudável' },
      { nome: 'Sono' },
      { nome: 'Produtividade' },
      { nome: 'Saúde mental' },
      { nome: 'Lazer' }
    ]
  });

  console.log('🌱 Seed executado com sucesso!');
}

main()
  .catch((e) => {
    console.error('Erro no seed:', e)
    process.exit(1)
  })
  .finally(() => {
    prisma.$disconnect();
    console.log('Seed concluído!');
  });