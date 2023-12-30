import { IAuthenticateServiceUseCase } from '@auth';
import { containerTokens, container } from '@container';
import { ProblemDetailsMapper } from '@infra';
import { IAuthPlugin } from '@shared';
import { NextFunction, Request, Response } from 'express';
import { inject } from 'inversify';
import {
  controller,
  Controller,
  httpPost,
  httpGet,
} from 'inversify-express-utils';
import passport from 'passport';

@controller('/auth')
export class AuthController implements Controller {
  public constructor(
    @inject(containerTokens.authServiceUseCase)
    private readonly _authServiceUseCase: IAuthenticateServiceUseCase,

    @inject(containerTokens.authPlugin)
    private readonly _authPlugin: IAuthPlugin,

    @inject(containerTokens.problemDetailsMapper)
    private readonly _problemDetailsStrategy: ProblemDetailsMapper
  ) {}

  @httpPost('/service')
  private async auth(req: Request, res: Response) {
    // generate the token
    const token = await this._authServiceUseCase.execute(req.body);
    if (!token.success)
      return this._problemDetailsStrategy.send(res, token.error);
    const tokenValue = token.toValue();

    // tell the client to set this cookie
    res.cookie('token', tokenValue, {
      httpOnly: true,
    });

    // we set the token in the body just as another way to consume the received token
    return res.status(200).send({ token: tokenValue });
  }

  @httpGet('/logout')
  private async logout(req: Request, res: Response) {
    // check if the user is already logged in
    const cookie = req.cookies?.token;
    if (!cookie) return res.redirect(process.env.PRIMARY_URI);
    await this._authPlugin.expire(cookie);

    // clear their cookies and redirect
    res.clearCookie('token');
    res.redirect(process.env.PRIMARY_URI);
  }

  @httpGet(
    '/discord',
    async (req: Request, res: Response, next: NextFunction) => {
      const authPlugin: IAuthPlugin = container.get<IAuthPlugin>(
        containerTokens.authPlugin
      );
      // if the user is already authenticated, there is no reason to authenticate them again
      // TODO cover the use cases of deleted accounts
      const token = req.cookies?.token;
      const validToken = await authPlugin.verify(token);
      if (validToken.success) return res.redirect(process.env.PRIMARY_URI);
      next();
    },
    passport.authenticate('discord')
  )
  private async authDiscord(req: Request, res: Response) {}

  @httpGet(
    '/discord/callback',
    passport.authenticate('discord', {
      failureRedirect: '/',
      session: false,
    }),
    (req: Request, res: Response) => {
      res.cookie('token', req.user, { httpOnly: true });
      res.redirect(process.env.PRIMARY_URI);
    }
  )
  private async authDiscordCallback(req: Request, res: Response) {}

  @httpPost('/expire/:token')
  private async expire(req: Request, res: Response) {
    const result = await this._authPlugin.expire(req.params?.token);
    if (!result.success)
      return this._problemDetailsStrategy.send(res, result.error);

    return res.sendStatus(200);
  }
}
