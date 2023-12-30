import { CharacterNameVo } from '@character';
import { expect } from 'chai';

describe('character name vo', () => {
  it('create a character name', () => {
    const created = CharacterNameVo.make('Goliathsboy');

    expect(created.success).to.be.true;
    const value = created.toValue();
    expect(value).to.be.instanceOf(CharacterNameVo);
    expect(value.toString()).to.equal('Goliathsboy');
  });

  it('fail to create a character name - invalid range', () => {
    const created = CharacterNameVo.make('A life of almost is a life of never');

    expect(created.success).to.be.false;
  });

  it('fail to create a character name - null', () => {
    const created = CharacterNameVo.make(null);

    expect(created.success).to.be.false;
  });
});
