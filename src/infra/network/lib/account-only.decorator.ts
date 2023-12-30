import { container, containerTokens } from '@container';
import { IProblemDetailMapepr, UnauthorizedError } from '@infra';
import { IAuthPlugin } from '@shared';
import { ExceptionTypes } from '@types';
import { Request, Response } from 'express';
import { getRequestToken } from './get-request-token';

/**
 * Ensures that the requester is a service. These are used on protected
 * routes like creating an account.
 */
export const accountOnly = () => (target: any, prop: any, descriptor: any) => {
  const original = descriptor.value;

  descriptor.value = async function (req: Request, res: Response) {
    const problemDetails = container.get<IProblemDetailMapepr>(
      containerTokens.problemDetailsMapper
    );
    const authPlugin = container.get<IAuthPlugin>(containerTokens.authPlugin);

    const isAccount = await authPlugin.requesterIsAccount(getRequestToken(req));
    if (!isAccount.success)
      return problemDetails.detailOnly(
        new UnauthorizedError(
          'Unauthorized user',
          'You must use a user account to access this route',
          ExceptionTypes.validation
        )
      );

    return original.call(this, req, res);
  };
};
