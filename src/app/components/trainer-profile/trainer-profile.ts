import {Component, inject, OnInit, signal} from '@angular/core';
import {FormControl, FormGroup, ReactiveFormsModule, Validators} from '@angular/forms';
import {BookingCreateData, BookingResponseData} from '../../interfaces/booking';
import {UserService} from '../../services/user-service';
import {UserInfo} from '../../interfaces/user-details-interface';
import {AuthService} from '../../services/auth.service';
import {Router, RouterLink} from '@angular/router';
import {UserProfileEditView} from '../user-profile-view/user-profile-edit-view/user-profile-edit-view';
import {GymLocationInfo} from '../../interfaces/gymlocation';

@Component({
  selector: 'app-trainer-profile',
  imports: [
    ReactiveFormsModule,
    UserProfileEditView,
    RouterLink
  ],
  templateUrl: './trainer-profile.html',
})
export class TrainerProfile implements  OnInit{
  private readonly userService = inject(UserService)
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);
  createBooking = new FormGroup({
      date: new FormControl(new Date()), type: new FormControl('', Validators.required)
    }
  )
  bookings: BookingResponseData[] = []
  joinedGyms: GymLocationInfo[] = [];
  userInfo?: UserInfo;
  imageUrl?: string;
  isEditing = signal(false);

  ngOnInit(): void {
    console.log('TrainerProfile initialized');
    this.loadBookings();
    this.userService.getUser().subscribe({
      next: user => {
        this.userInfo = user;
        if (user.userImageUrl) {
          this.userService.getUserImage(user.userImageUrl).subscribe({
            next: blob => {
              this.imageUrl = URL.createObjectURL(blob);
              console.log("imageurl after if: ", this.imageUrl);
            },
            error: err => console.log("Failed to retrieve user image", err)
          })
        }
      },
      error: err => console.error('Error loading user', err)
    });
    this.userService.getMyGyms().subscribe({
      next: (gyms) => this.joinedGyms = gyms,
      error: (err) => console.error('Failed to load gyms', err)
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
    const bookingData: BookingCreateData = {
      date: this.createBooking.value?.date!,
      type: this.createBooking.value?.type!
    }
    this.userService.createNewBooking(bookingData).subscribe({
      next: () => {
        alert("Successful");
        this.loadBookings();
      },
      error: (err: any) => {
        alert('failed')
      },
    });
  }

  loadBookings(): void {
    this.userService.getBookings().subscribe({
      next: (data) => {
        console.log('Fetched bookings:', data);
        this.bookings = data
      },
      error: (err) => {
        console.error('failed to load', err)
      }
    });
  }
}

