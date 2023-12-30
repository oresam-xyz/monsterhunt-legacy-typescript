import 'reflect-metadata';
import path from 'path';
import { loadEnv } from '@shared';
import Mocha from 'mocha';
import filehound from 'filehound';
import axios from 'axios';

const testModeName = 'test';
loadEnv(testModeName);
import '@container';

import Client from 'src/client';
(async () => {
  await Client.start({
    mode: testModeName,
    network: true,
    seeding: true,
    resetDbBeforeStart: true,
  });
  // authenticate the test service once and make the token an env variable
  const tokenRes = await axios.post(`${process.env.SERVER_URI}/auth/service`, {
    serviceToken: process.env.TEST_SUITE_SIGN_SECRET,
    serviceName: process.env.TEST_SUITE_SERVICE_NAME,
  });
  process.env.TEST_AUTH_TOKEN = tokenRes.data?.token;

  // programmatically run tests with mocha so that it tests in this order:
  const componentFolders = [
    'shared',
    'value-objects',
    'entities',
    'plugins',
    'repositories',
    'use-cases',
    'controllers',
  ];

  const testSuites = new Mocha();

  componentFolders.forEach(folder => {
    // look for all .ts files within the /tests/value-objects for example
    const files = filehound
      .create()
      .path(path.join(__dirname, `./${folder}`))
      .ext('.ts')
      .findSync();

    // loop the files and add them to mocha
    files.forEach(file => testSuites.addFile(file));
  });

  // run the tests
  await new Promise(res => {
    testSuites.run(res);
  });

  process.exit();
})();
