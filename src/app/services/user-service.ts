import {inject, Injectable} from '@angular/core';
import {UserInfo} from '../interfaces/user-details-interface';
import {Observable} from 'rxjs';
import { HttpClient } from '@angular/common/http';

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

  updateUser(data: FormData): Observable<any> {
    return this.http.put<any>(`${this.url}/me`, data);
  }
}
