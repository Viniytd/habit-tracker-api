import type { FastifyInstance } from 'fastify';

export default async function homeRoutes(app: FastifyInstance) {
  app.get('/', {
    schema: {
      hide: true
    }
  }, async () => {
    return { message: 'API Habit Tracker rodando 🚀' };
  });
}