import { Response } from 'express';
import { AuthRequest } from '../middleware/AuthMiddleware';
export declare const bookAppointment: (req: AuthRequest, res: Response) => Promise<Response<any, Record<string, any>> | undefined>;
export declare const adminApproveReject: (req: AuthRequest, res: Response) => Promise<Response<any, Record<string, any>> | undefined>;
export declare const doctorAcceptReject: (req: AuthRequest, res: Response) => Promise<Response<any, Record<string, any>> | undefined>;
export declare const getPatientAppointments: (req: AuthRequest, res: Response) => Promise<Response<any, Record<string, any>> | undefined>;
export declare const getAdminQueue: (req: AuthRequest, res: Response) => Promise<void>;
export declare const getDoctorPipeline: (req: AuthRequest, res: Response) => Promise<Response<any, Record<string, any>> | undefined>;
//# sourceMappingURL=AppointmentController.d.ts.map