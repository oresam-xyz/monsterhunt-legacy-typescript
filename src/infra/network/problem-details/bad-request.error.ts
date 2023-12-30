import { InvalidSettingValue, NoDeleteRequestException } from '@account';
import { FailedToDeleteActionsException } from '@action';
import {
  FailedToCreateCharacterException,
  NoSlotsRemainingException,
  FailedToUpdateCharacterException,
} from '@character';
import {
  InvalidCommandKeyException,
  FailedToCreateCommandLogException,
} from '@cmd';
import {
  FailedToUpdateCooldownException,
  InvalidCooldownKeyException,
} from '@cooldown';
import {
  FailedToCreateGameVersionException,
  FailedToMapObjectException,
  FailedToAnonymizeAccountException,
  InvalidTimeStringException,
  DateConflictException,
  InvalidEntityIdException,
} from '@shared';
import { FailedToCreateOperationException } from '@def-op';
import { FailedToCreateSettlementException } from '@settlement';
import { ValidationException } from '@shared';
import { HttpProblemDetails } from './problem-details';
import { ProblemExceptionStore } from './problem-exception-store';

export class BadRequestError extends HttpProblemDetails {
  public constructor(title: string, details: string, type: string) {
    super(title, details, 400, type);
  }
}

export const badRequestErrorStore = new ProblemExceptionStore(BadRequestError, [
  ValidationException,
  FailedToCreateGameVersionException,
  InvalidSettingValue,
  FailedToCreateOperationException,
  FailedToMapObjectException,
  NoDeleteRequestException,
  FailedToAnonymizeAccountException,
  InvalidTimeStringException,
  DateConflictException,
  InvalidCommandKeyException,
  FailedToUpdateCooldownException,
  InvalidCooldownKeyException,
  FailedToCreateCommandLogException,
  FailedToCreateCharacterException,
  NoSlotsRemainingException,
  FailedToUpdateCharacterException,
  InvalidEntityIdException,
  FailedToDeleteActionsException,
  FailedToCreateSettlementException,
]);
