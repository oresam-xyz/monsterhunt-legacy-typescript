import { containerTokens } from '@container';
import { IAuthPlugin, ILoggerPlugin } from '@shared';
import { NextFunction, Request, Response } from 'express';
import { inject, injectable } from 'inversify';
import { IMiddleware, ProblemDetailsMapper } from '..';
import { getRequestToken } from '../lib';

export interface ICheckAuthMiddleware extends IMiddleware<null> {}

/**
 * This middleware checks if a user is authenticated, with the exception
 * of the exception of a few routes. It does not check for permissions, that is
 * the responsibility of the permission decorator.
 */
@injectable()
export class CheckAuthMiddleware implements ICheckAuthMiddleware {
  /**
   * A list of routes which are exempt from being checked for authentication.
   * NOTE: these routes should still have some kind of authentication. This is just
   * so that if you need an external service to make a request to the server (like a vote service)
   * you can give it a custom token and not have to regenerate it.
   */
  private readonly exemptRoutes: string[] = ['auth'];

  public constructor(
    @inject(containerTokens.authPlugin)
    private readonly _authPlugin: IAuthPlugin,

    @inject(containerTokens.problemDetailsMapper)
    private readonly _problemDetailsMapper: ProblemDetailsMapper,

    @inject(containerTokens.loggerPlugin)
    private readonly _logger: ILoggerPlugin
  ) {}

  /**
   * Gets the main controller/route fromt the request url
   * e.g /auth/discord = auth
   * @param url The url to get the base route from
   * @returns string
   */
  private getBaseUrl(url: string) {
    return url.split('/').at(1);
  }

  public use() {
    const useFunction = async (
      req: Request,
      res: Response,
      next: NextFunction
    ) => {
      // ignore exempt routes from this authentication check
      // checks to see if the url (eg /auth/discord) starts with the request url
      const baseUrl = this.getBaseUrl(req.url);
      if (this.exemptRoutes.includes(baseUrl)) return next();

      // get the token from the request. this is set in the /auth controller
      const token = getRequestToken(req);

      // validate the token using the auth plugin
      const result = await this._authPlugin.verify(token);
      if (!result.success)
        return this._problemDetailsMapper.send(res, result.error);

      return next();
    };

    return useFunction;
  }
}
