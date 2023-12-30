import { UnauthorizedException } from '@auth';
import { container, containerTokens } from '@container';
import { ProblemDetailsMapper } from '@infra';
import { IAuthPlugin } from '@shared';
import { NextFunction, Request, Response } from 'express';

/**
 * This decorator modifies the function and checks that the user is authenticated
 * before ir tuns the original function
 * @param permission The function to assert on the users token
 */
export const routePerm = (permission: string): MethodDecorator => {
  return (target: any, prop: any, descriptor: any) => {
    const original = descriptor.value;

    descriptor.value = async function (
      req: Request,
      res: Response,
      next: NextFunction
    ) {
      // exempt the auth route from this ch
      if (req.url === '/auth') return next();

      // get the token from the cookies
      const token = req.cookies?.token;
      // get the problem details sender
      const problemDetails = container.get<ProblemDetailsMapper>(
        containerTokens.problemDetailsMapper
      );
      // if the token is invalid, send unauth
      if (!token) return problemDetails.send(res, new UnauthorizedException());
      // get the auth plugin and check if the token has the correct permission
      const authPlugin = container.get<IAuthPlugin>(containerTokens.authPlugin);
      const hasPermission = await authPlugin.assertPermission(
        token,
        permission
      );
      //   if the assertion fails, send the error
      if (!hasPermission.success)
        return problemDetails.send(res, hasPermission.error);

      return original.call(this, req, res);
    };
  };
};
