"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.loginSchema = exports.registerSchema = void 0;
const zod_1 = require("zod");
exports.registerSchema = zod_1.z.object({
    email: zod_1.z.string().email(),
    password: zod_1.z.string().min(8).regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/, 'Password must contain at least one uppercase letter, one lowercase letter, one digit, and one special character'),
    fullName: zod_1.z.string().min(2),
    dob: zod_1.z.string().or(zod_1.z.date()),
    gender: zod_1.z.enum(['Male', 'Female', 'Other']),
    phone: zod_1.z.string().min(10),
    bloodGroup: zod_1.z.string(),
    emergencyContact: zod_1.z.object({
        name: zod_1.z.string().min(2),
        relationship: zod_1.z.string(),
        phone: zod_1.z.string().min(10),
    }),
});
exports.loginSchema = zod_1.z.object({
    email: zod_1.z.string().email(),
    password: zod_1.z.string(),
});
//# sourceMappingURL=validation.js.map