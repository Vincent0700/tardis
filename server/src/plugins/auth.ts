import type { Role } from '@/database/models/user';
import { CFG } from '@/common/config';
import fp from 'fastify-plugin';

interface UserPayload {
  id: string;
  username: string;
  role: Role;
}

export default fp(async (server) => {

  server.register(require('@fastify/jwt'), {
    secret: CFG.JWT_SECRET,
  });

});

export const Auth = (callback?: (user: UserPayload) => boolean) => async (request: any, reply: any) => {
  try {
    const user: UserPayload = await request.jwtVerify();
    if (callback && !callback(user)) {
      reply.code(403).send({ message: 'Forbidden' });
    }
  } catch (err) {
    reply.send(err);
  }
}

declare module 'fastify' {

  interface FastifyRequest {
    user?: UserPayload;
    jwtVerify(): Promise<any>;
  }

  interface FastifyReply {
    jwtSign(payload: any, options?: any): Promise<string>;
  }

}
