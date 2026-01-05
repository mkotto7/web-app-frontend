import { Component, inject, OnInit, signal } from '@angular/core';
import { BookingService } from '../../../services/booking-service';
import { BookingPersonalData } from '../../../interfaces/booking-interface';
import {BookingDetailsUser} from '../../booking/booking-details-user/booking-details-user';

@Component({
  selector: 'app-user-bookings-view',
  standalone: true,
  imports: [BookingDetailsUser],
  templateUrl: './user-bookings-view.html',
})
export class UserBookingsView implements OnInit {
  private readonly bookingService = inject(BookingService);

  bookings = signal<BookingPersonalData[]>([]);
  isLoading = signal(true);

  ngOnInit() {
    this.loadData();
  }

  loadData() {
    this.bookingService.getUserBookings().subscribe({
      next: (data) => {
        this.bookings.set(data);
        this.isLoading.set(false);
      },
      error: () => this.isLoading.set(false)
    });
  }

  onRemoval(id: number) {
    this.bookings.update(prev => prev.filter(b => b.id !== id));
  }
}
