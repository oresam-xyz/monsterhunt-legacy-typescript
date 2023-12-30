import {
  ILoggerMiddleware,
  LoggerMiddleware,
  ICheckAuthMiddleware,
  CheckAuthMiddleware,
  IRateLimitMiddleware,
  RateLimitMiddleware,
} from '@infra';
import { ContainerModule, interfaces } from 'inversify';

import { middlewareTokens } from '../tokens';

export const middlewareModule = new ContainerModule((bind: interfaces.Bind) => {
  bind<ILoggerMiddleware>(middlewareTokens.loggerMiddleware).to(
    LoggerMiddleware
  );

  bind<ICheckAuthMiddleware>(middlewareTokens.checkAuthMiddleware).to(
    CheckAuthMiddleware
  );

  bind<IRateLimitMiddleware>(middlewareTokens.rateLimitMiddleware).to(
    RateLimitMiddleware
  );
});
