import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { io, Socket } from 'socket.io-client';

@Injectable({
  providedIn: 'root'
})
export class SocketService {
  private socket?: Socket;
  private readonly serverUrl = 'http://localhost:3000';

  connect(): void {
    if (!this.socket) {
      this.socket = io(this.serverUrl);
    }
  }

  sendMessage(message: string): void {
    this.socket?.emit('message', message);
  }

  onMessage(): Observable<string> {
    return new Observable<string>((observer) => {
      const messageHandler = (message: string) => {
        observer.next(message);
      };

      this.socket?.on('message', messageHandler);

      return () => {
        this.socket?.off('message', messageHandler);
      };
    });
  }

  disconnect(): void {
    this.socket?.disconnect();
    this.socket = undefined;
  }
}