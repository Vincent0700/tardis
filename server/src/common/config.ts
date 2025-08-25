import 'dotenv/config';
import path from 'path';
import shell from 'shelljs';

const DATA_DIR = path.resolve(process.env.DATA_DIR!);

export const CFG = {
  HOST: process.env.HOST!,
  PORT: parseInt(process.env.PORT!),
  DATA_DIR,
  PHOTO_DIR: path.join(DATA_DIR, 'photos'),
  DOWNLOAD_DIR: path.join(DATA_DIR, 'downloads'),
  ADMIN_USERNAME: process.env.ADMIN_USERNAME!,
  ADMIN_PASSWORD: process.env.ADMIN_PASSWORD!,
  JWT_SECRET: process.env.JWT_SECRET!,
}

shell.mkdir('-p', CFG.DATA_DIR);
shell.mkdir('-p', CFG.PHOTO_DIR);
shell.mkdir('-p', CFG.DOWNLOAD_DIR);
