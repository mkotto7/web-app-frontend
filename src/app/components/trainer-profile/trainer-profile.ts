import {Component, inject, OnInit, signal} from '@angular/core';
import {FormControl, FormGroup, ReactiveFormsModule, Validators} from '@angular/forms';
import {BookingCreateData, BookingPersonalData} from '../../interfaces/booking-interface';
import {UserService} from '../../services/user-service';
import {UserInfo} from '../../interfaces/user-details-interface';
import {AuthService} from '../../services/auth.service';
import {Router} from '@angular/router';
import {UserProfileEditView} from '../user-profile-view/user-profile-edit-view/user-profile-edit-view';
import {BookingService} from '../../services/booking-service';
import {DatePipe, NgClass} from '@angular/common';
import {HttpErrorResponse} from '@angular/common/http';
import {BookingDetailsPersonal} from '../booking-details-personal/booking-details-personal';

@Component({
  selector: 'app-trainer-profile',
  imports: [
    ReactiveFormsModule,
    UserProfileEditView,
    DatePipe,
    NgClass,
    BookingDetailsPersonal,
  ],
  templateUrl: './trainer-profile.html',
})
export class TrainerProfile implements OnInit{
  private readonly userService = inject(UserService)
  private readonly bookingService = inject(BookingService)
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);
  createBooking = new FormGroup({
    date: new FormControl(''),
    type: new FormControl('', Validators.required)
    }
  )
  bookings: BookingPersonalData[] = []
  userInfo?: UserInfo;
  imageUrl?: string;

  isEditing = signal(false);
  isSubmitting = signal(false);
  bookingSuccess = signal<string | null>(null);
  bookingError = signal<string | null>(null);

  ngOnInit(): void {
    this.loadBookings();
    this.userService.getUser().subscribe({
      next: user => {
        this.userInfo = user;
        if (user.userImageUrl) {
          this.userService.getUserImage(user.userImageUrl).subscribe({
            next: blob => {
              this.imageUrl = URL.createObjectURL(blob);
            },
            error: err => console.error("Failed to retrieve user image", err)
          })
        }
      },
      error: err => console.error('Error loading user', err)
    });
  }

  onStartEditing(): void {
    this.isEditing.set(true);
  }

  logout(): void {
    this.authService.logout();
    this.authService.isLoggedIn = false;
    this.router.navigate(['/']);
  }

  onSubmit(): void {
    this.isSubmitting.set(true);
    this.bookingError.set(null);
    this.bookingSuccess.set(null);

    const bookingData: BookingCreateData = {
      date: this.createBooking.value?.date!,
      type: this.createBooking.value?.type!
    }

    this.bookingService.createNewBooking(bookingData).subscribe({
      next: () => {
        this.isSubmitting.set(false);
        this.bookingSuccess.set("Booking created successfully!");
        this.createBooking.reset();
        this.loadBookings();
        setTimeout(() => this.bookingSuccess.set(null), 3000);
      },
      error: (err: any) => {
        this.isSubmitting.set(false);
        const errorBody = err.error as HttpErrorResponse;
        this.bookingError.set(errorBody.message);
      },
    });
  }

  onDelete(id: number): void {
    this.bookings = this.bookings.filter(b => b.id != id);
  }

  loadBookings(): void {
    this.bookingService.getTrainerBookings().subscribe({
      next: (data) => { this.bookings = data },
      error: (err) => { console.error('failed to load', err) }
    });
  }
}

