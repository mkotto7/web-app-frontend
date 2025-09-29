import {Component, input} from '@angular/core';
import {UserInfo} from '../../interfaces/user-details-interface';

@Component({
  selector: 'app-user-details',
  imports: [],
  templateUrl: './user-details.html',
  styleUrl: './user-details.css'
})
export class UserDetails {
  userDetails = input.required<UserInfo>();
}
