export interface TrainerDetailsInfo {
  trainerId: number,
  specialty: string,
  rating: number,
  userImageUrl: string;
  username: string | null;
}
export interface Page<T> {
  content: T[];
  pageable: {
    pageNumber: number;
    pageSize: number;
  };
  totalElements: number;
  totalPages: number;
  numberOfElements: number;
  first: boolean;
  last: boolean;
}
