import {
  ChangeDetectorRef,
  Component,
  OnDestroy,
  OnInit
} from '@angular/core';

import { Subscription } from 'rxjs';
import { SocketService } from '../services/socket.service';

@Component({
  selector: 'app-chat',
  standalone: false,
  templateUrl: './chat.component.html',
  styleUrls: ['./chat.component.css']
})
export class ChatComponent implements OnInit, OnDestroy {
  messageContent = '';
  messages: string[] = [];

  private messageSubscription?: Subscription;

  constructor(
    private readonly socketService: SocketService,
    private readonly changeDetector: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.socketService.connect();

    this.messageSubscription = this.socketService
      .onMessage()
      .subscribe((message: string) => {
        this.messages.push(message);

        // Notify zoneless Angular that the view must be refreshed.
        this.changeDetector.markForCheck();
      });
  }

  sendMessage(): void {
    const message = this.messageContent.trim();

    if (!message) {
      return;
    }

    this.socketService.sendMessage(message);
    this.messageContent = '';
  }

  ngOnDestroy(): void {
    this.messageSubscription?.unsubscribe();
    this.socketService.disconnect();
  }
}