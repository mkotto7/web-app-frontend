import { Component, inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule, NgClass } from '@angular/common';
import { AuthService } from '../../../services/auth.service';
import { Router } from '@angular/router';
import {HttpErrorResponse} from '@angular/common/http';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    NgClass
  ],
  templateUrl: './register.html',
})
export class Register implements OnInit {

  registerForm!: FormGroup;
  submitted: boolean = false;
  registrationSuccessful: boolean = false;
  registrationFailed : boolean = false;
  errorMessage: string | null = null;
  selectedFile: File | null = null;
  previewUrl: string | null = null;
  private readonly router: Router = inject(Router);
  private readonly authService: AuthService = inject(AuthService);

  constructor(private readonly formBuilder: FormBuilder) {}

  ngOnInit() {
    this.registerForm = this.formBuilder.group({
      username: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      password: ['', Validators.required],
    });
  }

  get f() {
    return this.registerForm.controls;
  }

  onSubmit() {
    this.submitted = true;

    if (this.registerForm.invalid) {
      return;
    }

    const formData = new FormData();
    formData.set("username", this.registerForm.get("username")?.value);
    formData.set("email", this.registerForm.get("email")?.value);
    formData.set("password", this.registerForm.get("password")?.value);
    if (this.selectedFile) {
      const extension = this.selectedFile.name.split('.').pop();
      const filename = `avatar.${extension}`;
      formData.set("file", this.selectedFile, filename);
    }

    this.authService.register(formData).subscribe({
      next: (res) => {
        this.registrationSuccessful = true;
        setTimeout(() => {
          void this.router.navigate(['/login'])
        }, 1200)
      },
      error: (err: HttpErrorResponse) => {
        this.registrationFailed = true;
        if (err.error?.message) {
          this.errorMessage = err.error.message;
        } else {
          this.errorMessage = "Registration failed, please try again."
        }
      }
    });
  }

  onReset() {
    this.submitted = false;
    this.selectedFile = null;
    this.previewUrl = null;
    this.errorMessage = null;
    this.registrationSuccessful = false;
    this.registrationFailed = false;
    this.registerForm.reset();
  }

  onFileSelect(event: any) {
    const file = event.target.files[0];
    if (file) {
      this.selectedFile = file;
      this.previewUrl = URL.createObjectURL(file);
    }
  }
}
