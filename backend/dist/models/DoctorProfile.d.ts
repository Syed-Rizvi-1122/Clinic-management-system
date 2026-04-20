import mongoose, { Document } from 'mongoose';
export interface IDoctorProfile extends Document {
    userId: string;
    fullName: string;
    specialty: string;
    gender: 'Male' | 'Female' | 'Other';
    credentials: string;
    experienceYears: number;
    fee: number;
    schedule: {
        day: string;
        startTime: string;
        endTime: string;
        slotDuration: number;
    }[];
    isDeleted: boolean;
}
declare const _default: mongoose.Model<IDoctorProfile, {}, {}, {}, mongoose.Document<unknown, {}, IDoctorProfile, {}, mongoose.DefaultSchemaOptions> & IDoctorProfile & Required<{
    _id: mongoose.Types.ObjectId;
}> & {
    __v: number;
} & {
    id: string;
}, any, IDoctorProfile>;
export default _default;
//# sourceMappingURL=DoctorProfile.d.ts.map