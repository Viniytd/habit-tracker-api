import Fastify from 'fastify';
import cors from '@fastify/cors';
import fastifySwagger from '@fastify/swagger';
import fastifySwaggerUi from '@fastify/swagger-ui';

import categoriaRoutes from './routes/categoria.route.js';
import usuarioRoutes from './routes/usuario.route.js';
import habitoRoutes from './routes/habito.route.js';
import homeRoutes from './routes/home.routes.js';
import registroHabitoRoutes from './routes/registroHabito.route.js';
import metaRoutes from './routes/meta.route.js';
import notificacaoRoutes from './routes/notificacao.route.js';
import progressoRoutes from './routes/progresso.route.js';
import configuracaoRoutes from './routes/configuracao.route.js';
import authRoutes from './routes/auth.route.js';

import { authMiddleware } from './middlewares/auth.middleware.js';

const app = Fastify({ logger: true });

await app.register(cors, {
  origin: "*",
  methods: "*"
});

await app.register(fastifySwagger, {
  openapi: {
    info: {
      title: 'HabbitTracker API',
      description: 'API REST HABITOS',
      version: '1.0.0',
    },
    servers: [{ url: 'http://localhost:3000' }],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT',
        },
      },
    },
  },
});

await app.register(fastifySwaggerUi, {
  routePrefix: '/docs',
});


// 🔐 Middleware global (VERSÃO CORRIGIDA)
app.addHook('onRequest', async (request, reply) => {

  const url = (request.url ?? '').split('?')[0] as string;

  // 🔓 rotas públicas
  if (
    url.startsWith('/auth') ||     // login
    url.startsWith('/docs') ||     // swagger
    (request.method === 'POST' && url.startsWith('/usuarios')) // cadastro
  ) {
    return;
  }

  // 🔒 resto protegido
  await authMiddleware(request, reply);
});


// 📌 Rotas
app.register(homeRoutes);
app.register(usuarioRoutes, { prefix: '/usuarios' });
app.register(habitoRoutes, { prefix: '/habitos' });
app.register(categoriaRoutes, { prefix: '/categorias' });
app.register(registroHabitoRoutes, { prefix: '/registros' });
app.register(metaRoutes, { prefix: '/metas' });
app.register(notificacaoRoutes, { prefix: '/notificacoes' });
app.register(progressoRoutes, { prefix: '/progressos' });
app.register(configuracaoRoutes, { prefix: '/configuracoes' });
app.register(authRoutes, { prefix: '/auth' });


// 🚀 Start
const start = async () => {
  try {
    await app.listen({ port: 3000 });
    console.log('Server running on http://localhost:3000');
  } catch (err) {
    app.log.error(err);
    process.exit(1);
  }
};

start();