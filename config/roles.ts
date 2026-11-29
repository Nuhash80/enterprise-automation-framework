import { env } from './env';

/**
 * User roles the suite runs as.
 *
 * Each role gets its own Playwright project and its own saved login
 * session (storageState), so tests never repeat the login steps.
 *
 * The demo app (saucedemo.com) has no Admin/Manager roles, so its
 * built-in users stand in for them. On a real product, map these to
 * your Admin, Manager and End-user accounts.
 */
export interface Role {
  key: string;
  username: string;
  password: string;
  storageState: string;
}

export const roles = {
  standardUser: {
    key: 'standard-user',
    username: 'standard_user',
    password: env.defaultPassword,
    storageState: '.auth/standard-user.json',
  },
  performanceUser: {
    key: 'performance-user',
    username: 'performance_glitch_user',
    password: env.defaultPassword,
    storageState: '.auth/performance-user.json',
  },
} satisfies Record<string, Role>;

export const allRoles: Role[] = Object.values(roles);
