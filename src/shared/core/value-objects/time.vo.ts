import { Guard, InvalidTimeStringException, Result } from '@shared';
import { ValueObject } from '../base';
import ms from 'ms'; // this import is unusual but the behaviour of the module is stable

export interface TimeVoProps {
  timeString: string;
  number: number;
}

const expression = new RegExp(/([0-9]+[d,h,m,s]+)/g);

export class TimeVo extends ValueObject<TimeVoProps> {
  private constructor(props: TimeVoProps) {
    super(props);
  }

  get time(): string {
    return this.props.timeString;
  }

  get number(): number {
    return this.props.number;
  }

  public toString(): string {
    return this.props.timeString;
  }

  public toValue(): number {
    return this.props?.number;
  }

  public static make(time: string): Result<TimeVo> {
    // check that the entered value is correct
    const validProp = Guard.againstInvalidType('time', time, 'string');
    if (!validProp.success) return Result.fail(validProp.error);

    // match the parts of the time string (3d2h14m24s)
    const parts = Result.try<RegExpMatchArray>(() => time?.match(expression));
    if (!parts.success) return Result.fail(new InvalidTimeStringException());
    const partValues = parts.toValue();

    // ensure that there are parts
    const validParts = Guard.againstNullOrUndefined('time', partValues);
    if (!validParts.success)
      return Result.fail(new InvalidTimeStringException());

    // sum the ms value of all the parts in the string
    const totalTimeInMs = partValues.reduce(
      (acc, curr) => (acc += ms(curr)),
      0
    );

    const value = new TimeVo({
      timeString: time,
      number: totalTimeInMs,
    });

    return Result.ok(value);
  }
}
