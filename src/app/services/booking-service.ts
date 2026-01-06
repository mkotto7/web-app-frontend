import {inject, Injectable} from '@angular/core';
import {HttpClient, HttpParams} from '@angular/common/http';
import {Observable} from 'rxjs';
import {BookingCreateData, BookingPublicData, BookingPersonalData} from '../interfaces/booking-interface';
import {Page} from '../interfaces/trainer-details-interface';

@Injectable({
  providedIn: 'root'
})
export class BookingService {
  http: HttpClient = inject(HttpClient);
  url: string = "/api/bookings"
  personalUrl: string = "/api/me/bookings"

  getBookings(
    trainerName: string,
    type: string,
    page: number=0,
    size: number=5,
    sort?: string): Observable<Page<BookingPublicData>> {
    let params = new HttpParams()
      .set('page', page)
      .set('size', size);
    if (trainerName) params = params.set('username', trainerName);
    if (type) params = params.set('type', type);
    if (sort) params = params.set('sort', sort);

    return this.http.get<Page<BookingPublicData>>(this.url, { params });
  }

  getUserBookings(): Observable<BookingPersonalData[]> {
    return this.http.get<BookingPersonalData[]>(`${this.personalUrl}`);
  }

  getTrainerBookings(): Observable<BookingPersonalData[]> {
    return this.http.get<BookingPersonalData[]>(`${this.personalUrl}/trainer`);
  }
  getBookingsOfTrainer(username: string): Observable<BookingPublicData[]> {
    return this.http.get<BookingPublicData[]>(`${this.url}/${username}`);
  }


  createNewBooking(bookingData: BookingCreateData): Observable<any> {
    return this.http.post(this.url, bookingData )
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
