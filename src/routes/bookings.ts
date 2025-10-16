import { FastifyInstance } from 'fastify';
import { z } from 'zod';
import { bookings, plans, generateId } from '../db';
import { Booking } from '../types';

const createBookingSchema = z.object({
  planId: z.string(),
  date: z.string().datetime(),
  duration: z.number().min(15),
});

const updateBookingSchema = z.object({
  date: z.string().datetime().optional(),
  duration: z.number().min(15).optional(),
  status: z.enum(['pending', 'confirmed', 'cancelled']).optional(),
});

export async function bookingRoutes(fastify: FastifyInstance) {
  fastify.get(
    '/',
    {
      onRequest: [fastify.authenticate],
    },
    async (request, reply) => {
      const payload = request.user as { userId: string };
      const userBookings = Array.from(bookings.values()).filter(
        (booking) => booking.userId === payload.userId
      );
      return reply.send({ bookings: userBookings });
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
      const booking = bookings.get(id);

      if (!booking) {
        return reply.status(404).send({ error: 'Booking not found' });
      }

      if (booking.userId !== payload.userId) {
        return reply.status(403).send({ error: 'Forbidden' });
      }

      return reply.send({ booking });
    }
  );

  fastify.post(
    '/',
    {
      onRequest: [fastify.authenticate],
    },
    async (request, reply) => {
      try {
        const body = createBookingSchema.parse(request.body);
        const payload = request.user as { userId: string };
        const plan = plans.get(body.planId);

        if (!plan) {
          return reply.status(404).send({ error: 'Plan not found' });
        }

        if (plan.userId !== payload.userId) {
          return reply.status(403).send({ error: 'Forbidden' });
        }

        const bookingId = generateId();
        const booking: Booking = {
          id: bookingId,
          planId: body.planId,
          userId: payload.userId,
          date: new Date(body.date),
          duration: body.duration,
          status: 'pending',
          createdAt: new Date(),
          updatedAt: new Date(),
        };

        bookings.set(bookingId, booking);
        return reply.status(201).send({ booking });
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
        const body = updateBookingSchema.parse(request.body);
        const payload = request.user as { userId: string };
        const booking = bookings.get(id);

        if (!booking) {
          return reply.status(404).send({ error: 'Booking not found' });
        }

        if (booking.userId !== payload.userId) {
          return reply.status(403).send({ error: 'Forbidden' });
        }

        const updatedBooking: Booking = {
          ...booking,
          ...body,
          date: body.date ? new Date(body.date) : booking.date,
          updatedAt: new Date(),
        };

        bookings.set(id, updatedBooking);
        return reply.send({ booking: updatedBooking });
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
      const booking = bookings.get(id);

      if (!booking) {
        return reply.status(404).send({ error: 'Booking not found' });
      }

      if (booking.userId !== payload.userId) {
        return reply.status(403).send({ error: 'Forbidden' });
      }

      bookings.delete(id);
      return reply.status(204).send();
    }
  );
}
