import {HttpClient} from '@angular/common/http';
import {map, Observable} from 'rxjs';
import {Injectable} from '@angular/core';
import {jwtDecode} from 'jwt-decode';
import {JwtPayloadInterface} from '../interfaces/jwt-payload-interface';

@Injectable({providedIn: 'root'})
export class AuthService {
  private readonly authUrl = '/api/public';
  isLoggedIn = false
  private readonly tokenKey = 'token';
  isTrainer = false;

  constructor(private readonly http: HttpClient) {}

  login(credentials: { username: string; password: string }): Observable<string> {
    return this.http.post<{ token: string }>(`${this.authUrl}/login`, credentials).pipe(
      map(response => response.token)
    );
  }

  setToken(token: string) {
    localStorage.setItem('token', token);
    this.isLoggedIn = true
    const payload = this.decodeToken();
    this.isTrainer = payload?.isTrainer ?? false;
  }

  getToken(): string | null {
    return localStorage.getItem('token');
  }

  decodeToken(): JwtPayloadInterface | null {
    const token = this.getToken();
    if (!token) return null;

    try {
      return jwtDecode<JwtPayloadInterface>(token);
    } catch (err) {
      console.error('Invalid token', err);
      return null;
    }
  }

  getRoles(): string[] {
    const payload = this.decodeToken();
    if (!payload) return [];
    return payload.isTrainer ? ['ROLE_TRAINER'] : ['ROLE_USER'];
  }


  logout() {
    localStorage.removeItem('token');
  }
  register(data: FormData): Observable<any> {
    return this.http.post<any>(`${this.authUrl}/users`, data);
  }
}
