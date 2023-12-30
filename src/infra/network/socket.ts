import { container, containerTokens } from '@container';
import { IAuthPlugin, ILoggerPlugin, applicationEmitter } from '@shared';
import { IncomingMessage } from 'http';
import { WebSocketServer, WebSocket } from 'ws';
import { INetwork } from './common';

/**
 * The service which is responseible for the websocket
 */
export class WebsocketService implements INetwork {
  public _socket: WebSocketServer;
  private _socketPort: number;
  public readonly _app: null;
  private readonly _authPlugin: IAuthPlugin = container.get<IAuthPlugin>(
    containerTokens.authPlugin
  );
  private readonly _logger: ILoggerPlugin = container.get<ILoggerPlugin>(
    containerTokens.loggerPlugin
  );

  public constructor() {
    this._socketPort = +process.env.WEBSOCKET_PORT;
  }

  public async start(): Promise<void> {
    // starts the socket on the route
    this._socket = new WebSocketServer({
      port: this._socketPort,
      clientTracking: true,
    });

    await this.handleConnection();
    this.registerHandler();
  }

  private async handleConnection() {
    this._socket.on(
      'connection',
      async (socket: WebSocket, req: IncomingMessage) => {
        // checks the token that is sent with the connection request is valid
        const token = req.headers['authorization'];
        const valid = this._authPlugin.verify(token);
        // if the token is not valid, the request is terminated
        if (!valid) return socket.terminate();

        // for now, only services can connect to the websocket
        const isService = await this._authPlugin.requesterIsService(token);
        if (!isService.success) return socket.terminate();

        this._logger.info('New service connection on websocket');
      }
    );
  }

  private registerHandler() {
    /**
     * This handler function is called whenever an event is fired on the applicationEmitter.
     * If the event wants to be relayed onto the socket, this function will handle that.
     * The request is also logged.
     */
    const handler = (_: string, payload: any, relay: boolean) => {
      if (!relay) return;

      // loops each connected client and sends them the message with a JSON string of the name and payload
      this._socket.clients.forEach(client => {
        // if the client is not in a ready state, terminate the connection
        if (client.readyState !== WebSocket.OPEN) return client.terminate();
        // the client is ready, send the message
        client.send(payload);
      });
    };

    applicationEmitter.onAny(handler);
  }
}
