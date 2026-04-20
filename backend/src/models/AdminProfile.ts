import mongoose, { Schema, Document } from 'mongoose';
import { v4 as uuidv4 } from 'uuid';

export interface IAdminProfile extends Document {
  userId: string;
  fullName: string;
  twoFactorSecret?: string;
  isDeleted: boolean;
}

const AdminProfileSchema: Schema = new Schema(
  {
    _id: { type: String, default: uuidv4 },
    userId: { type: String, ref: 'User', required: true, unique: true },
    fullName: { type: String, required: true },
    twoFactorSecret: { type: String },
    isDeleted: { type: Boolean, default: false },
  },
  { timestamps: true }
);

export default mongoose.model<IAdminProfile>('AdminProfile', AdminProfileSchema);
