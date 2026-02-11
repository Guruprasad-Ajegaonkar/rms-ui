import { Component } from '@angular/core';
import { RouterOutlet,Router } from '@angular/router';

@Component({
  selector: 'app-payment-success',
  imports: [RouterOutlet],
  templateUrl: './payment-success.html',
  styleUrl: './payment-success.css',
})
export class PaymentSuccess {

  constructor(private router: Router) {}

  goToHome() {
    this.router.navigate(['/layout/dashboard']);
  }

}
