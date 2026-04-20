import { Request, Response } from 'express';
export declare const getAllDoctors: (req: Request, res: Response) => Promise<void>;
export declare const getDoctorById: (req: Request, res: Response) => Promise<Response<any, Record<string, any>> | undefined>;
export declare const getDoctorSchedule: (req: Request, res: Response) => Promise<Response<any, Record<string, any>> | undefined>;
export declare const updateDoctorSchedule: (req: Request, res: Response) => Promise<Response<any, Record<string, any>> | undefined>;
export declare const updateConsultationFee: (req: Request, res: Response) => Promise<Response<any, Record<string, any>> | undefined>;
//# sourceMappingURL=DoctorController.d.ts.map