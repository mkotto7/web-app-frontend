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

  getBookings(trainerId?: number, type?: string): Observable<BookingPublicData[]> {
    let params = new HttpParams();

    if (trainerId) params = params.set('trainerId', trainerId);
    if (type) params = params.set('type', type);

    return this.http.get<BookingPublicData[]>(this.url, { params });
  }

  getBookingsForTrainer(): Observable<BookingPersonalData[]> {
    return this.http.get<BookingPersonalData[]>('/api/me/bookings');
  }

  createNewBooking(bookingData: BookingCreateData): Observable<any> {
    return this.http.put(this.url, bookingData )
  }

  registerForBooking(id: number): Observable<void> {
    return this.http.post<void>(`${this.url}/${id}`, null)
  }
}
