import { Normalizer } from '@shared';
import { expect } from 'chai';

describe('normalizer', () => {
  it('remove lower case html tags', () => {
    const tag = '<p>test</p>';

    expect(Normalizer.create(tag).removeTags().toString()).to.equal('test');
  });

  it('remove html tags with one upper case', () => {
    const tag = '<p>test</P>';

    expect(Normalizer.create(tag).removeTags().toString()).to.equal('test');
  });

  it('remove html tags with both upper case', () => {
    const tag = '<P>test</P>';

    expect(Normalizer.create(tag).removeTags().toString()).to.equal('test');
  });

  it('remove non alphanum characters', () => {
    const test = 't@$TinG123!';

    expect(Normalizer.create(test).removeNonAlphanum().toString()).to.equal(
      'tTinG123'
    );
  });

  it('remove alphanum characters', () => {
    const test = 't@$TinG123!';

    expect(Normalizer.create(test).removeAlphanum().toString()).to.equal('@$!');
  });
});
