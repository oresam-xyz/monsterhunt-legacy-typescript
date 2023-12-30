import { IDatabaseErrorsPlugin } from '@shared';
import { injectable } from 'inversify';

interface CodeFunctions {
  [code: number]: Function;
}

const codeFunctions: CodeFunctions = {
  11000: () => 'A similar entity already exists',
};

/**
 * This plugin maps database erorr codes to normalized and human readable strings
 */
@injectable()
export class DatabaseErrorsPlugin implements IDatabaseErrorsPlugin {
  public execute(error: any): string {
    // get the handler from the object based on the error code
    const errHandler = codeFunctions[error.code];

    // this will only happen if the database returns a code that does not have a handler
    if (!errHandler)
      throw new Error(`There is no database handler for code ${error.code}`);

    return errHandler();
  }
}
