import {
  ICreateAccountUseCase,
  IGetAccountUseCase,
  IUpdateAccountSettingUseCase,
  IRequestAccountDeletionUseCase,
  ICancelAccountDeleteRequestUseCase,
} from '@account';
import { IGetAccountCharactersUseCase } from '@character';
import { ICreateCommandLogUseCase } from '@cmd';
import { containerTokens } from '@container';
import { IUpdateCooldownUseCase, IGetAccountCooldownsUseCase } from '@cooldown';
import { IProblemDetailMapepr } from '@infra';
import { IAuthPlugin } from '@shared';
import { Request, Response } from 'express';
import { inject } from 'inversify';
import {
  controller,
  Controller,
  httpPost,
  httpGet,
  httpPatch,
  httpDelete,
} from 'inversify-express-utils';
import { accountOnly, serviceOnly } from '../lib';

/**
 * The main account hub.
 */
@controller('/account')
export class AccountController implements Controller {
  public constructor(
    @inject(containerTokens.createAccountUseCase)
    private readonly _createAccountUseCase: ICreateAccountUseCase,

    @inject(containerTokens.getAccountUseCase)
    private readonly _getAccountUseCase: IGetAccountUseCase,

    @inject(containerTokens.problemDetailsMapper)
    private readonly _problemDetailsStrategy: IProblemDetailMapepr,

    @inject(containerTokens.authPlugin)
    private readonly _authPlugin: IAuthPlugin,

    @inject(containerTokens.updateAccountSettingUseCase)
    private readonly _updateAccountSettingsUseCase: IUpdateAccountSettingUseCase,

    @inject(containerTokens.requestAccountDeletionUseCase)
    private readonly _requestAccountDelete: IRequestAccountDeletionUseCase,

    @inject(containerTokens.cancelAccountDeleteRequestUseCase)
    private readonly _cancelAccountDeleteRequest: ICancelAccountDeleteRequestUseCase,

    @inject(containerTokens.updateCooldownUseCase)
    private readonly _updateCooldown: IUpdateCooldownUseCase,

    @inject(containerTokens.getAccountCooldownsUseCase)
    private readonly _getCooldowns: IGetAccountCooldownsUseCase,

    @inject(containerTokens.createCommandLogUseCase)
    private readonly _createCommandLog: ICreateCommandLogUseCase,

    @inject(containerTokens.getAccountCharactersUseCase)
    private readonly _getCharacters: IGetAccountCharactersUseCase
  ) {}

  @httpPost('/')
  @serviceOnly()
  private async createAccount(req: Request, res: Response) {
    // create the account
    const result = await this._createAccountUseCase.execute(req.body);
    if (!result.success)
      return this._problemDetailsStrategy.send(res, result.error);

    // send the result
    return res.status(201).send(result.toValue());
  }

  @httpGet('/me')
  @accountOnly()
  private async getMyAccount(req: Request, res: Response) {
    const token = req.cookies?.token;
    if (!token) return res.redirect(process.env.SERVER_URI);

    const parsed = await this._authPlugin.parse(token);
    if (!parsed.success) return res.redirect(process.env.SERVER_URI);
    const parsedValue = parsed.toValue();

    const account = await this._getAccountUseCase.execute(parsedValue.id);
    if (!account.success)
      return this._problemDetailsStrategy.send(res, account.error);

    return res.status(200).send(account.toValue());
  }

  @httpGet('/:id')
  @serviceOnly()
  private async getAccountById(req: Request, res: Response) {
    const idParam: string = req.params?.id;

    const result = await this._getAccountUseCase.execute(idParam);
    if (!result.success)
      return this._problemDetailsStrategy.send(res, result.error);

    return res.status(200).send(result.toValue());
  }

  @httpPatch('/setting')
  @serviceOnly()
  private async updateAccountSettings(req: Request, res: Response) {
    const result = await this._updateAccountSettingsUseCase.execute(req.body);
    if (!result.success)
      return this._problemDetailsStrategy.send(res, result.error);

    return res.status(200).send(result.toValue());
  }

  @httpDelete('/:id')
  @serviceOnly()
  private async requestAccountDeletion(req: Request, res: Response) {
    const idParam: string = req.params?.id;

    const result = await this._requestAccountDelete.execute(idParam);
    if (!result.success)
      return this._problemDetailsStrategy.send(res, result.error);

    return res.sendStatus(200);
  }

  @httpDelete('/:id/cancel')
  @serviceOnly()
  private async cancelDeleteRequest(req: Request, res: Response) {
    const idParam: string = req.params?.id;

    const result = await this._cancelAccountDeleteRequest.execute(idParam);
    if (!result.success)
      return this._problemDetailsStrategy.send(res, result.error);

    return res.sendStatus(200);
  }

  @httpPost('/cooldown')
  @serviceOnly()
  private async updateAccountCooldown(req: Request, res: Response) {
    const result = await this._updateCooldown.execute(req.body);
    if (!result.success)
      return this._problemDetailsStrategy.send(res, result.error);

    return res.send(result.toValue());
  }

  @httpGet('/:id/cooldown')
  @serviceOnly()
  private async getCooldowns(req: Request, res: Response) {
    const result = await this._getCooldowns.execute(req.params?.id);
    if (!result.success)
      return this._problemDetailsStrategy.send(res, result.error);

    return res.send(result.toValue());
  }

  @httpPost('/command')
  @serviceOnly()
  private async createCommandLog(req: Request, res: Response) {
    const result = await this._createCommandLog.execute(req.body);
    if (!result.success)
      return this._problemDetailsStrategy.send(res, result.error);

    return res.send(result.toValue());
  }

  @httpGet('/:id/characters')
  @serviceOnly()
  private async getCharacterList(req: Request, res: Response) {
    const result = await this._getCharacters.execute(req.params?.id);
    if (!result.success)
      return this._problemDetailsStrategy.send(res, result.error);

    return result.toValue();
  }
}
