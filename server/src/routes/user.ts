
import type { Route } from '@/common/routes';
import z from 'zod';
import { Auth } from '@/plugins/auth';
import { database } from '@/database';
import { User } from '@/database/models/user';
import { and, eq } from 'drizzle-orm';

const LoginSchema = z.object({
  username: z.string(),
  password: z.string(),
});

export default [
  {
    method: 'GET',
    onRequest: [Auth()],
    handler: async (req, reply) => {
      return reply.send(req.user);
    }
  },
  {
    url: '/login',
    method: 'POST',
    schema: { body: LoginSchema },
    handler: async (req, reply) => {
      const { username, password } = req.body as z.infer<typeof LoginSchema>;
      const user = await database.select_one(User, and(
        eq(User.schema.username, username),
        eq(User.schema.password, password),
      ));
      if (!user) return reply.code(401).send({ message: 'Invalid username or password' });
      const payload = { 
        id: user.data.id,
        username: user.data.username,
        role: user.data.role,
      };
      const token = await reply.jwtSign({ 
        id: user.data.id,
        username: user.data.username,
        role: user.data.role,
      });
      return reply.send({ token, payload });
    }
  }
] satisfies Route[];
