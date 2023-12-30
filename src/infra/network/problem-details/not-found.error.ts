import {
  FailedToGetAccountException,
  FailedToGetAccountRoleActionsException,
  FailedToGetAccountRoleTypesException,
  InvalidSettingIdentifierException,
} from '@account';
import { CharacterNotExistException } from '@character';
import { CooldownNotFoundException } from '@cooldown';
import {
  OperationTypeNotFoundException,
  OperationNotFoundException,
} from '@def-op';
import { ReminderNotFoundException } from '@reminder';
import { SettlementNotFoundException } from '@settlement';
import { HttpProblemDetails } from './problem-details';
import { ProblemExceptionStore } from './problem-exception-store';

export class NotFoundError extends HttpProblemDetails {
  public constructor(title: string, details: string, type: string) {
    super(title, details, 404, type);
  }
}

export const notFoundErrorStore = new ProblemExceptionStore(NotFoundError, [
  FailedToGetAccountException,
  FailedToGetAccountRoleActionsException,
  FailedToGetAccountRoleTypesException,
  InvalidSettingIdentifierException,
  OperationTypeNotFoundException,
  OperationNotFoundException,
  ReminderNotFoundException,
  CooldownNotFoundException,
  CharacterNotExistException,
  SettlementNotFoundException,
]);
