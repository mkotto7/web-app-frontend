import {Component, EventEmitter, inject, Input, Output} from '@angular/core';
import {BookingPublicData} from '../../../interfaces/booking-interface';
import {BookingService} from '../../../services/booking-service';
import {HttpErrorResponse} from '@angular/common/http';
import {DatePipe, NgClass} from '@angular/common';

@Component({
  selector: 'app-booking-details-public',
  imports: [
    NgClass,
    DatePipe
  ],
  templateUrl: './booking-details.html',
})
export class BookingDetails {
  @Input({ required: true }) booking!: BookingPublicData;
  @Output() eventSuccess = new EventEmitter<number>();

  isBooked = false;
  isBooking = false;
  errorMessage: string | null = null;
  private readonly bookingService: BookingService = inject(BookingService);

  onBook(id: number) {
    this.isBooking = true;
    this.errorMessage = null;

    this.bookingService.registerForBooking(id).subscribe({
      next: () => {
        this.isBooking = false;
        this.isBooked = true;
        setTimeout(() => { this.eventSuccess.emit(id) }, 2900);
      },
      error: (err: HttpErrorResponse) => {
        this.isBooking = false;
        if (err.error?.message) {
          this.errorMessage = err.error.message
        } else {
          this.errorMessage = "Failed to book session.";
        }
      }
    });
  }
}
