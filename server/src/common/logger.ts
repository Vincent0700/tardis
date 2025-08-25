import chalk from 'chalk';

const now = () => {
  const date = new Date();
  const HH = String(date.getHours()).padStart(2, '0');
  const MM = String(date.getMinutes()).padStart(2, '0');
  const SS = String(date.getSeconds()).padStart(2, '0');
  return `${HH}:${MM}:${SS}`;
}

export const INFO = (...args: any[]) => {
  console.info(chalk.gray(now()), chalk.green('INFO'), ...args);
}

export const WARN = (...args: any[]) => {
  console.log(chalk.gray(now()), chalk.yellow('WARN'), ...args);
}

export const ERROR = (message: string) => {
  console.error(chalk.gray(now()), chalk.red('ERROR:'), chalk.red(message));
}
