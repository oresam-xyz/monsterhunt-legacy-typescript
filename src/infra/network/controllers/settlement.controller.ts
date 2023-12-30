import { containerTokens } from '@container';
import { IProblemDetailMapepr } from '@infra';
import { ICreateSettlementUseCase, IGetSettlementUseCase } from '@settlement';
import { Request, Response } from 'express';
import { inject } from 'inversify';
import {
  controller,
  Controller,
  httpPost,
  httpGet,
} from 'inversify-express-utils';
import { serviceOnly } from '../lib';

@controller('/settlement')
export class SettlementController implements Controller {
  public constructor(
    @inject(containerTokens.createSettlementUseCase)
    private readonly _createSettlement: ICreateSettlementUseCase,

    @inject(containerTokens.getSettlementUseCase)
    private readonly _getSettlement: IGetSettlementUseCase,

    @inject(containerTokens.problemDetailsMapper)
    private readonly _problemMapper: IProblemDetailMapepr
  ) {}

  @httpPost('/')
  @serviceOnly()
  public async createSettlement(req: Request, res: Response) {
    const result = await this._createSettlement.execute(req.body);
    if (!result.success) return this._problemMapper.send(res, result.error);

    return res.send(result.toValue());
  }

  @httpGet('/:id')
  @serviceOnly()
  private async getSettlement(req: Request, res: Response) {
    const result = await this._getSettlement.execute(req.params?.id);
    if (!result.success) return this._problemMapper.send(res, result.error);

    return res.send(result.toValue());
  }
}
