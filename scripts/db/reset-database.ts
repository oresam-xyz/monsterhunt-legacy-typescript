import 'reflect-metadata';
import { loadEnv } from '@shared';

loadEnv('test');
import '@container';
import Client from '../../src/client';

/**
 * Resets the database with the seeded data
 */
(async () => {
  await Client.start({
    mode: 'test',
    resetDbBeforeStart: true,
    seeding: true,
    network: false,
  });

  process.exit();
})();
