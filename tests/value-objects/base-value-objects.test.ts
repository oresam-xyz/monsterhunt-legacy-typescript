import { UsernameVo } from '@account';
import { expect } from 'chai';

describe('base value object', () => {
  const hurricane = UsernameVo.make('HurricaneDancer').toValue();

  it('turn the vo into a string', () => {
    const stringOf = hurricane.toString();

    expect(stringOf).to.equal('HurricaneDancer');
  });

  it('fail to test for equality', () => {
    const swash = UsernameVo.make('Swash').toValue();
    const isEqual = hurricane.equals(swash);

    expect(isEqual).to.be.false;
  });

  it('successfully test for equality', () => {
    const isEqual = hurricane.equals(hurricane);

    expect(isEqual).to.be.true;
  });

  it('convert the props of a vo to json', () => {
    const props = {
      value: 'HurricaneDancer',
    };
    const isEqual = JSON.stringify(props) === hurricane.toJsonString();

    expect(isEqual).to.be.true;
  });
});
