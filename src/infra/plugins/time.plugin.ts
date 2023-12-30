import { ITimePlugin } from '@shared';
import { injectable } from 'inversify';

/**
 * Rapidly age the system if necessary during testing
 */
@injectable()
export class TimePlugin implements ITimePlugin {
  private _offset: number = 0;

  public getOffset(): number {
    return this._offset;
  }

  /**
   * Set the amount of time the system must be aged by. Can be either negative or positive.
   * @param offset
   * @returns
   */
  public setOffset(offset: number): number {
    return (this._offset = offset);
  }

  /**
   * Create a date. If there is a offset, that will be added or subtracted.
   * @param date The date to create + the offset
   * @returns
   */
  public createDate(date: Date = new Date()): Date {
    return new Date(date.getTime() + this._offset);
  }

  /**
   * Wait some time to continue the code block
   * @param ms The milliseconds to wait
   * @returns Promise
   */
  public async sleep(ms: number) {
    return new Promise(res => setTimeout(res, ms));
  }

  /**
   * Set the offset back to 0
   */
  public resetOffset(): void {
    this._offset = 0;
  }

  /**
   * Create a date in the future which is not
   * based on the offset
   * @param ms The ms in the future
   */
  public createFutureDate(ms: number): Date {
    if (ms < 1) throw new Error('You cannot cerate a date in the past');

    return new Date(Date.now() + ms);
  }
}
