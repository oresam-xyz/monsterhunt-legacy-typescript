import { IDateFormatPlugin } from '@shared';
import { format } from 'date-fns';
import { injectable } from 'inversify';
import prettyMs from 'pretty-ms';

@injectable()
export class DateFormatPlugin implements IDateFormatPlugin {
  public formatWithTime(date: Date = new Date()): string {
    return format(date, process.env.DATETIME_FORMAT);
  }

  public formatWithoutTime(date: Date = new Date()): string {
    return format(date, process.env.DATE_FORMAT);
  }

  public prettyMilliseconds(ms: number): string {
    return prettyMs(ms);
  }
}
