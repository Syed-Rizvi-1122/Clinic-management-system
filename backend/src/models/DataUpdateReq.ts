import mongoose, { Schema, Document } from 'mongoose';
import { v4 as uuidv4 } from 'uuid';

export enum UpdateRequestStatus {
  PENDING = 'PENDING',
  APPROVED = 'APPROVED',
  REJECTED = 'REJECTED',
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

const DataUpdateReqSchema: Schema = new Schema(
  {
    _id: { type: String, default: uuidv4 },
    doctorId: { type: String, ref: 'DoctorProfile', required: true },
    patientId: { type: String, ref: 'PatientProfile', required: true },
    field: { type: String, required: true },
    oldValue: { type: Schema.Types.Mixed },
    newValue: { type: Schema.Types.Mixed, required: true },
    justification: { type: String, required: true, minlength: 20 },
    status: { type: String, enum: Object.values(UpdateRequestStatus), default: UpdateRequestStatus.PENDING },
    adminReason: { type: String },
    isDeleted: { type: Boolean, default: false },
  },
  { timestamps: true }
);

export default mongoose.model<IDataUpdateReq>('DataUpdateReq', DataUpdateReqSchema);
