import {Component, inject, OnInit} from '@angular/core';
import { AuthService } from '../../../services/auth.service'
import {FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators} from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router} from '@angular/router';
import {HttpErrorResponse} from '@angular/common/http';

@Component({
  selector: 'app-login',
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
  errorMessage: string | null = null;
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
        this.loginSuccessful = true;

        setTimeout(() => {
          void this.router.navigate(['/'])
        }, 1200)
      },
      error: (err: HttpErrorResponse) => {
        this.loginFailed = true;
        if (err.error?.message) {
          this.errorMessage = err.error.message;
        } else {
          this.errorMessage = "Login failed, please try again.";
        }
      }
    });
  }

  onReset() {
    this.submitted = false;
    this.loginFailed = false;
    this.loginSuccessful = false;
  }
}
