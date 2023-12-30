import { containerTokens } from '@container';
import { Guard, IAuthPlugin, IUseCase } from '@shared';
import { Result } from '@shared';
import { injectable, inject } from 'inversify';
import { AuthenticateServiceDto } from '../dto';
import { UnauthorizedException } from '../../exceptions';

const authTokens = {
  [process.env.DISCORD_SERVICE_NAME as string]: process.env.DISCORD_SIGN_SECRET,
  [process.env.TEST_SUITE_SERVICE_NAME as string]:
    process.env.TEST_SUITE_SIGN_SECRET,
};

export interface IAuthenticateServiceUseCase
  extends IUseCase<AuthenticateServiceDto, string> {}

@injectable()
export class AuthenticateServiceUseCase implements IAuthenticateServiceUseCase {
  public constructor(
    @inject(containerTokens.authPlugin)
    private readonly _authPlugin: IAuthPlugin
  ) {}

  public async execute(data: AuthenticateServiceDto): Promise<Result<string>> {
    if (!data) return Result.fail(new UnauthorizedException());

    const validProps = Guard.againstInvalidTypeBulk([
      { name: 'serviceName', arg: data?.serviceName, target: 'string' },
      { name: 'serviceToken', arg: data?.serviceToken, target: 'string' },
    ]);
    if (!validProps.success) return Result.fail(validProps.error);

    const service = authTokens[data?.serviceName];
    if (!service) return Result.fail(new UnauthorizedException());

    const validToken = data?.serviceToken === service;
    if (!validToken) return Result.fail(new UnauthorizedException());

    const token = await this._authPlugin.execute({
      service: data.serviceName,
    });

    return Result.ok(token.toValue());
  }
}
