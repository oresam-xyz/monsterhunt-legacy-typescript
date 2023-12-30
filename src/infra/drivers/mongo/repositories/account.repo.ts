import {
  IAccountRepo,
  IAccountMapper,
  AccountAggregate,
  FailedToCreateAccountException,
  FailedToGetAccountException,
  FailedToUpdateAccountException,
} from '@account';
import { containerTokens } from '@container';
import { ILoggerPlugin, IDatabaseErrorsPlugin } from '@shared';
import { Result } from '@shared';
import { inject, injectable } from 'inversify';
import { isValidObjectId, Types } from 'mongoose';
import { AccountModel } from '../models';

@injectable()
export class MongoAccountRepo implements IAccountRepo {
  public constructor(
    @inject(containerTokens.mongoAccountMapper)
    private readonly _accountMapper: IAccountMapper,

    @inject(containerTokens.loggerPlugin)
    private readonly _logger: ILoggerPlugin,

    @inject(containerTokens.databaseErrorsPlugin)
    private readonly _dbErrors: IDatabaseErrorsPlugin
  ) {}

  private assignCharacterSlotIds(entity: AccountAggregate, data: any) {
    const slots: any[] = data.character_slots;
    slots.forEach((slot: any, index: number) => {
      entity.slots[index].assignId(slot._id.toString());
    });
  }

  public async save(data: AccountAggregate): Promise<Result<AccountAggregate>> {
    if (!data?.isNew)
      return Result.fail(
        new FailedToCreateAccountException('Account already exists')
      );
    const acountModel = this._accountMapper.toPersistence(data);
    if (!acountModel.success) return Result.fail(acountModel.error);
    const accountModelData = acountModel.toValue();

    const account = await Result.tryAsync<any>(
      async () => await AccountModel.create(accountModelData)
    );

    if (!account.success) {
      // normalize the error and convert to string
      const error = this._dbErrors.execute(account.error);
      this._logger.error(error, account.error);
      return Result.fail(new FailedToCreateAccountException(error));
    }
    const accountValue = account.toValue();

    data.assignId(accountValue._id.toString());
    this.assignCharacterSlotIds(data, accountValue);

    return Result.ok(data);
  }

  public async findOne(id: string): Promise<Result<AccountAggregate>> {
    // this allows for multiple ids to be searched for at once. it does mean that it will be doing an $or for one id though.
    let searchOptions: any;
    // this checks if the object id is valid and adds it to the options
    isValidObjectId(id)
      ? (searchOptions = { _id: new Types.ObjectId(id) })
      : (searchOptions = { $or: [{ discord_id: id }] });

    // retrieve the account from the db checking all of the ids
    const result = await Result.tryAsync<any>(async () =>
      AccountModel.aggregate([
        {
          $match: searchOptions,
        },
        {
          $lookup: {
            from: 'deferred_operation',
            localField: '_id',
            foreignField: 'account_id',
            as: 'operations',
          },
        },
        {
          $lookup: {
            from: 'cooldown',
            localField: '_id',
            foreignField: 'account_id',
            as: 'cooldowns',
          },
        },
      ])
    );
    // the result can be a success but not return a value (for some reason idk dont ask me)
    if (!result.success || !result.toValue()[0]) {
      this._logger.debug('Account find', { result, searchOptions });
      this._logger.error('Failed to find account', result.error);
      return Result.fail(
        new FailedToGetAccountException('Could not find entity')
      );
    }
    const resultValue = result.toValue()[0];

    // map the model to an entity
    const mapped = this._accountMapper.fromPersistence(
      resultValue,
      resultValue._id.toString()
    );
    if (!mapped.success) return Result.fail(mapped.error);
    const mappedValue = mapped.toValue();
    this.assignCharacterSlotIds(mappedValue, resultValue);

    return Result.ok(mapped.toValue());
  }

  public async updateOne(
    entity: AccountAggregate
  ): Promise<Result<AccountAggregate>> {
    const model = this._accountMapper.toPersistence(entity);
    if (!model.success) return Result.fail(model.error);

    const result = await Result.tryAsync<any>(async () =>
      AccountModel.findByIdAndUpdate(entity.id.toString(), model.toValue())
    );
    if (!result.success)
      return Result.fail(
        new FailedToUpdateAccountException('Invalid data provided')
      );

    return Result.ok(entity);
  }

  public async count(): Promise<number> {
    return AccountModel.countDocuments();
  }
}
