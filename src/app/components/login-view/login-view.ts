import { Component, inject } from '@angular/core';
import { AuthService } from '../../services/auth.service'
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-login-view',
  standalone: true,
  imports: [
    FormsModule,
    CommonModule
  ],
  templateUrl: './login-view.html',
  styleUrl: './login-view.css'
})
export class LoginView {
  credentials = {
    username: '',
    password: ''
  };
  private authService = inject(AuthService);

  login(): void {
    this.authService.login(this.credentials).subscribe({
      next: (token) => {
        this.authService.setToken(token);
        console.log('Login successful! Token:', token);
        console.log(sessionStorage.getItem('token'));
      },
      error: (err) => {
        console.error('Login failed:', err);
      }
    });
  }
}
