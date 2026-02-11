  import { Component } from '@angular/core';
  import { FormsModule } from '@angular/forms';
  import { Router, RouterOutlet } from '@angular/router';
  import { AuthService } from '../../services/auth';


  @Component({
    selector: 'app-login',
    standalone: true,
    imports: [FormsModule, RouterOutlet],
    templateUrl: './login.html',
    styleUrls: ['./login.css'],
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
          console.log('Login successful:', user);
          localStorage.setItem('user', JSON.stringify(user));
          this.error = '';
          this.router.navigate(['/layout']).then(success => {
            if (!success) {
              console.error('Navigation failed');
            }
          });
        },
        error: (err) => {
          console.error('Login error:', err);
          this.error = 'Invalid Email or Password';
        }
      });
    }
  }
