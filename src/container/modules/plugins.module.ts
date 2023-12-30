import {
  ILoggerPlugin,
  ITracerPlugin,
  IDatabaseErrorsPlugin,
  IAuthPlugin,
  IDateFormatPlugin,
  IAuthPlatformPlugin,
  IGeneratorPlugin,
  ITimePlugin,
  IEncryptionPlugin,
} from '@shared';
import {
  LoggerPlugin,
  TracerPlugin,
  DatabaseErrorsPlugin,
  AuthPlugin,
  DateFormatPlugin,
  AuthPlatformPlugin,
  GeneratorPlugin,
  TimePlugin,
  EncryptionPlugin,
} from '@infra';

import { ContainerModule, interfaces } from 'inversify';
import { pluginTokens } from '../tokens';

export const pluginsModule = new ContainerModule((bind: interfaces.Bind) => {
  bind<ILoggerPlugin>(pluginTokens.loggerPlugin).to(LoggerPlugin);

  bind<ITracerPlugin>(pluginTokens.tracerPlugin).to(TracerPlugin);

  bind<IDatabaseErrorsPlugin>(pluginTokens.databaseErrorsPlugin).to(
    DatabaseErrorsPlugin
  );

  bind<IAuthPlugin>(pluginTokens.authPlugin).to(AuthPlugin);

  bind<IDateFormatPlugin>(pluginTokens.dateFormatPlugin).to(DateFormatPlugin);

  bind<IAuthPlatformPlugin>(pluginTokens.authPlatformPlugin).to(
    AuthPlatformPlugin
  );

  bind<IGeneratorPlugin>(pluginTokens.generatorPlugin).to(GeneratorPlugin);

  bind<ITimePlugin>(pluginTokens.timePlugin).to(TimePlugin);

  bind<IEncryptionPlugin>(pluginTokens.encryptionPlugin).to(EncryptionPlugin);
});
