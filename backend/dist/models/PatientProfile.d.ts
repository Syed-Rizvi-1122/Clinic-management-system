import mongoose, { Document } from 'mongoose';
export interface IPatientProfile extends Document {
    userId: string;
    fullName: string;
    dob: Date;
    gender: 'Male' | 'Female' | 'Other';
    phone: string;
    bloodGroup: string;
    emergencyContact: {
        name: string;
        relationship: string;
        phone: string;
    };
    isDeleted: boolean;
}
declare const _default: mongoose.Model<IPatientProfile, {}, {}, {}, mongoose.Document<unknown, {}, IPatientProfile, {}, mongoose.DefaultSchemaOptions> & IPatientProfile & Required<{
    _id: mongoose.Types.ObjectId;
}> & {
    __v: number;
} & {
    id: string;
}, any, IPatientProfile>;
export default _default;
//# sourceMappingURL=PatientProfile.d.ts.map