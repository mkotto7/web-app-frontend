import {Component, inject, Input, OnInit} from '@angular/core';
import {GymlocationInfo} from '../../interfaces/gymlocation';
import {Router, RouterLink} from '@angular/router';
import {GymService} from '../../services/gym';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-gym-location',
  imports: [
    RouterLink, CommonModule
  ],
  templateUrl: './gym-location.html',
})
export class GymLocation implements OnInit {
  @Input() gymLocation!: GymlocationInfo;
  private gymService = inject(GymService);
  gymImageUrl?: string;
  private router = inject(Router);

  ngOnInit() {
    if (this.gymLocation) {
      this.gymService.getGymImage(this.gymLocation.gymImageUrl).subscribe({
        next: (blob) => {
          this.gymImageUrl = URL.createObjectURL(blob);
        },
        error: (err) => console.error('Failed to load image', err)
      });
    }
  }
  goToDetails() {
    this.router.navigate(['/gymDetails', this.gymLocation.id], {
      state: {
        gymLocation: this.gymLocation,
        gymImageUrl: this.gymImageUrl,
      },
    });
  }
}
