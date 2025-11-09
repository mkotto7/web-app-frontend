export interface JwtPayload {
  sub: string;
  userID: number;
  isTrainer: boolean;
  iat: number;
  exp: number;
}
