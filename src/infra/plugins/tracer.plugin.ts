import { container, containerTokens } from '@container';
import { ITracerPlugin, IGeneratorPlugin } from '@shared';
import rTracer from 'cls-rtracer';
import { injectable } from 'inversify';

/**
 * This tracer plugin assigns a trace id to a request, and
 * allows you to get that trace id anywhere in the request.
 */
@injectable()
export class TracerPlugin implements ITracerPlugin {
  public execute(...params: any[]): string {
    const id = rTracer.id();
    if (typeof id === 'string') return id;
  }

  public configureMiddleware(): any {
    return rTracer.expressMiddleware({
      useHeader: true,
      headerName: process.env.REQUEST_TRACE_HEADER,
      requestIdFactory: container.get<IGeneratorPlugin>(
        containerTokens.generatorPlugin
      ).uuid,
      echoHeader: true,
    });
  }
}
