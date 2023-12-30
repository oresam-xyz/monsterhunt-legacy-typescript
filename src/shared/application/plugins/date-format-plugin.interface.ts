export interface IDateFormatPlugin {
  /**
   * Formats the time to YYYY-DD-MM HH:mm:ss
   */
  formatWithTime(date: Date): string;

  /**
   * Formats the time to YYYY-DD-MM
   */
  formatWithoutTime(date: Date): string;

  /**
   * Formats milliseconds into a human-readable format
   * @param ms The millseconds to convert
   */
  prettyMilliseconds(ms: number): string;
}
