import { Injectable } from '@angular/core';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private readonly USER = {
    username: 'admin',
    password: '1234'
  };

  constructor(private router: Router) {}

  login(username: string, password: string): boolean {
    if (
      username === this.USER.username &&
      password === this.USER.password
    ) {
      localStorage.setItem('auth', 'true');
      this.router.navigate(['/dashboard']);
      return true;
    }
    return false;
  }

  logout() {
    localStorage.removeItem('auth');
    this.router.navigate(['/login']);
  }

  isAuthenticated(): boolean {
    return localStorage.getItem('auth') === 'true';
  }
}
