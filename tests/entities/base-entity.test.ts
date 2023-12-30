import { Entity, UniqueEntityId } from '@shared';
import { expect } from 'chai';
import { Types } from 'mongoose';

interface TestEntityProps {
  value: string;
}

class TestEntity extends Entity<TestEntityProps> {
  private constructor(props: TestEntityProps) {
    super(props);
  }

  public static make(props: TestEntityProps): TestEntity {
    return new TestEntity(props);
  }
}

describe('base entity', () => {
  let entity: TestEntity;
  const props = {
    value: 'testing',
  };

  before(() => {
    entity = TestEntity.make(props);
  });

  it('be a new entity', () => {
    expect(entity.isNew).to.be.true;
    expect(entity.id).to.be.null;
  });

  it('convert the entity to a json string', () => {
    const isEqual = JSON.stringify(props) === entity.toJsonString();

    expect(isEqual).to.be.true;
  });

  it('get the value of the entity', () => {
    const value = entity.toValue();
    const isEqual = JSON.stringify(props) === JSON.stringify(value);

    expect(isEqual).to.be.true;
  });

  it('assign a new id to the entity', () => {
    const idString = new Types.ObjectId().toString();
    const id = UniqueEntityId.make(idString);
    expect(id.success).to.be.true;
    const idValue = id.toValue();
    expect(idValue.toString()).to.equal(idString);

    entity.assignId(idString);
    // check that the new id equals the mock id
    expect(entity.id.equals(idValue)).to.be.true;
  });

  it('fail to assign a new id to the entity', () => {
    const idString = UniqueEntityId.make(new Types.ObjectId().toString());
    expect(idString.success).to.be.true;

    expect(entity.assignId.call(this, idString.toValue().toString())).to.throw;
  });
});
