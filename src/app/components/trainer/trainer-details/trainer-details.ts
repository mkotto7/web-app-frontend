import {Component, inject, Input, OnChanges} from '@angular/core';
import { TrainerDetailsInfo } from '../../../interfaces/trainer-details-interface'
import { UserService } from '../../../services/user-service';
import {Router} from '@angular/router';
import {TrainerProfileReviews} from '../trainer-profile-reviews/trainer-profile-reviews';

@Component({
  selector: 'app-trainer-details',
  imports: [
  ],
  templateUrl: './trainer-details.html',
})
export class TrainerDetails implements OnChanges {
  private readonly router: Router = inject(Router);
  @Input() trainerDetails!: TrainerDetailsInfo;
  userService: UserService = inject(UserService);
  imageUrl?: string;

  ngOnChanges() {
    if (this.trainerDetails.userImageUrl) {
      this.userService.getUserImage(this.trainerDetails.userImageUrl).subscribe({
        next: (blob: Blob) => { this.imageUrl = URL.createObjectURL(blob) },
        }
      )
    }
  }

  goToBookings() {
    this.router.navigate(['/bookings', this.trainerDetails.trainerId])
  }
}
