import {Component, EventEmitter, inject, Input, Output} from '@angular/core';
import {HttpErrorResponse} from '@angular/common/http';
import {BookingService} from '../../../services/booking-service';
import {BookingPersonalData} from '../../../interfaces/booking-interface';
import {DatePipe, NgClass} from '@angular/common';

@Component({
  selector: 'app-booking-details-personal',
  imports: [
    NgClass,
    DatePipe
  ],
  templateUrl: './booking-details-personal.html',
})
export class BookingDetailsPersonal {
  @Input({ required:  true }) booking!: BookingPersonalData;
  @Output() eventSuccess = new EventEmitter<number>();
  isDeleted= false;
  isDeleting = false;
  errorMessage: string | null = null;
  private readonly bookingService = inject(BookingService);

  onDelete(id: number) {
    this.isDeleting = true;

    this.bookingService.deleteBooking(id).subscribe({
      next: () => {
        this.isDeleting = false;
        this.isDeleted = true;
        setTimeout(() => { this.eventSuccess.emit(id); }, 2900)
      },
      error: (err) => {
        this.isDeleting = false;
        const errorBody = err.error as HttpErrorResponse;
        this.errorMessage = errorBody.message || "Failed to delete booking.";
      }
    })
  }
}
