import {
  IGetAccountRoleActionUseCase,
  IGetAccountRoleTypesUseCase,
} from '@account';
import { containerTokens } from '@container';
import { ProblemDetailsMapper } from '@infra';
import { Request, Response } from 'express';
import { inject } from 'inversify';
import { controller, Controller, httpGet } from 'inversify-express-utils';

@controller('/account/role')
export class AccountRoleController implements Controller {
  public constructor(
    @inject(containerTokens.getAccountRoleTypeUseCase)
    private readonly _getAccountRoleTypesUseCase: IGetAccountRoleTypesUseCase,

    @inject(containerTokens.getAccountRoleActionUseCase)
    private readonly _getAccountRoleActionsUseCase: IGetAccountRoleActionUseCase,

    @inject(containerTokens.problemDetailsMapper)
    private readonly _problemDetailsStrategy: ProblemDetailsMapper
  ) {}

  @httpGet('/type')
  private async getAccountRoleTypes(req: Request, res: Response) {
    const result = await this._getAccountRoleTypesUseCase.execute();
    if (!result.success)
      return this._problemDetailsStrategy.send(res, result.error);

    return res.send(result.toValue());
  }

  @httpGet('/action')
  private async getAccountRoleActions(req: Request, res: Response) {
    const result = await this._getAccountRoleActionsUseCase.execute();
    if (!result.success)
      return this._problemDetailsStrategy.send(res, result.error);

    return res.send(result.toValue());
  }
}
