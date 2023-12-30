import { Request } from 'express';

/**
 * Retrieve the auth token from a request.
 * Priotitizes the auth header
 * @param request The request to get the token from
 * @returns The request token
 */
export function getRequestToken(request: Request): string {
  return (
    request.header('Authorization') ?? request.cookies?.token ?? request.user
  );
}
