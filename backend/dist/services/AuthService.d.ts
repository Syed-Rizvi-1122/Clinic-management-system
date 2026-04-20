import { UserRole } from '../models/User';
export interface TokenPayload {
    id: string;
    role: UserRole;
}
export declare const generateToken: (payload: TokenPayload) => string;
export declare const generateRefreshToken: (payload: TokenPayload) => string;
export declare const verifyToken: (token: string) => TokenPayload;
export declare const verifyRefreshToken: (token: string) => TokenPayload;
//# sourceMappingURL=AuthService.d.ts.map