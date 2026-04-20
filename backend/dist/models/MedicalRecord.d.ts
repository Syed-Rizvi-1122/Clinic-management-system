import mongoose, { Document } from 'mongoose';
export interface IMedicalRecord extends Document {
    patientId: string;
    allergies: string[];
    chronicConditions: string[];
    pastDiagnoses: string[];
    clinicalNotesHistory: {
        note: string;
        doctorId: string;
        date: Date;
        appointmentId: string;
    }[];
    isDeleted: boolean;
}
declare const _default: mongoose.Model<IMedicalRecord, {}, {}, {}, mongoose.Document<unknown, {}, IMedicalRecord, {}, mongoose.DefaultSchemaOptions> & IMedicalRecord & Required<{
    _id: mongoose.Types.ObjectId;
}> & {
    __v: number;
} & {
    id: string;
}, any, IMedicalRecord>;
export default _default;
//# sourceMappingURL=MedicalRecord.d.ts.map