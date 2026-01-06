import {
  Component,
  EventEmitter,
  inject,
  Input,
  Output,
  signal
} from '@angular/core';
import { DatePipe, NgClass } from '@angular/common';
import { BookingPublicData } from '../../../interfaces/booking-interface';
import { BookingService } from '../../../services/booking-service';
import { HttpErrorResponse } from '@angular/common/http';

@Component({
  selector: 'app-booking-details-user-general',
  standalone: true,
  imports: [DatePipe, NgClass],
  templateUrl: 'booking-details-user-general.html'
})
export class BookingDetailsUserGeneral {

  private readonly bookingService = inject(BookingService);

  @Input({ required: true }) booking!: BookingPublicData;
  @Output() eventSuccess = new EventEmitter<number>();
  @Output() leaveReview = new EventEmitter<number>();

  isBooked = signal(false);
  isBooking = signal(false);

  isConfirming = signal(false);
  errorMessage = signal<string | null>(null);




  onBook(id: number) {
    this.isBooking.set(true);
    this.errorMessage.set(null);

    this.bookingService.registerForBooking(id).subscribe({
      next: () => {
        this.isBooking.set(false);
        this.isBooked.set(true);

        setTimeout(() => {
          this.eventSuccess.emit(id);
        }, 2900);
      },
      error: (err: HttpErrorResponse) => {
        this.isBooking.set(false);
        this.errorMessage.set(
          err.error?.message || err.message || 'Failed to book session.'
        );
      }
    });
  }
}
