import { IGeneratorPlugin, UniqueEntityId } from '@shared';
import { injectable } from 'inversify';
import { v4 } from 'uuid';
import usernameGenerator from 'username-generator';

@injectable()
export class GeneratorPlugin implements IGeneratorPlugin {
  public number(min: number, max: number): number {
    return Math.floor(Math.random() * (max - min) + min);
  }

  public discordId(): string {
    let id = '';

    for (let i = 0; i < 18; i++) {
      id += this.number(0, 9).toString();
    }

    return id;
  }

  public username(): string {
    return usernameGenerator.generateUsername(
      '-',
      +process.env.MAX_USERNAME_LENGTH
    );
  }

  public entityId(): UniqueEntityId {
    return UniqueEntityId.make(v4()).toValue();
  }

  public uuid(): string {
    return v4();
  }
}
