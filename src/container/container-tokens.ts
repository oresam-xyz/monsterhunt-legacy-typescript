import {
  accountTokens,
  actionTokens,
  authTokens,
  characterTokens,
  commandLogTokens,
  cooldownTokens,
  deferredOperationTokens,
  driverTokens,
  middlewareTokens,
  pluginTokens,
  reminderTokens,
  settlementTokens,
} from './tokens';

export const containerTokens = {
  ...accountTokens,
  ...authTokens,
  ...driverTokens,
  ...middlewareTokens,
  ...pluginTokens,
  ...actionTokens,
  ...deferredOperationTokens,
  ...reminderTokens,
  ...cooldownTokens,
  ...commandLogTokens,
  ...characterTokens,
  ...settlementTokens,

  // STRATEGIES
  problemDetailsMapper: 'Problem_Details_Mapper',

  // OTHER
  network: 'Network_Service',
};
