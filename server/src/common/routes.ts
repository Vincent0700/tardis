import type { FastifyInstance, RouteOptions } from 'fastify';
import { INFO } from './logger';
import chalk from 'chalk';

export type Route = Omit<RouteOptions, 'url'> & { url?: string };

export function add_routes(this: FastifyInstance, prefix: string, url: string, routes: Route[] | { default: Route[] }) {
  url = prefix + url;
  routes = Array.isArray(routes) ? routes : routes.default;
  routes.forEach((route) => {
    url = route.url ? (url + route.url) : url;
    INFO(`route ${chalk.dim(route.method)} ${chalk.cyan(url)}`);
    this.route({ ...route, url });
  });
}
