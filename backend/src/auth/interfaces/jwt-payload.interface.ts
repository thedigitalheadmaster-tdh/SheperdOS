export interface JwtPayload {
    sub: string; // user id
    email: string;
    churchId: string;
    role: string;
}
