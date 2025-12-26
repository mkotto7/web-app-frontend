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
  personalUrl: string = "/api/me/bookings"

  getBookings(trainerId?: number, type?: string): Observable<BookingPublicData[]> {
    let params = new HttpParams();

    if (trainerId) params = params.set('trainerId', trainerId);
    if (type) params = params.set('type', type);

    return this.http.get<BookingPublicData[]>(this.url, { params });
  }

  getUserBookings(): Observable<BookingPersonalData[]> {
    return this.http.get<BookingPersonalData[]>(`${this.personalUrl}`);
  }

  getTrainerBookings(): Observable<BookingPersonalData[]> {
    return this.http.get<BookingPersonalData[]>(`${this.personalUrl}/trainer`);
  }

  createNewBooking(bookingData: BookingCreateData): Observable<any> {
    return this.http.put(this.url, bookingData )
  }

  cancelBooking(id: number): Observable<void> {
    return this.http.patch<void>(`${this.url}/${id}`, {})
  }

  deleteBooking(id: number): Observable<void> {
    return this.http.delete<void>(`${this.url}/${id}`)
  }

  registerForBooking(id: number): Observable<void> {
    return this.http.post<void>(`${this.url}/${id}`, null)
  }
}
