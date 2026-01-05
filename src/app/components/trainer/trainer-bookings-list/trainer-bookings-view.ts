import {Component, inject, OnInit} from '@angular/core';
import {ActivatedRoute} from '@angular/router';
import {BookingService} from '../../../services/booking-service';
import {BookingPublicData} from '../../../interfaces/booking-interface';
import {BookingDetails} from '../../booking/booking-details-public/booking-details';
import {TrainerProfileReviews} from '../trainer-profile-reviews/trainer-profile-reviews';

@Component({
  selector: 'app-trainer-bookings-list',
  imports: [
    BookingDetails,
    TrainerProfileReviews
  ],
  templateUrl: './trainer-bookings-view.html',
})
export class TrainerBookingsView implements OnInit {
  bookingService: BookingService = inject(BookingService);
  trainerId: string | null = null;
  bookings: BookingPublicData[] | null = null;

  constructor(private readonly route: ActivatedRoute) {}

  ngOnInit() {
    this.trainerId = String(this.route.snapshot.paramMap.get("username"));
    this.loadBookings(this.trainerId);
  }

  loadBookings(username: string) {
    this.bookingService.getBookingsOfTrainer(username).subscribe({
      next: (data) => this.bookings = data,
      error: (err) => console.error("Failed to load bookings", err)
    });
  }

  handleBookingRemoved(id: number) {
    if (this.bookings) {
      this.bookings = this.bookings.filter(b => b.id !== id);
    }
  }
}
