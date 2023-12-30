import { Guard } from '@shared';
import { expect } from 'chai';

class TestObject {
  public constructor(public readonly number: number) {}
}

describe('guard', () => {
  it('should guard against a null value', () => {
    const validProp = Guard.againstNullOrUndefined('test', null);

    expect(validProp.success).to.be.false;
  });

  it('guard against undefined value', () => {
    const validProp = Guard.againstNullOrUndefined('test', undefined);

    expect(validProp.success).to.be.false;
  });

  it('pass a null guard', () => {
    const validProp = Guard.againstNullOrUndefined('test', 'Hello World');

    expect(validProp.success).to.be.true;
  });

  it('pass null guard - optional arg', () => {
    const validProp = Guard.againstNullOrUndefined('test', null, true);

    expect(validProp.success).to.be.true;
  });

  it('pass undefined guard - optional arg', () => {
    const validProp = Guard.againstNullOrUndefined('test', undefined, true);

    expect(validProp.success).to.be.true;
  });

  it('guard against null bulk', () => {
    const validProps = Guard.againstNullOrUndefinedBulk([
      { name: 'test', arg: 'important' },
      { name: 'test2', arg: null },
    ]);

    expect(validProps.success).to.be.false;
  });

  it('guard against undefined bulk', () => {
    const validProps = Guard.againstNullOrUndefinedBulk([
      { name: 'test', arg: 200 },
      { name: 'test2', arg: undefined },
    ]);

    expect(validProps.success).to.be.false;
  });

  it('pass a bulk undefined guard check', () => {
    const validProps = Guard.againstNullOrUndefinedBulk([
      { name: 'test', arg: 'important' },
      { name: 'test2', arg: 200 },
    ]);

    expect(validProps.success).to.be.true;
  });

  it('pass a bulk undefined guard check - optional arg', () => {
    const validProps = Guard.againstNullOrUndefinedBulk([
      { name: 'test', arg: 'important' },
      { name: 'test2', arg: 200 },
      { name: 'optional', arg: undefined, optional: true },
    ]);

    expect(validProps.success).to.be.true;
  });

  it('pass a bulk null guard check - optional arg', () => {
    const validProps = Guard.againstNullOrUndefinedBulk([
      { name: 'test', arg: 'important' },
      { name: 'test2', arg: 200 },
      { name: 'optional', arg: null, optional: true },
    ]);

    expect(validProps.success).to.be.true;
  });

  it('guard against an invalid type', () => {
    const validProps = Guard.againstInvalidType('test', 200, 'string');

    expect(validProps.success).to.be.false;
  });

  it('pass a type check for a string', () => {
    const validProps = Guard.againstInvalidType('test', '200', 'string');

    expect(validProps.success).to.be.true;
  });

  it('pass a type check for a custom constructor', () => {
    const validProps = Guard.againstInvalidType(
      'test',
      new TestObject(200),
      TestObject
    );

    expect(validProps.success).to.be.true;
  });

  it('fail a type check for a custom constructor', () => {
    const validProps = Guard.againstInvalidType(
      'test',
      new TestObject(200),
      TestObject
    );

    expect(validProps.success).to.be.true;
  });

  it('pass a type check for a string - optional argument', () => {
    const validProps = Guard.againstInvalidType('test', null, 'string', true);

    expect(validProps.success).to.be.true;
  });

  it('bulk guard against an invalid type', () => {
    const validProps = Guard.againstInvalidTypeBulk([
      { name: 'test', arg: 200, target: 'number' },
      { name: 'test2', arg: null, target: 'string' },
    ]);

    expect(validProps.success).to.be.false;
  });

  it('pass a bulk guard', () => {
    const validProps = Guard.againstInvalidTypeBulk([
      { name: 'test', arg: 200, target: 'number' },
      { name: 'test2', arg: 'your mom', target: 'string' },
    ]);

    expect(validProps.success).to.be.true;
  });

  it('pass a bulk guard - optional argument', () => {
    const validProps = Guard.againstInvalidTypeBulk([
      { name: 'test', arg: 200, target: 'number' },
      { name: 'test2', arg: 'your mom', target: 'string' },
      { name: 'optional', arg: null, target: 'number', optional: true },
    ]);

    expect(validProps.success).to.be.true;
  });

  it('fail a bulk guard with custom constructor', () => {
    const validProps = Guard.againstInvalidTypeBulk([
      { name: 'test', arg: 200, target: TestObject },
      { name: 'test2', arg: 'your mom', target: 'string' },
    ]);

    expect(validProps.success).to.be.false;
  });

  it('pass a bulk guard with custom constructor', () => {
    const validProps = Guard.againstInvalidTypeBulk([
      { name: 'test', arg: new TestObject(200), target: TestObject },
      { name: 'test2', arg: 'your mom', target: 'string' },
    ]);

    expect(validProps.success).to.be.true;
  });

  it('fail a range check for a string', () => {
    const validValue = Guard.againstInvalidRange('test', 'testing', 1, 5);

    expect(validValue.success).to.be.false;
  });

  it('fail a range check for an array', () => {
    const validValue = Guard.againstInvalidRange(
      'test',
      [1, 2, 3, 4, 5, 6],
      1,
      5
    );

    expect(validValue.success).to.be.false;
  });

  it('fail a range check for a number', () => {
    const validValue = Guard.againstInvalidRange('test', 6, 1, 5);

    expect(validValue.success).to.be.false;
  });

  it('pass a range check for a string', () => {
    const validValue = Guard.againstInvalidRange('test', 'testing', 1, 15);

    expect(validValue.success).to.be.true;
  });

  it('pass a range check for a number', () => {
    const validValue = Guard.againstInvalidRange('test', 12, 1, 15);

    expect(validValue.success).to.be.true;
  });

  it('pass a range check for an array', () => {
    const validValue = Guard.againstInvalidRange('test', 'testing', 1, 15);

    expect(validValue.success).to.be.true;
  });

  it('fail a check with no range', () => {
    const validValue = Guard.againstInvalidRange('test', 201, 200);

    expect(validValue.success).to.be.false;
  });

  it('pass a check with no range', () => {
    const validValue = Guard.againstInvalidRange('test', 200, 200);

    expect(validValue.success).to.be.true;
  });

  it('fail an options test with strings', () => {
    const validOption = Guard.againstInvalidOptions<string>('test', 'yomomma', [
      'en',
      'fr',
    ]);

    expect(validOption.success).to.be.false;
  });

  it('fail an options test with numbers', () => {
    const validOption = Guard.againstInvalidOptions<number>(
      'test',
      200,
      [2, 3]
    );

    expect(validOption.success).to.be.false;
  });

  it('pass an options test with strings', () => {
    const validOption = Guard.againstInvalidOptions<string>('test', 'en', [
      'en',
      'fr',
    ]);

    expect(validOption.success).to.be.true;
  });

  it('pass an options test with numbers', () => {
    const validOption = Guard.againstInvalidOptions<number>(
      'test',
      200,
      [2, 3, 200]
    );

    expect(validOption.success).to.be.true;
  });

  it('has at least one prop', () => {
    const obj = {
      test: 'yeet',
      one: 2,
    };

    const hasAtleastOne = Guard.atleastOneProperty(obj, ['test', 'yay']);
    expect(hasAtleastOne.success).to.be.true;
  });

  it('does not have at least one prop', () => {
    const obj = {
      yourMom: 'yeet',
      one: 2,
    };

    const hasAtleastOne = Guard.atleastOneProperty(obj, ['test']);
    expect(hasAtleastOne.success).to.be.false;
  });
});
