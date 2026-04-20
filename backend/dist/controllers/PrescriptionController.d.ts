import { Request, Response } from 'express';
import { AuthRequest } from '../middleware/AuthMiddleware';
export declare const createPrescription: (req: AuthRequest, res: Response) => Promise<Response<any, Record<string, any>> | undefined>;
export declare const getPrescriptionByAppointment: (req: Request, res: Response) => Promise<Response<any, Record<string, any>> | undefined>;
//# sourceMappingURL=PrescriptionController.d.ts.map