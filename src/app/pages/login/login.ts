  import { Component } from '@angular/core';
  import { FormsModule } from '@angular/forms';
  import { Router } from '@angular/router';
  import { AuthService } from '../../services/auth';

  @Component({
    selector: 'app-login',
    standalone: true,
    imports: [FormsModule],
    templateUrl: './login.html',
    styleUrls: ['./login.css']
  })
  export class Login {

    username = '';
    password = '';
    error = '';

    constructor(private auth: AuthService, private router: Router) {}

    login() {
      console.log('LOGIN CLICKED', this.username, this.password);
      this.auth.login(this.username, this.password).subscribe({
        next: (user: any) => {
          localStorage.setItem('user', JSON.stringify(user));
          this.router.navigate(['/dashboard']);
        },
        error: () => {
          this.error = 'Invalid Email or Password';
        }
      });
    }
  }
