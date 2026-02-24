import { Injectable, PLATFORM_ID, inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { Client, IMessage } from '@stomp/stompjs';
import { Subject } from 'rxjs';

export interface RMSMessage {
  bookingId: string;
  status: 'SUCCESS' | 'FAILURE' | 'Success';
  amount?: number;
  movieId?: string;
  message?: string;
  timestamp?: string;
}

@Injectable({ providedIn: 'root' })
export class RMSWebSocketService {

  private client!: Client;
  private messagesSubject = new Subject<RMSMessage>();
  public messages$ = this.messagesSubject.asObservable();
  private connected = false;

  //  Check if running in browser (not SSR server)
  private platformId = inject(PLATFORM_ID);

  connect(userId: string = 'TestUser123'): void {

    //  Only connect in browser, not during SSR
    if (!isPlatformBrowser(this.platformId)) {
      console.log('SSR mode - skipping WebSocket');
      return;
    }

    if (this.connected) return;

    //  Dynamically import SockJS only in browser
    import('sockjs-client').then(SockJS => {

      this.client = new Client({
        webSocketFactory: () =>
          new SockJS.default('http://localhost:9091/ws-booking'),

        reconnectDelay: 5000,

        onConnect: () => {
          console.log('✅ RMS WebSocket Connected');
          this.connected = true;

          this.client.subscribe(
            `/topic/booking/${userId}`,
            (message: IMessage) => {
              const msg: RMSMessage = JSON.parse(message.body);
              console.log('📨 RMS Message:', msg);
              this.messagesSubject.next(msg);
            }
          );
        },

        onDisconnect: () => {
          console.log('🔌 Disconnected');
          this.connected = false;
        },

        onStompError: (frame) => {
          console.error('❌ STOMP Error:', frame);
        }
      });

      this.client.activate();
    });
  }

  disconnect(): void {
    if (this.client) {
      this.client.deactivate();
      this.connected = false;
    }
  }


  isSuccess(status: string): boolean {
    return status === 'SUCCESS' || status === 'Success';
  }
}