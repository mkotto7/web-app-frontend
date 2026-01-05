import { Component, inject, OnInit, signal } from '@angular/core';
import {ActivatedRoute, Router} from '@angular/router';
import { UserInfo } from '../../../interfaces/user-details-interface';
import { UserService } from '../../../services/user-service';
import { AuthService } from '../../../services/auth.service';
import { CommonModule } from '@angular/common';
import { UserProfileEditView } from './user-profile-edit-view/user-profile-edit-view';
import {FormBuilder, ReactiveFormsModule, Validators} from '@angular/forms';
import {TrainerApplicationService} from '../../../services/trainer-application-service';

@Component({
  selector: 'app-user-profile-view',
  standalone: true,
  imports: [
    CommonModule,
    UserProfileEditView,
    ReactiveFormsModule
  ],
  templateUrl: 'user-profile-view.html',
})
export class UserProfileView implements OnInit {
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute); // Inject route
  private readonly userService = inject(UserService);

  private readonly fb = inject(FormBuilder);
  private readonly trainerAppService = inject(TrainerApplicationService);

  userInfo = signal<UserInfo | null>(null);
  imageUrl = signal<string | null>(null);
  isLoading = signal(true);
  isEditing = signal(false);

  showApplyModal = signal(false);
  isSubmittingApp = false;
  appSuccessMessage = '';
  appErrorMessage = '';

  applyForm = this.fb.group({
    specialty: ['', [Validators.required, Validators.minLength(3)]]
  });

  ngOnInit(): void {
    this.loadUserData();

    this.route.queryParams.subscribe(params => {
      if (params['apply'] === 'true') {
        this.openApplyModal();
      }
    });
  }

  loadUserData(): void {
    this.isLoading.set(true);
    this.userService.getUser().subscribe({
      next: (user) => {
        this.userInfo.set(user);
        if (user.userImageUrl) {
          this.userService.getUserImage(user.userImageUrl).subscribe({
            next: (blob) => {
              if (this.imageUrl()) {
                URL.revokeObjectURL(this.imageUrl()!);
              }
              this.imageUrl.set(URL.createObjectURL(blob));
              this.isLoading.set(false);
            },
            error: (err: any) => {
              this.imageUrl.set(null);
              this.isLoading.set(false);
            },
          });
        } else {
          this.imageUrl.set(null);
          this.isLoading.set(false);
        }
      },
      error: (err: any) => {
        this.isLoading.set(false);
      },
    });
  }

  logout(): void {
    this.authService.logout();
    this.authService.isLoggedIn = false;
    this.router.navigate(['/']);
  }

  onStartEditing(): void {
    this.isEditing.set(true);
  }


  openApplyModal() {
    this.showApplyModal.set(true);
    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: { apply: null },
      queryParamsHandling: 'merge'
    });
  }

  closeApplyModal() {
    this.showApplyModal.set(false);
    this.appErrorMessage = '';
    this.appSuccessMessage = '';
    this.applyForm.reset();
  }

  onSubmitApplication() {
    if (this.applyForm.invalid) return;

    this.isSubmittingApp = true;
    this.appErrorMessage = '';

    this.trainerAppService.applyForTrainer(this.applyForm.value.specialty!)
      .subscribe({
        next: () => {
          this.appSuccessMessage = 'Application submitted successfully!';
          this.isSubmittingApp = false;
          this.applyForm.disable();
          setTimeout(() => this.closeApplyModal(), 2000);
        },
        error: (err: { status: number; }) => {
          this.isSubmittingApp = false;
          if (err.status === 400) {
            this.appErrorMessage = 'You have already applied or are already a trainer.';
          } else {
            this.appErrorMessage = 'Something went wrong. Please try again.';
          }
        }
      });
  }
}
