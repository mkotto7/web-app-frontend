export interface BookingCreateData {
  date: Date
  type: string

}

export interface BookingResponseData{
  id: number;
  username: string | null;
  trainerName: string;
  date: string;
  type: string;

}
