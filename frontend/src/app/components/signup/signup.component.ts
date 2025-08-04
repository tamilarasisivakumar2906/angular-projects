import { Component } from '@angular/core';
import { AuthService } from '../../services/auth.service';
import { Router, RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-signup',
  imports: [FormsModule, CommonModule, RouterModule],
  templateUrl: './signup.component.html',
  styleUrls: ['./signup.component.css']
})
export class SignupComponent {
  SignupData = { email: '', username: '',password: '',confirmPassword: '', telephone: '' };
  errormessage: string = '';
  successmessage: string = '';

  constructor(private authservice: AuthService , private router:Router) {}
  loading: boolean = false;
  onSignup() {
    this.errormessage = '';
    this.successmessage = '';
  
    const { email, username, password, confirmPassword , telephone} = this.SignupData;

    this.authservice.signUp(email, username, password, confirmPassword , telephone).subscribe({
      
      next: () => {
        
        this.successmessage = 'Signed up Successfully. Please login';
        this.SignupData = { email: '', username:'', password: '', confirmPassword: '', telephone: '' };
        
      },
      error: (err) => {
        this.loading = false;
        this.errormessage = err.error?.message || err.message || 'Signup failed';
      }
    });
  }
  
}
