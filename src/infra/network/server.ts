import { INetwork } from './common';
import { InversifyExpressServer } from 'inversify-express-utils';
import express, { Application } from 'express';
import { container, containerTokens } from '@container';

// MIDDLEWARE
import helmet from 'helmet';
import cors from 'cors';
import { WebsocketService } from './socket';
import cookieParser from 'cookie-parser';
import { inject, injectable } from 'inversify';
import {
  ICheckAuthMiddleware,
  ILoggerMiddleware,
  IRateLimitMiddleware,
} from '.';
import { ILoggerPlugin, ITracerPlugin, IAuthPlatformPlugin } from '@shared';

import './controllers';

/**
 * This service is responsible for handling the http server
 * and the websocket
 */
@injectable()
export class ServerNetwork implements INetwork {
  // the port the server is running on
  private _port: number;
  // the server instance
  private _server: InversifyExpressServer;
  // the express application instance
  public _app: Application;
  // the websocket instance
  private _socket: WebsocketService;
  private serverUri: string;

  public constructor(
    @inject(containerTokens.loggerMiddleware)
    private readonly _loggerMiddleware: ILoggerMiddleware,
    @inject(containerTokens.checkAuthMiddleware)
    private readonly _checkAuthMiddleware: ICheckAuthMiddleware,
    @inject(containerTokens.rateLimitMiddleware)
    private readonly _rateLimitMiddleware: IRateLimitMiddleware,

    @inject(containerTokens.loggerPlugin)
    private readonly _logger: ILoggerPlugin,
    @inject(containerTokens.tracerPlugin)
    private readonly _tracer: ITracerPlugin,
    @inject(containerTokens.authPlatformPlugin)
    private readonly _authPlatform: IAuthPlatformPlugin
  ) {
    this._port = +process.env?.SERVER_PORT;
    this.serverUri = process.env.SERVER_URI;
  }

  public async start() {
    this._server = new InversifyExpressServer(container);
    this.configureServer();
    this._authPlatform.setupAuthenticators();

    // buildikng the server returns an instance of the express application
    this._app = this._server.build();
    // listen for requests on the port and start the websocket
    await new Promise((resolve: Function) => {
      this._app.listen(this._port, async () => {
        this._logger.info(`API ready to serve at ${this.serverUri}`);
        this._socket = new WebsocketService();
        await this._socket.start();
        resolve();
      });
    });
  }

  /**
   * Configure all of the middleware that the server uses
   */
  private configureServer() {
    this._server.setConfig(app => {
      // THIS ORDER IS IMPORTANT
      app.use(helmet()); // secures api with some headers
      app.use(
        // allows requests from the 'origin'
        cors({
          origin: '*',
        })
      );
      app.use(express.json()); // turns the api into a json only api
      app.use(cookieParser()); // retrieves cookie data and makes it useable
      app.use(this._tracer.configureMiddleware()); // creates a trace id for this request
      app.use(this._loggerMiddleware.use()); // logs each request and assigns it a trace id
      app.use(this._rateLimitMiddleware.use()); // checks if the user is sending too many requests
      app.use(this._checkAuthMiddleware.use()); // checks if the user is authenticated

      // this is used for the websocket. it should NOT return a response, otherwise the socket will error
      app.use('/socket', () => {});
    });
  }
}
