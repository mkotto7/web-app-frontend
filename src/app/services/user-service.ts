import {inject, Injectable} from '@angular/core';
import {UserInfo} from '../interfaces/user-details-interface';
import {Observable} from 'rxjs';
import { HttpClient } from '@angular/common/http';
import {BookingCreateData, BookingResponseData} from '../interfaces/booking';
import {GymLocationInfo} from '../interfaces/gymlocation';

@Injectable({
  providedIn: 'root'
})
export class UserService {
  private readonly http = inject(HttpClient)
  private readonly url = '/api/users';


  getUser(): Observable<UserInfo> {
    return this.http.get<UserInfo>(`${this.url}/me`);
  }

  getUserImage(filename: string): Observable<Blob> {
    return this.http.get(`${this.url}/images/${filename}`, { responseType: 'blob' });
  }
  createNewBooking(bookingData: BookingCreateData): Observable<any> {
    return this.http.put(`api/booking`, bookingData )
  }

  getBookings(trainerId?: number, type?: string): Observable<BookingResponseData[]> {
    const params: Record<string, any> = {};
    if (trainerId !== undefined) params['trainerId'] = trainerId;
    if (type) params['type'] = type;

    return this.http.get<BookingResponseData[]>('/api/booking', { params });
  }

  updateUser(data: FormData): Observable<any> {
    return this.http.put<any>(`${this.url}/me`, data);
  }

  getMyGyms(): Observable<GymLocationInfo[]> {
    return this.http.get<GymLocationInfo[]>(`${this.url}/me/gyms`);
  }
}
