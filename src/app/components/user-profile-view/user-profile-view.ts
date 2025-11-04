import {Component, inject, OnInit} from '@angular/core';
import { Router } from '@angular/router';
import {UserInfo} from '../../interfaces/user-details-interface';
import {UserService} from '../../services/user-service';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-user-profile-view',
  standalone: true,
  imports: [],
  templateUrl: 'user-profile-view.html',
})
export class UserProfileView implements OnInit {
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);
  private readonly userService = inject(UserService);
  userInfo?: UserInfo;
  imageUrl?: string;

  ngOnInit(): void {
    this.userService.getUser().subscribe({
      next: user => {
        this.userInfo = user;
        console.log("imageurl before if: ", user.userImageUrl);
        console.log(user.userImageUrl);
        if (user.userImageUrl) {
          this.userService.getUserImage(user.userImageUrl).subscribe({
            next: blob => {
              this.imageUrl = URL.createObjectURL(blob);
              console.log("imageurl after if: ", this.imageUrl);
            },
            error: err => console.log("Failed to retrieve user image", err)
          })
        }
      },
      error: err => console.error('Error loading user', err)
  });
}


  logout(): void {
    this.authService.logout();
    this.authService.isLoggedIn = false;
    this.router.navigate(['/login']);
  }
}
