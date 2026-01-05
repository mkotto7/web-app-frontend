import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import {
  GymCreateDto,
  GymUpdateDto,
  TrainerCreateDto,
  TrainerUpdateDto,
  LoginResponseDto,
  AdminGymDto,
  AdminTrainerDto,
  AdminReviewDto,
  AdminUserDto, TrainerApplicationDto
} from '../interfaces/admin-interface';

@Injectable({
  providedIn: 'root'
})
export class AdminService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = '/api';

  login(credentials: any): Observable<LoginResponseDto> {
    return this.http.post<LoginResponseDto>(`${this.baseUrl}/public/login`, credentials);
  }

  getAllAdminGyms(): Observable<AdminGymDto[]> {
    return this.http.get<AdminGymDto[]>(`${this.baseUrl}/admin/gyms`);
  }

  createGym(data: GymCreateDto, file?: File): Observable<any> {
    const formData = new FormData();
    formData.append('location', data.location);
    if (file) {
      formData.append('file', file);
    }
    return this.http.post(`${this.baseUrl}/gyms`, formData);
  }

  updateGym(id: number, data: GymUpdateDto): Observable<any> {
    return this.http.put(`${this.baseUrl}/gyms/${id}`, data);
  }

  deleteGym(id: number): Observable<any> {
    return this.http.delete(`${this.baseUrl}/gyms/${id}`);
  }

  getAllAdminTrainers(): Observable<AdminTrainerDto[]> {
    return this.http.get<AdminTrainerDto[]>(`${this.baseUrl}/admin/trainers`);
  }

  createTrainer(data: TrainerCreateDto): Observable<any> {
    return this.http.post(`${this.baseUrl}/trainers`, data);
  }

  updateTrainer(id: number, data: TrainerUpdateDto): Observable<any> {
    return this.http.put(`${this.baseUrl}/trainers/${id}`, data);
  }

  deleteTrainer(id: number): Observable<any> {
    return this.http.delete(`${this.baseUrl}/trainers/${id}`);
  }

  getAllAdminGymReviews(): Observable<AdminReviewDto[]> {
    return this.http.get<AdminReviewDto[]>(`${this.baseUrl}/admin/gyms/reviews`);
  }

  getAllAdminTrainerReviews(): Observable<AdminReviewDto[]> {
    return this.http.get<AdminReviewDto[]>(`${this.baseUrl}/admin/trainers/reviews`);
  }

  deleteGymReview(id: number): Observable<any> {
    return this.http.delete(`${this.baseUrl}/gyms/reviews/${id}`);
  }

  deleteTrainerReview(id: number): Observable<any> {
    return this.http.delete(`${this.baseUrl}/trainers/reviews/${id}`);
  }

  getAllAdminUsers(): Observable<AdminUserDto[]> {
    return this.http.get<AdminUserDto[]>(`${this.baseUrl}/admin/users`);
  }

  deleteUser(id: number): Observable<any> {
    return this.http.delete(`${this.baseUrl}/users/${id}`);
  }

  getPendingApplications(): Observable<TrainerApplicationDto[]> {
    return this.http.get<TrainerApplicationDto[]>(`${this.baseUrl}/admin/applications`);
  }

  approveApplication(id: number): Observable<any> {
    return this.http.post(`${this.baseUrl}/admin/applications/${id}/approve`, {});
  }

  rejectApplication(id: number): Observable<any> {
    return this.http.post(`${this.baseUrl}/admin/applications/${id}/reject`, {});
  }
}
