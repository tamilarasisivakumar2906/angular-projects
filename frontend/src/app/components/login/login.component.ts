import { Component } from '@angular/core';
import { AuthService } from '../../services/auth.service';
import { Router, RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-login',
  imports: [FormsModule, CommonModule, RouterModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {
  LoginData = {email: '', password : ''};
  errormessage: string = '';

  constructor(private authservice:AuthService, private router:Router){}

  loading: boolean = false;

  onLogin() {
    this.errormessage = '';
  
    const { email, password } = this.LoginData;
    this.authservice.logIn(email, password).subscribe({
      next: (response) => {
        const token = response.token;
        localStorage.setItem('token', token);
        this.router.navigate(['/protected/allpost']);
      },
      error: (error) => {
        this.loading = false;
        console.error('Login error:', error);
  
        if (error.status === 401) {
          this.errormessage = 'Invalid email or password';
        } else {
          this.errormessage = error.error?.message || 'Login failed. Please try again later.';
        }
      }     
    });
  }
}  
