import {Injectable} from '@angular/core';
import {UserInfo} from '../interfaces/user-details-interface';

@Injectable({
  providedIn: 'root'
})
export class UserService {
  private url = '/api/users/1';


  async getUser(): Promise<UserInfo | undefined> {
    const response = await fetch(this.url);
    return await response.json();
  }
}
