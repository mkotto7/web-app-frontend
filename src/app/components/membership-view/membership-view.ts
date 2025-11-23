import {Component} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {UserService} from '../../services/user-service';
import {UserInfo} from '../../interfaces/user-details-interface';

@Component({
  selector: 'app-membership-view',
  imports: [],
  templateUrl: './membership-view.html',
})
export class MembershipView {
  user!: UserInfo | null;

  constructor(private readonly http: HttpClient, private readonly userService: UserService) {
  }


  subscribe(tierName: string) {


    const payload = {
      tier: tierName,
    };

    this.http.put('/api/users/me/membership', payload).subscribe({
      next: () => alert('Subscribed!'),
      error: () => alert('Something went wrong'),
    });
  }
}




