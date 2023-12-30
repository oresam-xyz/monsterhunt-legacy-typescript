const tagMatch = new RegExp(/(<([^>]+)>)/gi);
const alphanum = new RegExp(/[a-zA-Z0-9]+/gi);
const nonAlphanum = new RegExp(/[^a-zA-Z\d\s:]/g);

/**
 * A class which normalizes strings and removes
 * user entered values which could be harmful or unwanted
 */
export class Normalizer {
  private content: string;
  public constructor(content: string) {
    this.content = content;
  }

  public toString(): string {
    return this.content;
  }

  /**
   * Start the process of normalizing a string
   * @param content The string to normalize
   */
  public static create(content: string): Normalizer {
    return new Normalizer(content);
  }

  /**
   * Remove any HTML tags that are in the string
   */
  public removeTags(): Normalizer {
    this.content = this.content.replace(tagMatch, '');
    return this;
  }

  /**
   * Convert the string to lower case
   */
  public lower(): Normalizer {
    this.content = this.content.toLowerCase();
    return this;
  }

  /**
   * Convert the string to uppper case
   */
  public upper(): Normalizer {
    this.content = this.content.toUpperCase();
    return this;
  }

  /**
   * Remove all non alphanum characters from the string
   */
  public removeNonAlphanum(): Normalizer {
    this.content = this.content.replace(nonAlphanum, '');
    return this;
  }

  /**
   * Remove all alphanum characters from the string
   */
  public removeAlphanum(): Normalizer {
    this.content = this.content.replace(alphanum, '');
    return this;
  }

  /**
   * Remove whitespace at the start and end of the string
   */
  public trim(): Normalizer {
    this.content = this.content.trim();
    return this;
  }
}
