import 'fastify';
import type { FastifyRequest as _FastifyRequest, FastifyReply as _FastifyReply } from 'fastify';

declare module 'fastify' {
  interface FastifyInstance {
    authenticate: (_request: _FastifyRequest, _reply: _FastifyReply) => Promise<void>;
  }

  interface FastifyRequest {
    user?: {
      userId: string;
      email: string;
    };
  }
}
