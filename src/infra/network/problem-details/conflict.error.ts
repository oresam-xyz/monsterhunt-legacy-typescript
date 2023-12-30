import {
  FailedToCreateAccountException,
  AlreadyRequestedAccountDeletionException,
  InvalidAccountStateException,
  AccountAlreadyExistsExcpetion,
} from '@account';
import { FailedToCreateActionException } from '@action';
import { CharacterAlreadyExistsException } from '@character';
import { EncryptionException, TokenAlreadyBlacklistedException } from '@shared';
import { FailedToDeleteOperationException } from '@def-op';
import { SettlementAlreadyExistsException } from '@settlement';
import { HttpProblemDetails } from './problem-details';
import { ProblemExceptionStore } from './problem-exception-store';

export class ConflicError extends HttpProblemDetails {
  public constructor(title: string, details: string, type: string) {
    super(title, details, 409, type);
  }
}

export const conflictErrorStore = new ProblemExceptionStore(ConflicError, [
  FailedToCreateAccountException,
  FailedToCreateActionException,
  FailedToDeleteOperationException,
  AlreadyRequestedAccountDeletionException,
  InvalidAccountStateException,
  EncryptionException,
  CharacterAlreadyExistsException,
  TokenAlreadyBlacklistedException,
  SettlementAlreadyExistsException,
  AccountAlreadyExistsExcpetion,
]);
