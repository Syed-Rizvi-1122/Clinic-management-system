import mongoose, { Document } from 'mongoose';
export interface IAdminProfile extends Document {
    userId: string;
    fullName: string;
    twoFactorSecret?: string;
    isDeleted: boolean;
}
declare const _default: mongoose.Model<IAdminProfile, {}, {}, {}, mongoose.Document<unknown, {}, IAdminProfile, {}, mongoose.DefaultSchemaOptions> & IAdminProfile & Required<{
    _id: mongoose.Types.ObjectId;
}> & {
    __v: number;
} & {
    id: string;
}, any, IAdminProfile>;
export default _default;
//# sourceMappingURL=AdminProfile.d.ts.map