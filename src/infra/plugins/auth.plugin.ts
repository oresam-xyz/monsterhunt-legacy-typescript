import { IGetAccountRoleActionUseCase } from '@account';
import { UnauthorizedException, RequesterNotService } from '@auth';
import { containerTokens } from '@container';
import {
  IAuthPlugin,
  ILoggerPlugin,
  TokenAlreadyBlacklistedException,
} from '@shared';
import { Result } from '@shared';
import { injectable, inject } from 'inversify';
import jwt from 'jsonwebtoken';
import { IRedisDriver } from '../drivers';

/**
 * This plugin is a wrapper for the jsonwebtoken library.
 * It can sign new tokens, verify them, and parse them.
 */
@injectable()
export class AuthPlugin implements IAuthPlugin {
  public constructor(
    @inject(containerTokens.loggerPlugin)
    private readonly _logger: ILoggerPlugin,

    @inject(containerTokens.getAccountRoleActionUseCase)
    private readonly _getAccountRoleActionUseCase: IGetAccountRoleActionUseCase,

    @inject(containerTokens.redisDriver)
    private readonly _redisDriver: IRedisDriver
  ) {}

  public async execute(data: any): Promise<Result<string>> {
    // sign the data using the signing secret
    const result = Result.try<string>(() =>
      jwt.sign(data, process.env.AUTH_SIGN_SECRET, {
        expiresIn: process.env.TOKEN_EXPIRE_TIME,
      })
    );

    if (result.success) {
      this._logger.debug('Generated token', result);
      return Result.ok(result.toValue());
    }

    // there was an error
    this._logger.error(result.error.message, result.error);
    return Result.fail(new UnauthorizedException());
  }

  public async verify(token: any): Promise<Result<boolean>> {
    if (!token) return Result.fail(new UnauthorizedException());
    // verify that the token is valid
    const result = Result.try<string>(() =>
      jwt.verify(token, process.env.AUTH_SIGN_SECRET)
    );
    if (!result.success) return Result.fail(new UnauthorizedException());

    const isBlacklisted = await this._redisDriver.getKey<string>(
      `token_${token}`
    );
    if (isBlacklisted) return Result.fail(new UnauthorizedException());

    return Result.ok(true);
  }

  public async parse(token: string): Promise<Result<any>> {
    // verify that the token is valid before parsing it
    if (!token) return Result.fail(new UnauthorizedException());
    const valid = await this.verify(token);
    if (!valid.success) return Result.fail(valid.error);

    // decode the content of the token
    const result = Result.try(() => jwt.decode(token));
    if (result.success) {
      this._logger.debug('Parsed token', result);
      return Result.ok(result.toValue());
    }

    this._logger.error(result.error.message, result.error);
    return Result.fail(new UnauthorizedException());
  }

  public async requesterIsService(token: string): Promise<Result<boolean>> {
    if (!token) return Result.fail(new UnauthorizedException());

    // parse the data of the token
    const parsed = await this.parse(token);
    if (!parsed.success) return Result.fail(parsed.error);
    const parsedValue = parsed.toValue();

    // returns a boolean if the property 'serivce' exists on the token object
    // TODO: refactor this. debug log is probably not necessary
    const isService = !!parsedValue?.service;
    this._logger.debug('Is a service?', isService);

    return isService
      ? Result.ok(isService)
      : Result.fail(new RequesterNotService());
  }

  public async requesterIsAccount(token: string): Promise<Result<boolean>> {
    if (!token) return Result.fail(new UnauthorizedException());

    const parsed = await this.parse(token);
    if (!parsed.success) return Result.fail(new UnauthorizedException());
    const parsedValue = parsed.toValue();

    // check that the token data has a username and an id, then convert it to a boolean
    const isAccount = !!(parsedValue?.username && parsedValue?.id);
    if (!isAccount) return Result.fail(new UnauthorizedException());

    return Result.ok(true);
  }

  public async assertPermission(
    token: string,
    permission: string
  ): Promise<Result<boolean>> {
    if (!token) return Result.fail(new UnauthorizedException());

    // checks if the requester is a service or not, and grants permission if they are
    const isService = await this.requesterIsService(token);
    if (isService.success) return Result.ok(true);

    // parses the token data and returns the object
    const tokenData = await this.parse(token);
    if (!tokenData.success) return Result.fail(tokenData.error);
    let convertedTokenData = tokenData.toValue();

    // retrieves all the account role actions
    const actions = await this._getAccountRoleActionUseCase.execute();
    if (!actions.success) return Result.fail(actions.error);
    let convertedActionData = actions.toValue();

    // the requester is a user/account at this point
    const accountRoles: number[] = convertedTokenData?.roles ?? [];
    if (!accountRoles) return Result.fail(new UnauthorizedException());
    const action = convertedActionData.find(act => act.name === permission);
    if (!action)
      return Result.fail(
        new UnauthorizedException('Route permission misconfiguration')
      );
    // checks to see if the user has at least one role that the action requires
    const actionHasRole = action.roles.some(r => accountRoles.includes(r));
    if (actionHasRole) return Result.ok(true);

    const error = new UnauthorizedException(
      `Invalid permissions. Requires ${permission}`
    );
    this._logger.error(error.message, error);
    return Result.fail(error);
  }

  public async expire(token: string): Promise<Result<boolean>> {
    const verified = await this.verify(token);
    if (!verified.success) return Result.fail(verified.error);
    // we do it this way because if it is one object it can cause some updating issues
    // (if it is being overwritten many times it may become out of date)
    const key = `token_${token}`;

    // check if the key already exists, there is no reason to blacklist more than once
    const isListed = await this._redisDriver.getKey<string>(key);
    if (isListed) return Result.fail(new TokenAlreadyBlacklistedException());

    // set the token as expired
    await this._redisDriver.setKey(key, token);

    return Result.ok(true);
  }
}
