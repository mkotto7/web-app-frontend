export interface JwtPayloadInterface {
  sub: string;
  userID: number;
  isTrainer: boolean;
  iat: number;
  exp: number;
}
