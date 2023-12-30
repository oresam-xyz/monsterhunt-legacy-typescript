import {
  IAuthenticateServiceUseCase,
  AuthenticateServiceUseCase,
  IAuthenticateAccountUseCase,
  AuthenticateAccountUseCase,
} from '@auth';
import { ContainerModule, interfaces } from 'inversify';
import { authTokens } from '../tokens';

export const authModule = new ContainerModule((bind: interfaces.Bind) => {
  bind<IAuthenticateServiceUseCase>(authTokens.authServiceUseCase).to(
    AuthenticateServiceUseCase
  );
  bind<IAuthenticateAccountUseCase>(authTokens.authAccountUseCase).to(
    AuthenticateAccountUseCase
  );
});
