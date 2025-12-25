import {Component, inject, OnInit, signal} from '@angular/core';
import {BookingService} from '../../services/booking-service';
import {BookingPersonalData} from '../../interfaces/booking-interface';
import {DatePipe} from '@angular/common';

@Component({
  selector: 'app-user-bookings-view',
  imports: [
    DatePipe
  ],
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
      error: () => {
        alert("failed");
        this.isLoading.set(false)
      }
    });
  }

  onCancel(id: number) {
    if (confirm('Are you sure you want to cancel this booking?')) {
      this.bookingService.cancelBooking(id).subscribe({
        next: () => {
          this.bookings.update(prev => prev.filter(b => b.id !== id));
        }
      });
    }
  }
}
