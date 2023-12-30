import 'reflect-metadata';
import { loadEnv } from './shared/lib';

const mode = loadEnv();

import '@container';

// import client here
import Client from './client';
// initialize the client
(async () =>
  Client.start({
    mode,
    network: true,
    seeding: true,
  }))();
