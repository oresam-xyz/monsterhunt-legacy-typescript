import { UnauthorizedException, RequesterNotService } from '@auth';
import { container, containerTokens } from '@container';
import { IAuthPlugin } from '@shared';
import { expect } from 'chai';

describe('auth plugin', () => {
  const authPlugin = container.get<IAuthPlugin>(containerTokens.authPlugin);
  const username = 'With Mask';
  let serviceToken: string;
  let userToken: string;

  it('fail to make a token - null', async () => {
    const token = await authPlugin.execute(null);

    expect(token.success).to.be.false;
    expect(token.error).to.be.instanceOf(UnauthorizedException);
  });

  it('fail to verify token - bad token', async () => {
    const isValid = await authPlugin.verify('123');

    expect(isValid.success).to.be.false;
    expect(isValid.error).to.be.instanceOf(UnauthorizedException);
  });

  it('fail to parse token - bad token', async () => {
    const parsed = await authPlugin.parse('123');

    expect(parsed.success).to.be.false;
    expect(parsed.error).to.be.instanceOf(UnauthorizedException);
  });

  it('fail to check token is service - bad token', async () => {
    const isService = await authPlugin.requesterIsService('123');

    expect(isService.success).to.be.false;
  });

  it('make a token for a service', async () => {
    const token = await authPlugin.execute({
      testing: '123',
      service: 'test service',
    });

    expect(token.success).to.be.true;
    const tokenValue = token.toValue();

    serviceToken = tokenValue;
  });

  it('verify the serivce token', async () => {
    const valid = await authPlugin.verify(serviceToken);

    expect(valid.success).to.be.true;
  });

  it('validate that the service token is a service', async () => {
    const isService = await authPlugin.requesterIsService(serviceToken);

    expect(isService.success).to.be.true;
    expect(isService.toValue()).to.be.true;
  });

  it('parse the data of the service token', async () => {
    const parsed = await authPlugin.parse(serviceToken);

    expect(parsed.success).to.be.true;
    const parsedValue = parsed.toValue();
    expect(parsedValue).to.not.be.null;
    expect(parsedValue.testing).to.equal('123');
  });

  it('make a user token', async () => {
    const created = await authPlugin.execute({
      username,
      roles: [2],
    });

    expect(created.success).to.be.true;
    const createdValue = created.toValue();

    userToken = createdValue;
  });

  it('verify user token', async () => {
    const isValid = await authPlugin.verify(userToken);

    expect(isValid.success).to.be.true;
    expect(isValid.toValue()).to.be.true;
  });

  it('parse a user token', async () => {
    const parsed = await authPlugin.parse(userToken);

    expect(parsed.success).to.be.true;
    const parsedValue = parsed.toValue();
    expect(parsedValue.username).to.equal(username);
    expect(parsedValue?.roles).to.not.be.null;
    expect(parsedValue.roles.includes(2)).to.be.true;
  });

  it('validate that user is not a service', async () => {
    const isService = await authPlugin.requesterIsService(userToken);

    expect(isService.success).to.be.false;
    expect(isService.error).to.be.instanceOf(RequesterNotService);
  });

  it('assert that service has permission', async () => {
    const hasPerm = await authPlugin.assertPermission(
      serviceToken,
      'test_perm'
    );

    expect(hasPerm.success).to.be.true;
  });

  it('assert that user has permission', async () => {
    const hasPermission = await authPlugin.assertPermission(
      userToken,
      'test_perm'
    );

    expect(hasPermission.success).to.be.true;
  });

  it('fail to assert that user has permission - no role', async () => {
    const hasPerm = await authPlugin.assertPermission(
      userToken,
      'account_force_delete'
    );

    expect(hasPerm.success).to.be.false;
  });

  it('fail to assert permission - bad token', async () => {
    const hasPerm = await authPlugin.assertPermission('123', 'test_perm');

    expect(hasPerm.success).to.be.false;
  });

  it('fail to assert permission - bad token', async () => {
    // create a token that is valid but does not have the roles property
    const token = await authPlugin.execute({});
    expect(token.success).to.be.true;
    const tokenValue = token.toValue();

    const hasPerm = await authPlugin.assertPermission(tokenValue, 'test_perm');

    expect(hasPerm.success).to.be.false;
  });

  it('fail to assert permission - bad token', async () => {
    const hasPerm = await authPlugin.assertPermission(null, 'test_perm');

    expect(hasPerm.success).to.be.false;
  });

  it('fail to assert permission - bad permission', async () => {
    const hasPerm = await authPlugin.assertPermission(
      userToken,
      'non_existing_perm'
    );

    expect(hasPerm.success).to.be.false;
  });

  it('expire the user token', async () => {
    const expired = await authPlugin.expire(userToken);

    expect(expired.success).to.be.true;
    const valid = await authPlugin.verify(userToken);
    expect(valid.success).to.be.false;
  });

  it('fail to expire the token - already expired', async () => {
    const expired = await authPlugin.expire(userToken);

    expect(expired.success).to.be.false;
  });
});
