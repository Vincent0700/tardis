import { database } from '.';
import { eq } from 'drizzle-orm';
import { md5 } from '@/common/md5';
import { CFG } from '@/common/config';
import { Role, User } from './models/user';

export const init_database = async () => {
  await init_users.call(database);
}

const init_users = async function() {
  const user = await database.select_one(User, eq(User.schema.role, Role.ADMIN));
  if (user) return;
  await database.insert_one(new User({
    username: CFG.ADMIN_USERNAME,
    password: md5(CFG.ADMIN_PASSWORD),
    role: Role.ADMIN
  }));
}
