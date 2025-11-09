import { Component, inject, OnInit, signal } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
  AbstractControl,
  ValidationErrors,
} from '@angular/forms';
import { CommonModule, NgClass } from '@angular/common';
import { UserService } from '../../../services/user-service';
import { Router, RouterLink } from '@angular/router';
import { UserInfo } from '../../../interfaces/user-details-interface';
import { AuthService } from '../../../services/auth.service';

export function passwordMatchValidator(
  control: AbstractControl
): ValidationErrors | null {
  const password = control.get('password');
  const confirmPassword = control.get('confirmPassword');

  if (!password || !confirmPassword) {
    return null;
  }
  if (password.value === '' && confirmPassword.value === '') {
    return null;
  }
  return password.value === confirmPassword.value
    ? null
    : { passwordMismatch: true };
}

@Component({
  selector: 'app-user-profile-edit-view',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, NgClass, RouterLink],
  templateUrl: './user-profile-edit-view.html',
})
export class UserProfileEditView implements OnInit {
  editForm!: FormGroup;
  submitted: boolean = false;
  updateSuccessful: boolean = false;
  updateFailed: boolean = false;
  isLoading: boolean = true;

  selectedFile: File | null = null;
  previewUrl: string | null = null;
  existingImageUrl: string | null = null;

  showPasswordFields = signal(false);

  private readonly router: Router = inject(Router);
  private readonly userService: UserService = inject(UserService);
  private readonly authService: AuthService = inject(AuthService);

  constructor(private readonly formBuilder: FormBuilder) {}

  ngOnInit() {
    this.editForm = this.formBuilder.group(
      {
        username: ['', Validators.required],
        email: ['', [Validators.required, Validators.email]],
        password: [''],
        confirmPassword: [''],
      },
      {
        validators: passwordMatchValidator,
      }
    );

    this.loadUserData();
  }

  loadUserData() {
    this.isLoading = true;
    this.userService.getUser().subscribe({
      next: (user: UserInfo) => {
        this.editForm.patchValue({
          username: user.username,
          email: user.email,
        });

        console.log('imageurl before if: ', user.userImageUrl);
        if (user.userImageUrl) {
          this.userService.getUserImage(user.userImageUrl).subscribe({
            next: (blob) => {
              this.existingImageUrl = URL.createObjectURL(blob);
              console.log('imageurl after if: ', this.existingImageUrl);
              this.isLoading = false;
            },
            error: (err) => {
              console.log('Failed to retrieve user image', err);
              this.existingImageUrl = null;
              this.isLoading = false;
            },
          });
        } else {
          this.existingImageUrl = null;
          this.isLoading = false;
        }
      },
      error: (err: any) => {
        console.error('Error loading user', err);
        this.isLoading = false;
      },
    });
  }

  get f() {
    return this.editForm.controls;
  }

  onSubmit() {
    this.submitted = true;
    this.updateFailed = false;
    this.updateSuccessful = false;

    if (this.editForm.invalid) {
      return;
    }

    const formData = new FormData();
    formData.set('username', this.editForm.get('username')?.value);
    formData.set('email', this.editForm.get('email')?.value);

    const password = this.editForm.get('password')?.value;
    if (password) {
      formData.set('password', password);
    }

    if (this.selectedFile) {
      const extension = this.selectedFile.name.split('.').pop();
      const filename = `avatar.${extension}`;
      formData.set('file', this.selectedFile, filename);
    }

    this.userService.updateUser(formData).subscribe({
      next: () => {
        this.updateSuccessful = true;
        this.submitted = false;

        setTimeout(() => {
          this.authService.logout();
          this.authService.isLoggedIn = false;
          this.router.navigate(['/login']);
          this.updateSuccessful = false;
        }, 2000);

        if (this.previewUrl) {
          this.existingImageUrl = this.previewUrl;
        }
        this.selectedFile = null;
        this.previewUrl = null;
      },
      error: (err) => {
        console.error(err);
        this.updateFailed = true;
      },
    });
  }

  onFileSelect(event: any) {
    const file = event.target.files[0];
    if (file) {
      this.selectedFile = file;
      this.previewUrl = URL.createObjectURL(file);
    }
  }

  cancelPasswordChange() {
    this.showPasswordFields.set(false);
    this.editForm.get('password')?.reset('');
    this.editForm.get('confirmPassword')?.reset('');
  }
}
