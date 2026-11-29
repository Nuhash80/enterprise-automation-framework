import products from '../../test-data/products.json';
import { env } from '../../config/env';

/** Test data for the current environment (TEST_ENV). */
export const testData = products[env.name];
