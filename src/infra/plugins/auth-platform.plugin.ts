import { IAuthenticateAccountUseCase, AuthenticateAccountDto } from '@auth';
import { containerTokens } from '@container';
import { IAuthPlatformPlugin } from '@shared';
import { Result } from '@shared';
import { PlatformTypes } from '@types';
import { inject, injectable } from 'inversify';
import passport from 'passport';
import DiscordStrategy from 'passport-discord';

@injectable()
export class AuthPlatformPlugin implements IAuthPlatformPlugin {
  public constructor(
    @inject(containerTokens.authAccountUseCase)
    private readonly _authAccountUseCase: IAuthenticateAccountUseCase
  ) {}

  public async auth(account: AuthenticateAccountDto): Promise<Result<string>> {
    return this._authAccountUseCase.execute(account);
  }

  public setupAuthenticators(): void {
    this.setupDiscordAuth();
  }

  private setupDiscordAuth(): void {
    const scopes = process.env.DISCORD_OAUTH_SCOPES.split(',');

    passport.use(
      new DiscordStrategy(
        {
          clientID: process.env.DISCORD_CLIENT_ID,
          clientSecret: process.env.DISCORD_CLIENT_SECRET,
          callbackURL: '/auth/discord/callback',
          scope: scopes,
        },
        async (_: string, _1: string, profile: any, done: Function) => {
          const userAccount = await this.auth(
            new AuthenticateAccountDto(
              profile.id,
              profile.username,
              PlatformTypes.WEBSITE
            )
          );
          if (!userAccount.success) return done(userAccount.error, null);

          return done(null, userAccount.toValue());
        }
      )
    );
  }
}
