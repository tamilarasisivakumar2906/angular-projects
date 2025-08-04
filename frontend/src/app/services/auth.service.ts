import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { environment } from '../../environments/environment';
import { tap } from 'rxjs/operators';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private userSubject = new BehaviorSubject<string | null>(this.getUsername());
  username$ = this.userSubject.asObservable();

  constructor(private http: HttpClient, private router: Router) {}

  signUp(email: string, username: string, password: string, confirmPassword: string, telephone: string): Observable<any> {
    const body = { email, username, password, confirmPassword, telephone };
    return this.http.post(`${environment.apiUrl}/public/signup`, body);
  }

  logIn(email: string, password: string): Observable<any> {
    const body = { email, password };
    return this.http.post<{ token: string; user: { username: string } }>(`${environment.apiUrl}/public/login`, body)
      .pipe(
        tap((res) => {
          console.log('Login response:', res); 
          if (res.token && res.user.username) {
            localStorage.setItem('token', res.token);
            localStorage.setItem('username', res.user.username);
            this.userSubject.next(res.user.username);
          } else {
            console.error('Login response missing token or username');
          }
        })
      );
  }

  logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('username');
    this.userSubject.next(null);
    this.router.navigate(['/public/allpost']);
  }

  isloggedIn(): boolean {
    return typeof window !== 'undefined' && !!localStorage.getItem('token');
  }

  getToken(): string | null {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('token');
    }
    return null;
  }

  getUsername(): string | null {
    if (typeof window !== 'undefined' && window.localStorage) {
      const user = localStorage.getItem('username');
      console.log('getUsername:', user);
      return user;
    }
    return null; 
  }
}
