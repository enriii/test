import { FastifyInstance } from 'fastify';
import { z } from 'zod';
import { progress, plans, generateId } from '../db';
import { Progress } from '../types';

const createProgressSchema = z.object({
  planId: z.string(),
  percentage: z.number().min(0).max(100),
  notes: z.string(),
});

export async function progressRoutes(fastify: FastifyInstance) {
  fastify.get(
    '/plan/:planId',
    {
      onRequest: [fastify.authenticate],
    },
    async (request, reply) => {
      const { planId } = request.params as { planId: string };
      const payload = request.user as { userId: string };
      const plan = plans.get(planId);

      if (!plan) {
        return reply.status(404).send({ error: 'Plan not found' });
      }

      if (plan.userId !== payload.userId) {
        return reply.status(403).send({ error: 'Forbidden' });
      }

      const planProgress = Array.from(progress.values()).filter((p) => p.planId === planId);
      return reply.send({ progress: planProgress });
    }
  );

  fastify.post(
    '/',
    {
      onRequest: [fastify.authenticate],
    },
    async (request, reply) => {
      try {
        const body = createProgressSchema.parse(request.body);
        const payload = request.user as { userId: string };
        const plan = plans.get(body.planId);

        if (!plan) {
          return reply.status(404).send({ error: 'Plan not found' });
        }

        if (plan.userId !== payload.userId) {
          return reply.status(403).send({ error: 'Forbidden' });
        }

        const progressId = generateId();
        const newProgress: Progress = {
          id: progressId,
          planId: body.planId,
          userId: payload.userId,
          percentage: body.percentage,
          notes: body.notes,
          createdAt: new Date(),
        };

        progress.set(progressId, newProgress);
        return reply.status(201).send({ progress: newProgress });
      } catch (error) {
        if (error instanceof z.ZodError) {
          return reply.status(400).send({ error: error.errors });
        }
        return reply.status(500).send({ error: 'Internal server error' });
      }
    }
  );

  fastify.get(
    '/:id',
    {
      onRequest: [fastify.authenticate],
    },
    async (request, reply) => {
      const { id } = request.params as { id: string };
      const payload = request.user as { userId: string };
      const prog = progress.get(id);

      if (!prog) {
        return reply.status(404).send({ error: 'Progress not found' });
      }

      if (prog.userId !== payload.userId) {
        return reply.status(403).send({ error: 'Forbidden' });
      }

      return reply.send({ progress: prog });
    }
  );
}
