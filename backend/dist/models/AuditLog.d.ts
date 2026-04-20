import mongoose, { Document } from 'mongoose';
export interface IAuditLog extends Document {
    actorId: string;
    actorRole: string;
    action: string;
    entityType: string;
    entityId: string;
    payloadDiff?: any;
    ipAddress?: string;
    timestamp: Date;
}
declare const _default: mongoose.Model<IAuditLog, {}, {}, {}, mongoose.Document<unknown, {}, IAuditLog, {}, mongoose.DefaultSchemaOptions> & IAuditLog & Required<{
    _id: mongoose.Types.ObjectId;
}> & {
    __v: number;
} & {
    id: string;
}, any, IAuditLog>;
export default _default;
//# sourceMappingURL=AuditLog.d.ts.map