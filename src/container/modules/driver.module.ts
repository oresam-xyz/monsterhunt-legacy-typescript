import { IMongoDriver, MongoDriver, IRedisDriver, RedisDriver } from '@infra';
import { ContainerModule, interfaces } from 'inversify';
import { driverTokens } from '../tokens';

export const driverModule = new ContainerModule((bind: interfaces.Bind) => {
  bind<IMongoDriver>(driverTokens.mongoDriver).to(MongoDriver);

  bind<IRedisDriver>(driverTokens.redisDriver).to(RedisDriver);
});
