import AuditLog from '../models/AuditLog';

export const logAudit = async (
  actorId: string,
  actorRole: string,
  action: string,
  entityType: string,
  entityId: string,
  payloadDiff?: any,
  ipAddress?: string
) => {
  try {
    const log = new AuditLog({
      actorId,
      actorRole,
      action,
      entityType,
      entityId,
      payloadDiff,
      ipAddress,
    });
    await log.save();
  } catch (error) {
    console.error('Audit Log Error:', error);
  }
};
