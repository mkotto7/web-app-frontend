export interface GymReviewResponseInfo {
  username: string;
  rating: number;
  comment: string;
  createdAt: string;
}

export interface GymReviewRequestInfo {
  gymId: number;
  rating: number;
  comment: string;
}
