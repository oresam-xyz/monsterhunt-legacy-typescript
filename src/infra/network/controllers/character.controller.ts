import {
  ICreateCharacterUseCase,
  IGetCharacterUseCase,
  IUpdateCharacterNameUseCase,
} from '@character';
import { containerTokens } from '@container';
import { IProblemDetailMapepr } from '@infra';
import { Request, Response } from 'express';
import { inject } from 'inversify';
import {
  controller,
  Controller,
  httpPost,
  httpGet,
  httpPatch,
} from 'inversify-express-utils';
import { serviceOnly } from '../lib';

@controller('/character')
export class CharacterController implements Controller {
  public constructor(
    @inject(containerTokens.createCharacterUseCase)
    private _createCharacter: ICreateCharacterUseCase,

    @inject(containerTokens.problemDetailsMapper)
    private readonly _problemMapper: IProblemDetailMapepr,

    @inject(containerTokens.getCharacterUseCase)
    private readonly _getCharacter: IGetCharacterUseCase,

    @inject(containerTokens.updateCharacterNameUseCase)
    private readonly _updateName: IUpdateCharacterNameUseCase
  ) {}

  @httpPost('/')
  @serviceOnly()
  public async createCharacter(req: Request, res: Response) {
    const result = await this._createCharacter.execute(req.body);
    if (!result.success) return this._problemMapper.send(res, result.error);

    return res.send(result.toValue());
  }

  @httpGet('/:id')
  @serviceOnly()
  private async getCharacter(req: Request, res: Response) {
    const result = await this._getCharacter.execute(req.params?.id);
    if (!result.success) return this._problemMapper.send(res, result.error);

    return res.status(200).send(result.toValue());
  }

  @httpPatch('/name')
  @serviceOnly()
  private async updateName(req: Request, res: Response) {
    const result = await this._updateName.execute(req.body);
    if (!result.success) return this._problemMapper.send(res, result.error);

    return res.sendStatus(200);
  }
}
