import { Exception, Result, ValidationException } from '@shared';
import { expect } from 'chai';

describe('result', () => {
  let okResult: Result<string>;
  let failResult: Result<string>;

  it('make an ok result', () => {
    const created = Result.ok('testing');

    expect(created.success).to.be.true;
    expect(created.error).to.be.null;
    okResult = created;
  });

  it('get the value of the result', () => {
    const value = okResult.toValue();

    expect(value).to.equal('testing');
  });

  it('make a failed result', () => {
    const created = Result.fail(new Exception('Test', 'such test', 'much-wow'));

    expect(created.success).to.be.false;
    expect(created.error).to.be.instanceOf(Exception);
    failResult = created;
  });

  it('fail to get the value of the result', () => {
    expect(failResult.toValue).to.throw;
  });

  it('get the string of the success result', () => {
    const string = okResult.toString();

    expect(JSON.stringify('testing')).to.equal(string);
  });

  it('get the string of the error result', () => {
    expect(failResult.toString()).to.equal(failResult.error.toString());
  });

  it('combine successful results', () => {
    const result = Result.ok('testing');
    const combined = Result.combine(okResult, result);

    expect(combined.success).to.be.true;
    expect(combined.toValue().length).to.equal(2);
  });

  it('combine a failed result with the fail at the end', () => {
    const combined = Result.combine(okResult, failResult);

    expect(combined.success).to.be.false;
    expect(combined.error).to.equal(failResult.error);
  });

  it('combine a failed result with the fail at the start', () => {
    const combined = Result.combine(failResult, okResult);

    expect(combined.success).to.be.false;
    expect(combined.error).to.equal(failResult.error);
  });

  it('determine a fail a result', () => {
    const result = Result.determine(() => 1 + 1 === 3, 'meth');

    expect(result.success).to.be.false;
    expect(result.error).to.be.instanceOf(ValidationException);
  });

  it('determine a pass result', () => {
    const result = Result.determine(() => 1 + 1 === 2, 'math');

    expect(result.success).to.be.true;
  });

  it('have a fail try async callback', async () => {
    const result = await Result.tryAsync(async () => Promise.reject());

    expect(result.success).to.be.false;
  });

  it('pass a try async callback', async () => {
    const result = await Result.tryAsync(async () => Promise.resolve());

    expect(result.success).to.be.true;
  });

  it('have a fail try callback', () => {
    const result = Result.try(() => {
      throw new Error('test');
    });

    expect(result.success).to.be.false;
  });

  it('pass a try callback', () => {
    const result = Result.try(() => 'hello');

    expect(result.success).to.be.true;
  });
});
