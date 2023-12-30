import {
  IAuthenticateServiceUseCase,
  AuthenticateServiceDto,
  UnauthorizedException,
} from '@auth';
import { container, containerTokens } from '@container';
import { expect } from 'chai';

describe('auth service use case', () => {
  const authService = container.get<IAuthenticateServiceUseCase>(
    containerTokens.authServiceUseCase
  );

  it('auth a service', async () => {
    const auth = await authService.execute(
      new AuthenticateServiceDto(
        process.env.TEST_SUITE_SIGN_SECRET,
        process.env.TEST_SUITE_SERVICE_NAME
      )
    );

    expect(auth.success).to.be.true;
    expect(auth.toValue()).to.not.be.null;
  });

  it('fail to auth a service - null', async () => {
    const auth = await authService.execute(null);

    expect(auth.success).to.be.false;
    expect(auth.error).to.be.instanceOf(UnauthorizedException);
  });

  it('fail to auth a service - invalid credentials', async () => {
    const auth = await authService.execute(
      new AuthenticateServiceDto('peepee', 'poopoo')
    );

    expect(auth.success).to.be.false;
    expect(auth.error).to.be.instanceOf(UnauthorizedException);
  });

  it('fail to auth a service - invalid token/username combination', async () => {
    const auth = await authService.execute(
      new AuthenticateServiceDto(process.env.TEST_SUITE_SIGN_SECRET, 'penis')
    );

    expect(auth.success).to.be.false;
    expect(auth.error).to.be.instanceOf(UnauthorizedException);
  });

  it('fail to auth service - partial credentials', async () => {
    const auth = await authService.execute(
      new AuthenticateServiceDto(process.env.TEST_SUITE_SIGN_SECRET, null)
    );

    expect(auth.success).to.be.false;
  });
});
