import {HttpClient} from '@angular/common/http';
import {map, Observable} from 'rxjs';
import {Injectable} from '@angular/core';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private authUrl = '/api/public';
  isLoggedIn = false

  constructor(private http: HttpClient) {}

  login(credentials: { username: string; password: string }): Observable<string> {
    return this.http.post<{ token: string }>(`${this.authUrl}/login`, credentials).pipe(
      map(response => response.token)
    );
  }
  setToken(token: string) {
    localStorage.setItem('token', token);
    this.isLoggedIn = true
  }

  getToken(): string | null {
    return localStorage.getItem('token');
  }

  logout() {
    localStorage.removeItem('token');
  }
  register(data: { username: string; email: string; password: string }): Observable<any> {
    return this.http.post<any>(`${this.authUrl}/users`, data);
  }
}
