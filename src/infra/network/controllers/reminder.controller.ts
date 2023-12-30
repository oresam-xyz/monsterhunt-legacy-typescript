import { containerTokens } from '@container';
import { IProblemDetailMapepr } from '@infra';
import {
  ICreateReminderUseCase,
  IListRemindersByAccountUseCase,
  IDeleteReminderUseCase,
} from '@reminder';
import { Request, Response } from 'express';
import { inject } from 'inversify';
import {
  controller,
  Controller,
  httpPost,
  httpGet,
  httpDelete,
} from 'inversify-express-utils';
import { serviceOnly } from '../lib';

@controller('/reminder')
export class ReminderController implements Controller {
  public constructor(
    @inject(containerTokens.problemDetailsMapper)
    private readonly _problemDetails: IProblemDetailMapepr,

    @inject(containerTokens.createReminderUseCase)
    private readonly _createReminder: ICreateReminderUseCase,

    @inject(containerTokens.listRemindersByAccountUseCase)
    private readonly _listByAccount: IListRemindersByAccountUseCase,

    @inject(containerTokens.deleteReminderUseCase)
    private readonly _deleteReminder: IDeleteReminderUseCase
  ) {}

  @httpPost('/')
  @serviceOnly()
  private async createReminder(req: Request, res: Response) {
    const result = await this._createReminder.execute(req.body);
    if (!result.success) return this._problemDetails.send(res, result.error);

    return res.send(result.toValue());
  }

  @httpGet('/:id')
  @serviceOnly()
  private async getByAccount(req: Request, res: Response) {
    const result = await this._listByAccount.execute(req?.params?.id);
    if (!result.success) return this._problemDetails.send(res, result.error);

    return res.status(200).send(result.toValue());
  }

  @httpDelete('/')
  @serviceOnly()
  private async deleteReminder(req: Request, res: Response) {
    const result = await this._deleteReminder.execute(req.body);
    if (!result.success) return this._problemDetails.send(res, result.error);

    return res.sendStatus(200);
  }
}
