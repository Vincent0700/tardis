import { ModelBase } from '../core/base';
import { uuid } from '../core/uuid';
import { text, int, sqliteTable } from 'drizzle-orm/sqlite-core';

export enum Role {
  GUEST = 'guest',
  ADMIN = 'admin',
}

export const UserSchema = sqliteTable('user', {
  id: text().primaryKey(),
  username: text().notNull().unique(),
  password: text().notNull(),
  role: text().notNull().default('guest'),
  create_at: int().notNull(),
  update_at: int().notNull(),
});

export class User extends ModelBase<User.Type, typeof User> {

  static readonly name = 'user';
  static readonly schema = UserSchema;

  constructor(data?: Partial<User.Type>) {
    super({
      id: data?.id ?? uuid(),
      username: data?.username ?? '',
      password: data?.password ?? '',
      role: data?.role ?? Role.GUEST,
      create_at: Date.now(),
      update_at: Date.now(),
    });
  }

}

export namespace User {
  export type Type = typeof UserSchema.$inferSelect;
}
