import { containerTokens } from '@container';
import { applicationEmitter, IUseCase } from '@shared';
import { Result } from '@shared';
import { inject, injectable } from 'inversify';
import { CreateActionDto, ActionDto, ActionTypeDto } from '../dto';
import { IActionMapper, IActionRepo } from '../interfaces';
import { IGetActionTypeUseCase } from './get-action-type.use-case';

export interface ICreateActionUseCase<ActionData>
  extends IUseCase<CreateActionDto<ActionData>, ActionDto<ActionData>> {}

@injectable()
export class CreateActionUseCase<ActionData>
  implements ICreateActionUseCase<ActionData>
{
  public constructor(
    @inject(containerTokens.mongoActionMapper)
    private readonly _actionMapper: IActionMapper<ActionData>,

    @inject(containerTokens.mongoActionRepo)
    private readonly _actionRepo: IActionRepo<ActionData>,

    @inject(containerTokens.getActionTypeUseCase)
    private readonly _getActionTypeUseCase: IGetActionTypeUseCase
  ) {}

  /**
   * This is a generic interface for persisting data related to
   * an event that occurred in the game. It also emits an event on the
   * websocket with the related data.
   *
   * For example, when a user creates an account, it will persist the
   * "action" which would be called ACCOUNT_CREATE, and an event called
   * accountCreate would be emitted on the websocket.
   *
   * The action data is a simple set of data related to the event
   * which allows client to render a message. In the case of creating
   * an account, the data would include the username. The message
   * would look something like this:
   *
   * {username} created an account = HurricaneDancer created an account
   */
  public async execute(
    data?: CreateActionDto<ActionData>
  ): Promise<Result<ActionDto<ActionData>>> {
    // get the type of action from cache
    const actionType = await this._getActionTypeUseCase.execute(data?.typeId);
    if (!actionType.success) return Result.fail(actionType.error);

    // convert the action type to an entity
    const actionTypeEntity = ActionTypeDto.from(actionType.toValue());
    if (!actionTypeEntity.success) return Result.fail(actionTypeEntity.error);
    const actionTypeEntityValue = actionTypeEntity.toValue();

    // create the action
    const mappedAction = CreateActionDto.from<ActionData>(data);
    if (!mappedAction.success) return Result.fail(mappedAction.error);
    const actionValue = mappedAction.toValue();
    actionValue.setActionType(actionTypeEntityValue);

    // persist the action
    const savedAction = await this._actionRepo.save(actionValue);
    if (!savedAction.success) return Result.fail(savedAction.error);

    // create a new action dto
    const actionDto = ActionDto.to(actionValue);
    if (!actionDto.success) return Result.fail(actionDto.error);
    const actionDtoValue = actionDto.toValue();
    const emitAction = JSON.stringify(actionDtoValue);

    // emit the action dto onto the websocket
    applicationEmitter.emit(actionDtoValue.type.event, emitAction);

    const createdActionDto = this._actionMapper.toGeneralAction(actionDtoValue);

    applicationEmitter.emit(
      'actionCreate',
      JSON.stringify(createdActionDto.toValue())
    );

    // return the action dto
    return Result.ok(actionDtoValue);
  }
}
