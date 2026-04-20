import mongoose, { Document } from 'mongoose';
export declare enum UpdateRequestStatus {
    PENDING = "PENDING",
    APPROVED = "APPROVED",
    REJECTED = "REJECTED"
}
export interface IDataUpdateReq extends Document {
    doctorId: string;
    patientId: string;
    field: string;
    oldValue: any;
    newValue: any;
    justification: string;
    status: UpdateRequestStatus;
    adminReason?: string;
    isDeleted: boolean;
}
declare const _default: mongoose.Model<IDataUpdateReq, {}, {}, {}, mongoose.Document<unknown, {}, IDataUpdateReq, {}, mongoose.DefaultSchemaOptions> & IDataUpdateReq & Required<{
    _id: mongoose.Types.ObjectId;
}> & {
    __v: number;
} & {
    id: string;
}, any, IDataUpdateReq>;
export default _default;
//# sourceMappingURL=DataUpdateReq.d.ts.map