import { FastifyInstance } from 'fastify';
import { z } from 'zod';
import { users, generateId } from '../db';
import { AuthResponse, User } from '../types';

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
});

const registerSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
  name: z.string().min(1),
});

export async function authRoutes(fastify: FastifyInstance) {
  fastify.post('/register', async (request, reply) => {
    try {
      const body = registerSchema.parse(request.body);

      const existingUser = Array.from(users.values()).find((u) => u.email === body.email);
      if (existingUser) {
        return reply.status(409).send({ error: 'User already exists' });
      }

      const userId = generateId();
      const user: User = {
        id: userId,
        email: body.email,
        name: body.name,
        createdAt: new Date(),
      };

      users.set(userId, { ...user, password: body.password });

      const token = fastify.jwt.sign({ userId, email: body.email });

      const response: AuthResponse = { token, user };
      return reply.status(201).send(response);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return reply.status(400).send({ error: error.errors });
      }
      return reply.status(500).send({ error: 'Internal server error' });
    }
  });

  fastify.post('/login', async (request, reply) => {
    try {
      const body = loginSchema.parse(request.body);

      const user = Array.from(users.values()).find(
        (u) => u.email === body.email && u.password === body.password
      );

      if (!user) {
        return reply.status(401).send({ error: 'Invalid credentials' });
      }

      const token = fastify.jwt.sign({ userId: user.id, email: user.email });

      const { password: _, ...userWithoutPassword } = user;
      const response: AuthResponse = { token, user: userWithoutPassword };
      return reply.send(response);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return reply.status(400).send({ error: error.errors });
      }
      return reply.status(500).send({ error: 'Internal server error' });
    }
  });

  fastify.get(
    '/me',
    {
      onRequest: [fastify.authenticate],
    },
    async (request, reply) => {
      const payload = request.user as { userId: string; email: string };
      const user = users.get(payload.userId);

      if (!user) {
        return reply.status(404).send({ error: 'User not found' });
      }

      const { password: _, ...userWithoutPassword } = user;
      return reply.send({ user: userWithoutPassword });
    }
  );
}
