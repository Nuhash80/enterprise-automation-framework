import path from 'path';
import dotenv from 'dotenv';

/**
 * Loads environment-specific settings.
 *
 * Pick the environment with TEST_ENV (qa | uat). Defaults to qa.
 *   TEST_ENV=uat npx playwright test
 *
 * Values come from env/<env>.env; anything already set in the shell
 * (for example, secrets injected by CI) wins over the file.
 */
export type EnvName = 'qa' | 'uat';

const envName = (process.env.TEST_ENV ?? 'qa').toLowerCase() as EnvName;

if (!['qa', 'uat'].includes(envName)) {
  throw new Error(`Unknown TEST_ENV "${envName}". Use "qa" or "uat".`);
}

dotenv.config({ path: path.resolve(__dirname, '..', 'env', `${envName}.env`) });

function required(name: string): string {
  const value = process.env[name];
  if (!value) {
    throw new Error(`Missing required setting ${name} for environment "${envName}".`);
  }
  return value;
}

export const env = {
  name: envName,
  uiBaseUrl: required('UI_BASE_URL'),
  apiBaseUrl: required('API_BASE_URL'),
  apiUsername: required('API_USERNAME'),
  apiPassword: required('API_PASSWORD'),
  defaultPassword: required('UI_PASSWORD'),
};
