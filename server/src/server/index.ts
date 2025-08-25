import fastify from 'fastify';
import fastify_cors from '@fastify/cors';
import fastify_auth from '../plugins/auth';
import { serializerCompiler, validatorCompiler, type ZodTypeProvider } from 'fastify-type-provider-zod';

export const server = fastify({
  bodyLimit: 10 * 1024 * 1024, // 10MB
  requestTimeout: 30 * 1000,   // 30s
})
.withTypeProvider<ZodTypeProvider>()
.setSerializerCompiler(serializerCompiler)
.setValidatorCompiler(validatorCompiler);

await server.register(fastify_auth);
await server.register(fastify_cors, { origin: '*' });
