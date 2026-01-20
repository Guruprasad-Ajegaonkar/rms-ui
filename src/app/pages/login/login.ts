import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.html',
  styleUrls: ['./login.css']
})
export class Login {
  username = '';
  password = '';
  error = '';
  loading = false;

  constructor(private router: Router) {}

  login() {
    this.loading = true;
    this.error = '';
    
    setTimeout(() => {
      if (this.username === 'test@test.com' && this.password === 'password') {
        localStorage.setItem('token', 'jwt-fake-token');
        localStorage.setItem('user', JSON.stringify({name: 'Guruprasad'}));
        this.router.navigate(['/dashboard']);
      } else {
        this.error = 'Invalid email or password';
      }
      this.loading = false;
    }, 1000);
  }
}
