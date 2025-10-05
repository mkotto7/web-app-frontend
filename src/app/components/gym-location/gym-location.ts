import {Component, input} from '@angular/core';
import {GymlocationInfo} from '../../interfaces/gymlocation';
import {RouterLink} from '@angular/router';
import {NgOptimizedImage} from '@angular/common';
@Component({
  selector: 'app-gym-location',
  imports: [
    RouterLink,
    NgOptimizedImage
  ],
  templateUrl: './gym-location.html',
  styleUrl: './gym-location.css'
})
export class GymLocation {
  gymLocation = input.required<GymlocationInfo>();

  getGymImageUrl(id: number): string {
    return `http://localhost:8080/api/gyms/${id}/image`;
  }
}
