export interface LoginResponseDto {
  token: string;
}

export interface GymCreateDto {
  location: string;
  gymImageUrl?: string;
}

export interface GymUpdateDto {
  location: string;
}

export interface TrainerCreateDto {
  userId: number;
  specialty: string;
}

export interface TrainerUpdateDto {
  specialty: string;
}

export interface AdminGymDto {
  id: number;
  location: string;
  gymImageUrl?: string;
}

export interface AdminTrainerDto {
  id: number;
  username: string;
  specialty: string;
}

export interface AdminReviewDto {
  id: number;
  reviewText: string;
  rating: number;
  authorUsername: string;
  entityId: number;
}

export interface AdminUserDto {
  id: number;
  username: string;
  email: string;
  isTrainer: boolean;
}

export interface TrainerApplicationDto {
  id: number;
  userId: number;
  username: string;
  email: string;
  specialty: string;
}
