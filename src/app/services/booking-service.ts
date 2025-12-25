import {inject, Injectable} from '@angular/core';
import {HttpClient, HttpParams} from '@angular/common/http';
import {Observable} from 'rxjs';
import {BookingCreateData, BookingPublicData, BookingPersonalData} from '../interfaces/booking-interface';

@Injectable({
  providedIn: 'root'
})
export class BookingService {
  http: HttpClient = inject(HttpClient);
  url: string = "/api/bookings"

  createNewBooking(bookingData: BookingCreateData): Observable<any> {
    return this.http.put(this.url, bookingData )
  }

  getBookings(trainerId?: number, type?: string): Observable<BookingPublicData[]> {
    let params = new HttpParams();

    if (trainerId) params = params.set('trainerId', trainerId);
    if (type) params = params.set('type', type);

    return this.http.get<BookingPublicData[]>(this.url, { params });
  }

  getBookingsForTrainer(trainerId?: number, type?: string): Observable<BookingPersonalData[]> {
    let params = new HttpParams();

    if (trainerId) params = params.set('trainerId', trainerId);
    if (type) params = params.set('type', type);

    return this.http.get<BookingPersonalData[]>(this.url, { params });
  }
}
