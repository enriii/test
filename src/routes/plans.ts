import { FastifyInstance } from 'fastify';
import { z } from 'zod';
import { plans, generateId } from '../db';
import { Plan } from '../types';

const createPlanSchema = z.object({
  title: z.string().min(1),
  description: z.string(),
  startDate: z.string().datetime(),
  endDate: z.string().datetime(),
});

const updatePlanSchema = z.object({
  title: z.string().min(1).optional(),
  description: z.string().optional(),
  startDate: z.string().datetime().optional(),
  endDate: z.string().datetime().optional(),
  status: z.enum(['active', 'completed', 'cancelled']).optional(),
});

export async function planRoutes(fastify: FastifyInstance) {
  fastify.get(
    '/',
    {
      onRequest: [fastify.authenticate],
    },
    async (request, reply) => {
      const payload = request.user as { userId: string };
      const userPlans = Array.from(plans.values()).filter((plan) => plan.userId === payload.userId);
      return reply.send({ plans: userPlans });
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
      const plan = plans.get(id);

      if (!plan) {
        return reply.status(404).send({ error: 'Plan not found' });
      }

      if (plan.userId !== payload.userId) {
        return reply.status(403).send({ error: 'Forbidden' });
      }

      return reply.send({ plan });
    }
  );

  fastify.post(
    '/',
    {
      onRequest: [fastify.authenticate],
    },
    async (request, reply) => {
      try {
        const body = createPlanSchema.parse(request.body);
        const payload = request.user as { userId: string };

        const planId = generateId();
        const plan: Plan = {
          id: planId,
          userId: payload.userId,
          title: body.title,
          description: body.description,
          startDate: new Date(body.startDate),
          endDate: new Date(body.endDate),
          status: 'active',
          createdAt: new Date(),
          updatedAt: new Date(),
        };

        plans.set(planId, plan);
        return reply.status(201).send({ plan });
      } catch (error) {
        if (error instanceof z.ZodError) {
          return reply.status(400).send({ error: error.errors });
        }
        return reply.status(500).send({ error: 'Internal server error' });
      }
    }
  );

  fastify.patch(
    '/:id',
    {
      onRequest: [fastify.authenticate],
    },
    async (request, reply) => {
      try {
        const { id } = request.params as { id: string };
        const body = updatePlanSchema.parse(request.body);
        const payload = request.user as { userId: string };
        const plan = plans.get(id);

        if (!plan) {
          return reply.status(404).send({ error: 'Plan not found' });
        }

        if (plan.userId !== payload.userId) {
          return reply.status(403).send({ error: 'Forbidden' });
        }

        const updatedPlan: Plan = {
          ...plan,
          ...body,
          startDate: body.startDate ? new Date(body.startDate) : plan.startDate,
          endDate: body.endDate ? new Date(body.endDate) : plan.endDate,
          updatedAt: new Date(),
        };

        plans.set(id, updatedPlan);
        return reply.send({ plan: updatedPlan });
      } catch (error) {
        if (error instanceof z.ZodError) {
          return reply.status(400).send({ error: error.errors });
        }
        return reply.status(500).send({ error: 'Internal server error' });
      }
    }
  );

  fastify.delete(
    '/:id',
    {
      onRequest: [fastify.authenticate],
    },
    async (request, reply) => {
      const { id } = request.params as { id: string };
      const payload = request.user as { userId: string };
      const plan = plans.get(id);

      if (!plan) {
        return reply.status(404).send({ error: 'Plan not found' });
      }

      if (plan.userId !== payload.userId) {
        return reply.status(403).send({ error: 'Forbidden' });
      }

      plans.delete(id);
      return reply.status(204).send();
    }
  );
}
