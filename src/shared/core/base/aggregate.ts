import { Entity } from '.';

/**
 * An aggregate is a group of entities.
 *
 * Technically, these are supposed to have events but
 * I couldnt be bothered to implement them. If you wanna
 * glhf
 */
export class AggregateRoot<T> extends Entity<T> {}
