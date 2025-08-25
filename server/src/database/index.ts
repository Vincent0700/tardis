import path from 'path';
import shell from 'shelljs';
import { drizzle, LibSQLDatabase } from 'drizzle-orm/libsql';
import { CFG } from '@/common/config';
import { User } from './models/user';
import type { ModelBase } from './core/base';
import { SQL } from 'drizzle-orm';

const models = {
  User,
}

export class Database {

  readonly db: LibSQLDatabase<any>;

  get models() {
    return models;
  }

  constructor() {
    const schema = Object.fromEntries(Object.values(models).map(m => [m.name, m.schema]));
    const url = `file:${path.join(CFG.DATA_DIR, 'sqlite.db')}`;
    this.db = drizzle({ schema, connection: { url } });
    shell.exec('pnpm drizzle:push', { silent: true });
  }

  async select_one(model: ValueOf<typeof models>, where?: SQL) {
    const item = await database.db.select().from(model.schema).where(where).get();
    return item ? new model(item) : null;
  }

  async insert_one(item: ModelBase<any, any>) {
    return await this.db.insert(item.schema).values(item.data).execute();
  }

}

export const database = new Database();
