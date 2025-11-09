import {Component, inject, OnInit} from '@angular/core';
import { AuthService } from '../../services/auth.service'
import {FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators} from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router} from '@angular/router';

@Component({
  selector: 'app-login-view',
  standalone: true,
  imports: [
    FormsModule,
    CommonModule,
    ReactiveFormsModule
  ],
  templateUrl: './login-view.html',
})
export class LoginView implements OnInit {

  loginForm!: FormGroup;
  submitted: boolean = false;
  loginSuccessful: boolean = false;
  loginFailed: boolean = false;
  private readonly router: Router = inject(Router);
  private readonly authService = inject(AuthService);

  constructor(private readonly formBuilder: FormBuilder) {}

  ngOnInit() {
    this.loginForm = this.formBuilder.group({
      username: ['', Validators.required],
      password: ['', Validators.required],
    });
  }

  get f() {
    return this.loginForm.controls;
  }

  onSubmit() {
    this.submitted = true;

    if (this.loginForm.invalid) {
      return;
    }

    this.authService.login(this.loginForm.value).subscribe({
      next: (token) => {
        this.authService.setToken(token);
        console.log('Login successful! Token:', token);
        console.log(sessionStorage.getItem('token'));
        this.loginSuccessful = true;

        setTimeout(() => {
          void this.router.navigate(['/'])
        }, 1200)
      },
      error: (err) => {
        console.error('Login failed:', err);
        this.loginFailed = true;
      }
    });
  }

  onReset() {
    this.submitted = false;
    this.loginFailed = false;
    this.loginSuccessful = false;
  }
}
