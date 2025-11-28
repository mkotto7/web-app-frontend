import {Component, OnInit} from '@angular/core';
import {ActivatedRoute} from '@angular/router';

@Component({
  selector: 'app-trainer-bookings-view',
  imports: [],
  templateUrl: './trainer-bookings-view.html',
})
export class TrainerBookings implements OnInit {
  trainerId: number | null = null;

  constructor(private readonly route: ActivatedRoute) {}

  ngOnInit() {
    this.trainerId = Number(this.route.snapshot.paramMap.get("trainerId"));
  }
}
