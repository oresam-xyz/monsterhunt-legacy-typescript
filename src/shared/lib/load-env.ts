import path from 'path';
import dotenv from 'dotenv';
import { version } from 'package.json';
const envFiles = ['config', 'game-config', 'constants'];

/**
 * This function controls how the encironment is loaded.
 * Use this if you want to make another application which uses a similar
 * environment, like the tests.
 */
export function loadEnv(staticMode?: string): string {
  // load the environment variables from the .env files
  envFiles.forEach(file =>
    dotenv.config({ path: path.join(__dirname, `../../../config/${file}.env`) })
  );
  process.env.GAME_VERSION = version;

  // find the mode on the command and start the client in this mode
  const modes = process.env.AVAILABLE_MODES.split(',');
  // finally configure all of the environment variables
  const mode =
    staticMode ??
    process.argv.find(m => modes.includes(m)) ??
    process.env.NODE_ENV;
  if (!mode) throw new Error('Mode not found');

  process.env.NODE_ENV = mode.toLowerCase();

  return mode;
}
