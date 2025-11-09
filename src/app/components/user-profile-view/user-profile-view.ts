import { Component, inject, OnInit, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { UserInfo } from '../../interfaces/user-details-interface';
import { UserService } from '../../services/user-service';
import { AuthService } from '../../services/auth.service';
import { CommonModule } from '@angular/common';
import { UserProfileEditView } from './user-profile-edit-view/user-profile-edit-view';

@Component({
  selector: 'app-user-profile-view',
  standalone: true,
  imports: [
    RouterLink,
    CommonModule,
    UserProfileEditView,
  ],
  templateUrl: 'user-profile-view.html',
})
export class UserProfileView implements OnInit {
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);
  private readonly userService = inject(UserService);

  userInfo = signal<UserInfo | null>(null);
  imageUrl = signal<string | null>(null);
  isLoading = signal(true);
  isEditing = signal(false);

  ngOnInit(): void {
    this.loadUserData();
  }

  loadUserData(): void {
    this.isLoading.set(true);
    this.userService.getUser().subscribe({
      next: (user) => {
        this.userInfo.set(user);
        if (user.userImageUrl) {
          this.userService.getUserImage(user.userImageUrl).subscribe({
            next: (blob) => {
              // Clean up old blob URL if one exists
              if (this.imageUrl()) {
                URL.revokeObjectURL(this.imageUrl()!);
              }
              this.imageUrl.set(URL.createObjectURL(blob));
              this.isLoading.set(false);
            },
            error: (err: any) => {
              console.error('Failed to retrieve user image', err);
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
        console.error(err);
        this.isLoading.set(false);
      },
    });
  }

  logout(): void {
    this.authService.logout();
    this.authService.isLoggedIn = false;
    this.router.navigate(['/login']);
  }

  onStartEditing(): void {
    this.isEditing.set(true);
  }
}
