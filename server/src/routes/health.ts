import type { Route } from '@/common/routes';

export default [
  {
    method: 'GET',
    handler: async (_, reply) => {
      return reply.send('running.');
    }
  }
] satisfies Route[];
