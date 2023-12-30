export interface ITimePlugin {
  getOffset(): number;
  setOffset(offset: number): number;
  createDate(date?: Date): Date;
  sleep(ms: number): Promise<unknown>;
  resetOffset(): void;
  createFutureDate(ms: number): Date;
}
