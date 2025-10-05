import {Component, inject, input} from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import {GymlocationInfo} from '../../interfaces/gymlocation';
import {GymService} from '../../services/gym';

@Component({
  selector: 'app-gym-details',
  standalone: true,
  templateUrl: './gym-details.html',
  styleUrl: './gym-details.css'
})
export class GymDetails {
  private route = inject(ActivatedRoute);
  private gymService = inject(GymService);
  gymLocation?: GymlocationInfo;

  gymLocationId!: number;
  async ngOnInit() {
    const  id = Number(this.route.snapshot.paramMap.get('id'));
    this.gymLocation = await this.gymService.getGymLocation(id);
  }
}
