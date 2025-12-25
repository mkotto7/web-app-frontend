import {Component, inject, OnInit} from '@angular/core';
import {ActivatedRoute} from '@angular/router';
import {BookingService} from '../../services/booking-service';
import {BookingPublicData} from '../../interfaces/booking-interface';
import {DatePipe} from '@angular/common';

@Component({
  selector: 'app-trainer-bookings-view',
  imports: [
    DatePipe
  ],
  templateUrl: './trainer-bookings-view.html',
})
export class TrainerBookings implements OnInit {
  bookingService: BookingService = inject(BookingService);
  trainerId: number | null = null;
  bookings: BookingPublicData[] | null = null;

  constructor(private readonly route: ActivatedRoute) {}

  ngOnInit() {
    this.trainerId = Number(this.route.snapshot.paramMap.get("trainerId"));

    this.bookingService.getBookings(this.trainerId).subscribe({
      next: (bookings) => this.bookings = bookings,
      error: (err) => console.error("Failed to load bookings", err)
      }
    );
  }

  bookSession(id: number) {
  this.bookingService.registerForBooking(id).subscribe({
    next: () => {
      // @ts-ignore
      this.bookings = this.bookings.filter(b => b.id !== id);
      alert('Successfully booked session.');
    },
    error: (err) => {
      console.error('Failed to book session.', err);
    }
  });
}
}
