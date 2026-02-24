// // import { Component, OnInit, OnDestroy, inject } from '@angular/core';
// // import { CommonModule } from '@angular/common';
// // import { Router } from '@angular/router';
// // import { Subscription } from 'rxjs';
// // import { RMSWebSocketService, RMSMessage } from '../services/rms-websocket.service';

// // @Component({
// //   selector: 'app-payment-success',
// //   standalone: true,
// //   imports: [CommonModule],
// //   templateUrl: './payment-success.html',
// //   styleUrls: ['./payment-success.css'],
// // })
// // export class PaymentSuccess implements OnInit, OnDestroy {

// //   private router  = inject(Router);
// //   private wsService = inject(RMSWebSocketService);

// //   bookingId = '';
// //   messages: RMSMessage[] = [];
// //   private wsSubscription?: Subscription;

// //   ngOnInit(): void {
// //     this.bookingId = sessionStorage.getItem('bookingId') || '';

// //     // ✅ Connect with hardcoded userId matching your backend
// //     this.wsService.connect('TestUser123');

// //     this.wsSubscription = this.wsService.messages$.subscribe({
// //       next: (msg: RMSMessage) => {
// //         console.log('📱 Received WS message:', msg);

// //         this.messages.unshift({
// //           ...msg,
// //           message: this.formatMessage(msg)
// //         });

// //         // Keep only last 5 messages
// //         if (this.messages.length > 5) {
// //           this.messages = this.messages.slice(0, 5);
// //         }
// //       }
// //     });
// //   }

// //   ngOnDestroy(): void {
// //     this.wsSubscription?.unsubscribe();
// //     this.wsService.disconnect();
// //   }

// //   // ✅ Handles both "Success" and "SUCCESS" from your backend
// //   isSuccess(status: string): boolean {
// //     return this.wsService.isSuccess(status);
// //   }

// //   getIcon(status: string): string {
// //     return this.isSuccess(status) ? '✅' : '❌';
// //   }

// //   formatMessage(msg: RMSMessage): string {
// //     if (this.isSuccess(msg.status)) {
// //       return `Payment of ₹${msg.amount || 0} confirmed!`;
// //     }
// //     return `Payment of ₹${msg.amount || 0} failed. Please retry.`;
// //   }

// //   goToHome(): void {
// //     sessionStorage.clear();
// //     this.router.navigate(['/layout/dashboard']);
// //   }
// // }


// import { Component, OnInit, OnDestroy, inject } from '@angular/core';
// import { CommonModule } from '@angular/common';
// import { Router } from '@angular/router';
// import { Subscription } from 'rxjs';
// import { RMSWebSocketService, RMSMessage } from '../services/rms-websocket.service';

// @Component({
//   selector: 'app-payment-success',
//   standalone: true,
//   imports: [CommonModule],
//   templateUrl: './payment-success.html',
//   styleUrls: ['./payment-success.css'],
// })
// export class paymentSuccess implements OnInit, OnDestroy {

//   private router  = inject(Router);
//   private wsService = inject(RMSWebSocketService);
  

//   bookingId = '';
//   messages: RMSMessage[] = [];
//   private wsSubscription?: Subscription;

//   ngOnInit(): void {
    
//     this.bookingId = sessionStorage.getItem('bookingId') || '';
//     this.wsService.connect('TestUser123');

//     this.wsSubscription = this.wsService.messages$.subscribe({
//       next: (msg: RMSMessage) => {
//         console.log('📱 Received WS message:', msg);
//         this.messages.unshift({
//           ...msg,
//           message: this.formatMessage(msg)
//         });

//         if (this.messages.length > 5) {
//           this.messages = this.messages.slice(0, 5);
//         }
//       }
//     });
//   }

//   ngOnDestroy(): void {
//     this.wsSubscription?.unsubscribe();
//     this.wsService.disconnect();
//   }

//   // ✅ THIS was missing - fixes your error
//   formatTime(timestamp?: string): string {
//     if (!timestamp) return new Date().toLocaleTimeString('en-IN');
//     return new Date(timestamp).toLocaleTimeString('en-IN');
//   }

//   isSuccess(status: string): boolean {
//     return status === 'SUCCESS' || status === 'Success';
//   }

//   getIcon(status: string): string {
//     return this.isSuccess(status) ? '✅' : '❌';
//   }

//   formatMessage(msg: RMSMessage): string {
//     if (this.isSuccess(msg.status)) {
//       return `Payment of ₹${msg.amount || 0} confirmed!`;
//     }
//     return `Payment of ₹${msg.amount || 0} failed. Please retry.`;
//   }

//   retryPayment(): void {
//     this.router.navigate(['/payment-mode']);
//   }

//   goToHome(): void {
//     sessionStorage.clear();
//     this.router.navigate(['/layout/dashboard']);
//   }
// }
import { Component, OnInit, OnDestroy, inject, PLATFORM_ID, ChangeDetectorRef } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { Subscription } from 'rxjs';
import { RMSWebSocketService, RMSMessage } from '../services/rms-websocket.service';

@Component({
  selector: 'app-payment-success',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './payment-success.html',
  styleUrls: ['./payment-success.css'],
})
export class PaymentSuccess implements OnInit, OnDestroy {

  private router = inject(Router);
  private wsService = inject(RMSWebSocketService);
  private cdr = inject(ChangeDetectorRef);  
  private platformId = inject(PLATFORM_ID);

  bookingId = '';
  messages: RMSMessage[] = [];
  private wsSubscription?: Subscription;

  ngOnInit(): void {
    if (!isPlatformBrowser(this.platformId)) return;

    this.bookingId = sessionStorage.getItem('bookingId') || '';
    this.wsService.connect('TestUser123');

    this.wsSubscription = this.wsService.messages$.subscribe({
      next: (msg: RMSMessage) => {
        console.log('📱 Received WS message:', msg);

        //  Create new array reference so Angular detects change
        this.messages = [{
          ...msg,
          message: this.formatMessage(msg)
        }, ...this.messages];

        if (this.messages.length > 5) {
          this.messages = this.messages.slice(0, 5);
        }

        
        this.cdr.detectChanges();
      }
    });
  }

  ngOnDestroy(): void {
    this.wsSubscription?.unsubscribe();
    this.wsService.disconnect();
  }

  formatTime(timestamp?: string): string {
    if (!timestamp) return new Date().toLocaleTimeString('en-IN');
    return new Date(timestamp).toLocaleTimeString('en-IN');
  }

  isSuccess(status: string): boolean {
    return status === 'SUCCESS' || status === 'Success';
  }

  getIcon(status: string): string {
    return this.isSuccess(status) ? '✅' : '❌';
  }

  formatMessage(msg: RMSMessage): string {
    if (this.isSuccess(msg.status)) {
      return `Payment of ₹${msg.amount || 0} confirmed!`;
    }
    return `Payment of ₹${msg.amount || 0} failed. Please retry.`;
  }

  retryPayment(): void {
    this.router.navigate(['/payment-mode']);
  }

  goToHome(): void {
    sessionStorage.clear();
    this.router.navigate(['/layout/dashboard']);
  }
}