import {Component, inject, Input, OnInit} from '@angular/core';
import {GymLocationInfo} from '../../../interfaces/gym-location-interface';
import {Router} from '@angular/router';
import {GymService} from '../../../services/gym-service';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-gym-location',
  imports: [
     CommonModule
  ],
  templateUrl: './gym-location.html',
})
export class GymLocation implements OnInit {
  @Input() gymLocation!: GymLocationInfo;
  private readonly gymService = inject(GymService);
  gymImageUrl?: string;
  private readonly router = inject(Router);

  ngOnInit() {
    if (this.gymLocation.gymImageUrl) {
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
