import {Component, inject, OnInit, signal, WritableSignal} from '@angular/core';
import {UserDetails} from '../user-details/user-details';
import {UserInfo} from '../../interfaces/user-details-interface';
import {UserService} from '../../services/user-service';

@Component({
  selector: 'app-user-profile-view',
  standalone: true,
  imports: [UserDetails],
  templateUrl: 'user-profile-view.html',
  styleUrl: './user-profile-view.css'
})
export class UserProfileView implements OnInit {
  private userService = inject(UserService);

  user?: UserInfo

  async ngOnInit(): Promise<void> {
    this.userService.getUser().subscribe(user => this.user = user);
  }
}

