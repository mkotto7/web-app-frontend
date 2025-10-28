import {inject, Injectable} from '@angular/core';
import {UserInfo} from '../interfaces/user-details-interface';
import {Observable} from 'rxjs';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class UserService {
  private http = inject(HttpClient)
  private url = '/api/users';


  getUser(): Observable<UserInfo> {
    return this.http.get<UserInfo>(`${this.url}/me`);

  }


}
