import { Response } from 'express';
import { AuthRequest } from '../middleware/AuthMiddleware';
export declare const getMedicalRecord: (req: AuthRequest, res: Response) => Promise<Response<any, Record<string, any>> | undefined>;
export declare const submitUpdateReq: (req: AuthRequest, res: Response) => Promise<Response<any, Record<string, any>> | undefined>;
export declare const adminApproveUpdate: (req: AuthRequest, res: Response) => Promise<Response<any, Record<string, any>> | undefined>;
export declare const getPendingUpdates: (req: AuthRequest, res: Response) => Promise<void>;
//# sourceMappingURL=MedicalRecordController.d.ts.map