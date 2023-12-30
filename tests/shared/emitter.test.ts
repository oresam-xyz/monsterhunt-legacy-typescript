import { applicationEmitter } from '@shared';
import { expect } from 'chai';

describe('emitter', () => {
  it('receive an emitted event', () => {
    applicationEmitter.on('test', (name: string, payload: string) => {
      expect(name).to.equal('test');
      expect(payload).to.equal('testing');
    });

    applicationEmitter.emit('test', 'testing');
    applicationEmitter.removeListeners('test');
  });

  it('remove a listener', () => {
    const name = 'someEmitterTest';
    applicationEmitter.on(name, () => {});

    const listenersBefore = applicationEmitter.listeners;
    expect(listenersBefore.has(name)).to.be.true;

    applicationEmitter.removeListeners(name);
    const listenersAfter = applicationEmitter.listeners;
    expect(listenersAfter.has(name)).to.be.false;
  });

  it('handle multiple events', () => {
    applicationEmitter.on('test1', (name: string, payload: any) => {
      expect(name).to.equal('test1');
      expect(payload).to.equal('first test');
    });

    applicationEmitter.on('test2', (name: string, payload: any) => {
      expect(name).to.equal('test2');
      expect(payload).to.equal('second test');
    });

    applicationEmitter.emit('test1', 'first test');
    applicationEmitter.emit('test2', 'second test');
    applicationEmitter.removeListeners('test1');
    applicationEmitter.removeListeners('test2');
  });

  it('handle multiple of same event', () => {
    // this registers two handlers which perform checks on the same number

    applicationEmitter.on('sameEvent', (name: string, payload: any) => {
      expect(name).to.equal('sameEvent');
      expect(payload).to.be.greaterThan(200);
    });

    applicationEmitter.on('sameEvent', (name: string, payload: any) => {
      expect(name).to.equal('sameEvent');
      expect(payload).to.be.lessThan(600);
    });

    applicationEmitter.emit('sameEvent', 500);
    applicationEmitter.removeListeners('sameEvent');
  });

  it('respond to any event', () => {
    applicationEmitter.onAny((_, payload: string) => {
      expect(payload).to.equal('someImportantData');
    });

    applicationEmitter.emit('anotherTest', 'someImportantData');
    applicationEmitter.removeListeners('*');
  });
});
