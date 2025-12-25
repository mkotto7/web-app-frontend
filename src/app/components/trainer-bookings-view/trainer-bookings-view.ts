import {Component, inject, OnInit} from '@angular/core';
import {ActivatedRoute} from '@angular/router';
import {TrainerService} from '../../services/trainer-service';

@Component({
  selector: 'app-trainer-bookings-view',
  imports: [],
  templateUrl: './trainer-bookings-view.html',
})
export class TrainerBookings implements OnInit {
  trainerService: TrainerService = inject(TrainerService);
  trainerId: number | null = null;

  constructor(private readonly route: ActivatedRoute) {}

  ngOnInit() {
    this.trainerId = Number(this.route.snapshot.paramMap.get("trainerId"));
  }
}
