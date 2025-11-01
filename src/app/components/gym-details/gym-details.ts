import {Component, inject, input, OnInit} from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import {GymlocationInfo} from '../../interfaces/gymlocation';
import {GymService} from '../../services/gym';

@Component({
  selector: 'app-gym-details',
  standalone: true,
  templateUrl: './gym-details.html',
})
export class GymDetails implements OnInit {
  private route = inject(ActivatedRoute);
  private gymService = inject(GymService);

  gymLocation?: GymlocationInfo;
  gymImageUrl?: string;

  ngOnInit() {
    const navState = history.state;
    if (navState?.gymLocation) {
      this.gymLocation = navState.gymLocation;
      this.gymImageUrl = navState.gymImageUrl;
    } else {
      const id = Number(this.route.snapshot.paramMap.get('id'));
      this.gymService.getGymLocation(id).subscribe({
        next: (gym) => {
          this.gymLocation = gym;
          if (gym.gymImageUrl) {
            this.gymService.getGymImage(gym.gymImageUrl).subscribe({
              next: (blob) => (this.gymImageUrl = URL.createObjectURL(blob)),
              error: (err) => console.error('Failed to load image', err),
            });
          }
        },
        error: (err) => console.error('Failed to load gym:', err),
      });
    }
  }

  joinGym(): void {
    if (!this.gymLocation) return;
    this.gymService.joinGym(this.gymLocation.id).subscribe({
      next: () => alert("success"), error: err => console.error("fail")
    })
  }
}


