import mongoose, { Document } from 'mongoose';
export declare enum AppointmentStatus {
    PENDING_ADMIN_APPROVAL = "PENDING_ADMIN_APPROVAL",
    PENDING_DOCTOR_ACTION = "PENDING_DOCTOR_ACTION",
    SCHEDULED = "SCHEDULED",
    COMPLETED = "COMPLETED",
    REJECTED_BY_ADMIN = "REJECTED_BY_ADMIN",
    REJECTED_BY_DOCTOR = "REJECTED_BY_DOCTOR",
    CANCELLED_BY_PATIENT = "CANCELLED_BY_PATIENT"
}
export interface IAppointment extends Document {
    patientId: string;
    doctorId: string;
    date: Date;
    slotTime: string;
    status: AppointmentStatus;
    reason: string;
    adminNotes?: string;
    doctorNotes?: string;
    prescriptionId?: string;
    invoiceId?: string;
    isDeleted: boolean;
}
declare const _default: mongoose.Model<IAppointment, {}, {}, {}, mongoose.Document<unknown, {}, IAppointment, {}, mongoose.DefaultSchemaOptions> & IAppointment & Required<{
    _id: mongoose.Types.ObjectId;
}> & {
    __v: number;
} & {
    id: string;
}, any, IAppointment>;
export default _default;
//# sourceMappingURL=Appointment.d.ts.map