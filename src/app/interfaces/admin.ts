export interface LoginResponseDto {
    token: string;
}

export interface UserInfo {
    id: number;
    username: string;
    email: string;
    membership?: number;
    isTrainer?: boolean;
}

export interface GymCreateDto {
    location: string;
    gymImageUrl?: string;
}

export interface GymUpdateDto {
    location: string;
}

export interface GymDto {
    id: number;
    location: string;
    gymImageUrl?: string;
}


export interface TrainerCreateDto {
    userId: number;
    specialty: string;
}

export interface TrainerUpdateDto {
    specialty: string;
}

export interface TrainerDto {
    id: number;
    specialty: string;
    username?: string;
    firstName?: string;
    lastName?: string;
    description?: string;
}

export interface ReviewDto {
    id: number;
    reviewText: string;
    rating: number;
    entityId: number;
    authorName: string;
}
