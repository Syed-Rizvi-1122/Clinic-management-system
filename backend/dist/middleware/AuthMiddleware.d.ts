import { Request, Response, NextFunction } from 'express';
import { TokenPayload } from '../services/AuthService';
import { UserRole } from '../models/User';
export interface AuthRequest extends Request {
    user?: TokenPayload;
}
export declare const protect: (req: AuthRequest, res: Response, next: NextFunction) => Response<any, Record<string, any>> | undefined;
export declare const authorize: (...roles: UserRole[]) => (req: AuthRequest, res: Response, next: NextFunction) => Response<any, Record<string, any>> | undefined;
//# sourceMappingURL=AuthMiddleware.d.ts.map