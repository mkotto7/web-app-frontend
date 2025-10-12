import {Component, inject, OnInit} from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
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
  private authService = inject(AuthService);
  private router = inject(Router);
  private userService = inject(UserService);
  public userDetails = toSignal<UserInfo>(this.userService.getUser());
  user?: UserInfo

  async ngOnInit(): Promise<void> {
    this.userService.getUser().subscribe(user => this.user = user);
  }

  logout(): void {
    this.authService.logout();
    this.authService.isLoggedIn = false;
    this.router.navigate(['/login']);
  }
}

