import {Component, inject, Input, OnInit} from '@angular/core';
import { TrainerDetailsInfo } from '../../interfaces/trainer-details-interface'
import { UserService } from '../../services/user-service';

@Component({
  selector: 'app-trainer-details',
  imports: [],
  templateUrl: './trainer-details.html',
})
export class TrainerDetails implements OnInit {
  @Input() trainerDetails!: TrainerDetailsInfo;
  userService: UserService = inject(UserService);
  imageUrl?: string;

  ngOnInit() {
    if (this.trainerDetails.userImageUrl != null) {
      this.userService.getUserImage(this.trainerDetails.userImageUrl).subscribe({
        next: (blob: Blob) => { this.imageUrl = URL.createObjectURL(blob) },
        error: (err) => console.error("Failed to load user image", err)
        }
      )
    }

  }
}
