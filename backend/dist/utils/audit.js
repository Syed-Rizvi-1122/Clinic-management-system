"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.logAudit = void 0;
const AuditLog_1 = __importDefault(require("../models/AuditLog"));
const logAudit = async (actorId, actorRole, action, entityType, entityId, payloadDiff, ipAddress) => {
    try {
        const log = new AuditLog_1.default({
            actorId,
            actorRole,
            action,
            entityType,
            entityId,
            payloadDiff,
            ipAddress,
        });
        await log.save();
    }
    catch (error) {
        console.error('Audit Log Error:', error);
    }
};
exports.logAudit = logAudit;
//# sourceMappingURL=audit.js.map