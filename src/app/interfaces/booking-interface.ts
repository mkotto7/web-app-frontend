export interface BookingCreateData {
  date: string,
  type: string
}

export interface BookingPublicData {
  id: number;
  trainerName: string;
  date: string;
  type: string;
}

export interface BookingPersonalData {
  id: number;
  username: string | null;
  trainerName: string;
  date: string;
  type: string;
  trainerId: number;
}
