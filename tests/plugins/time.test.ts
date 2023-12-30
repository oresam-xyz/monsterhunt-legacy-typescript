import { container, containerTokens } from '@container';
import { ITimePlugin } from '@shared';
import { expect } from 'chai';

describe('time plugin', () => {
  const timePlugin = container.get<ITimePlugin>(containerTokens.timePlugin);

  it('set the offset', () => {
    timePlugin.setOffset(60000);
    const offset = timePlugin.getOffset();

    expect(offset).to.equal(60000);
  });

  it('create a date with offset', () => {
    const date = new Date();
    const createdDate = timePlugin.createDate();
    const difference = createdDate.getTime() - date.getTime();

    expect(difference).to.be.approximately(60000, 10);
  });

  it('sleep for some time', async () => {
    const start = new Date();
    await timePlugin.sleep(50);
    const end = new Date();

    const difference = end.getTime() - start.getTime();
    expect(difference).to.be.approximately(50, 5);
  });

  it('reset the offset', () => {
    timePlugin.resetOffset();
    const offset = timePlugin.getOffset();

    expect(offset).to.equal(0);
  });

  it('create a future date without offset', () => {
    const now = new Date();
    const futureDate = timePlugin.createFutureDate(20000);
    const difference = futureDate.getTime() - now.getTime();

    expect(difference).to.be.approximately(20000, 10);
  });

  it('fail to create a future date without offset - negative', () => {
    expect(timePlugin.createFutureDate.bind(this, -1000)).to.throw;
  });
});
