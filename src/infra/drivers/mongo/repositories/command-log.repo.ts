import {
  ICommandLogRepo,
  ICommandLogMapper,
  CommandLogEntity,
  FailedToCreateCommandLogException,
} from '@cmd';
import { containerTokens } from '@container';
import { IEncryptionPlugin } from '@shared';
import { Result } from '@shared';
import { injectable, inject } from 'inversify';
import { CommandLogModel } from '../models/command-log.model';

@injectable()
export class MongoCommandLogRepo implements ICommandLogRepo {
  public constructor(
    @inject(containerTokens.mongoCommandLogMapper)
    private readonly _commandLogMapper: ICommandLogMapper,

    @inject(containerTokens.encryptionPlugin)
    private readonly _encryptionPlugin: IEncryptionPlugin
  ) {}

  public async save(data: CommandLogEntity): Promise<Result<CommandLogEntity>> {
    const model = this._commandLogMapper.toPersistence(data);
    if (!model.success) return Result.fail(model.error);

    const modelValue = model.toValue();
    // privacy by default. encrypt the usage data if present.
    if (modelValue.usage !== null) {
      const enc = this._encryptionPlugin.encrypt(modelValue.usage);
      if (!enc.success) return Result.fail(enc.error);
      modelValue.usage = enc.toValue();
    }

    const saved = await Result.tryAsync<any>(async () =>
      CommandLogModel.create(modelValue)
    );
    if (!saved.success)
      return Result.fail(new FailedToCreateCommandLogException());

    data.assignId(saved.toValue()._id.toString());

    return Result.ok(data);
  }
}
