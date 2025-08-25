import chalk from 'chalk';
import { init_database } from './database/init';
import { add_routes } from './common/routes';
import { INFO } from './common/logger';
import { CFG } from './common/config';
import { server } from './server';

await init_database();

const routes = add_routes.bind(server, '/api/v1');
routes('/health', require('./routes/health'));
routes('/user', require('./routes/user'));

server.listen({
  host: CFG.HOST,
  port: CFG.PORT,
}, (err, address) => {
  if (err) process.exit(1);
  INFO(`server is running at ${chalk.cyan(address)}`);
});
