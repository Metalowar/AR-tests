import 'dotenv/config';
import { env } from 'node:process';

export function getCredentials() {
  const { LOGIN: username, PASSWORD: password } = env;
  if (!username || !password) {
    throw new Error('Set LOGIN and PASSWORD in .env.');
  }

  return { username, password };
}
