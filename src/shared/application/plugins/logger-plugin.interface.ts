export interface ILoggerPlugin {
  execute(level: string, message: string, ...params: any[]): void;
  info(message: string, ...params: any[]): void;
  debug(message: string, ...params: any[]): void;
  error(message: string, ...params: any[]): void;
  http(message: string, ...params: any[]): void;
  warn(message: string, ...params: any[]): void;
}
