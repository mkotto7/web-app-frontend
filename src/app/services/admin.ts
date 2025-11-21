import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import {
    GymDto,
    GymCreateDto,
    GymUpdateDto,
    TrainerCreateDto,
    TrainerUpdateDto,
    LoginResponseDto,
    ReviewDto
} from '../interfaces/admin';

@Injectable({
    providedIn: 'root'
})
export class AdminService {
    private readonly http = inject(HttpClient);
    private readonly baseUrl = '/api';

    login(credentials: any): Observable<LoginResponseDto> {
        return this.http.post<LoginResponseDto>(`${this.baseUrl}/public/login`, credentials);
    }

    getAllGyms(): Observable<GymDto[]> {
        return this.http.get<GymDto[]>(`${this.baseUrl}/gyms`);
    }

    createGym(data: GymCreateDto, file?: File): Observable<any> {
        const formData = new FormData();
        formData.append('location', data.location);
        if (file) {
            formData.append('file', file);
        } else {
            // if no file is present, relying on the backend to handle the DTO mapping correctly.
        }
        return this.http.post(`${this.baseUrl}/gyms`, formData);
    }

    updateGym(id: number, data: GymUpdateDto): Observable<any> {
        return this.http.put(`${this.baseUrl}/gyms/${id}`, data);
    }

    deleteGym(id: number): Observable<any> {
        return this.http.delete(`${this.baseUrl}/gyms/${id}`);
    }

    getGymReviews(gymId: number): Observable<ReviewDto[]> {
        return this.http.get<ReviewDto[]>(`${this.baseUrl}/gyms/${gymId}/reviews`);
    }

    deleteGymReview(id: number): Observable<any> {
        return this.http.delete(`${this.baseUrl}/gyms/reviews/${id}`);
    }

    getAllTrainers(): Observable<any> {
        return this.http.get<any>(`${this.baseUrl}/trainers`);
    }

    createTrainer(data: TrainerCreateDto): Observable<any> {
        // POST /api/trainers takes TrainerCreateDto
        return this.http.post(`${this.baseUrl}/trainers`, data);
    }

    updateTrainer(id: number, data: TrainerUpdateDto): Observable<any> {
        // PUT /api/trainers/{id} takes TrainerUpdateDto
        return this.http.put(`${this.baseUrl}/trainers/${id}`, data);
    }

    deleteTrainer(id: number): Observable<any> {
        // DELETE /api/trainers/{id}
        return this.http.delete(`${this.baseUrl}/trainers/${id}`);
    }

    // --- Trainer Review Controller ---
    getTrainerReviews(trainerId: number): Observable<ReviewDto[]> {
        // Endpoint is /api/trainers/{id}/reviews - we use this just to list reviews for deletion
        return this.http.get<ReviewDto[]>(`${this.baseUrl}/trainers/${trainerId}/reviews`);
    }

    deleteTrainerReview(id: number): Observable<any> {
        // DELETE /api/trainers/reviews/{id}
        return this.http.delete(`${this.baseUrl}/trainers/reviews/${id}`);
    }

    // --- User Controller ---
    deleteUser(id: number): Observable<any> {
        // DELETE /api/users/{id}
        return this.http.delete(`${this.baseUrl}/users/${id}`);
    }
}
