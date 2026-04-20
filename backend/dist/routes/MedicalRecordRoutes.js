"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const MedicalRecordController_1 = require("../controllers/MedicalRecordController");
const AuthMiddleware_1 = require("../middleware/AuthMiddleware");
const User_1 = require("../models/User");
const router = (0, express_1.Router)();
router.get('/:patientId', AuthMiddleware_1.protect, MedicalRecordController_1.getMedicalRecord);
router.post('/update-request', AuthMiddleware_1.protect, (0, AuthMiddleware_1.authorize)(User_1.UserRole.DOCTOR), MedicalRecordController_1.submitUpdateReq);
router.get('/admin/pending', AuthMiddleware_1.protect, (0, AuthMiddleware_1.authorize)(User_1.UserRole.ADMIN), MedicalRecordController_1.getPendingUpdates);
router.post('/admin/approve/:id', AuthMiddleware_1.protect, (0, AuthMiddleware_1.authorize)(User_1.UserRole.ADMIN), MedicalRecordController_1.adminApproveUpdate);
exports.default = router;
//# sourceMappingURL=MedicalRecordRoutes.js.map