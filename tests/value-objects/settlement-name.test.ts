import { SettlementNameVo } from '@settlement';
import { expect } from 'chai';

describe('settlement name vo', () => {
  it('make a settlment name', () => {
    const created = SettlementNameVo.make('House of The Simps');

    expect(created.success).to.be.true;
    expect(created.toValue()).to.be.instanceOf(SettlementNameVo);
  });

  it('fail to make a settlment name - null', () => {
    const created = SettlementNameVo.make(null);

    expect(created.success).to.be.false;
  });

  it('fail to make a settlment name - invalid range (high)', () => {
    const created = SettlementNameVo.make(
      'Tenebris returned. Upon witnessing Zierohavar’s creations since her disappearance, she grew angry, for these had been plans they had devised together, for millennia, and she had merely been cut out of them. She refused any explanation offered by Zierohavar, and, bearing no loyalty to their three mistakes of children, she made a statement: “If Zierohavar is the Creator of Life, so shall I be its demise…”.'
    );

    expect(created.success).to.be.false;
  });

  it('fail to make a settlment name - invalid range (low)', () => {
    const created = SettlementNameVo.make('T');

    expect(created.success).to.be.false;
  });
});
