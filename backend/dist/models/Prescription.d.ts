import mongoose, { Document } from 'mongoose';
export interface IPrescription extends Document {
    appointmentId: string;
    doctorId: string;
    patientId: string;
    medications: {
        name: string;
        dosage: string;
        frequency: string;
        duration: string;
        notes?: string;
    }[];
    generalNotes?: string;
    pdfUrl?: string;
    isDeleted: boolean;
}
declare const _default: mongoose.Model<IPrescription, {}, {}, {}, mongoose.Document<unknown, {}, IPrescription, {}, mongoose.DefaultSchemaOptions> & IPrescription & Required<{
    _id: mongoose.Types.ObjectId;
}> & {
    __v: number;
} & {
    id: string;
}, any, IPrescription>;
export default _default;
//# sourceMappingURL=Prescription.d.ts.map