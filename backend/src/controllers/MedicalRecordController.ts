import { Request, Response } from 'express';
import MedicalRecord from '../models/MedicalRecord';
import DataUpdateReq, { UpdateRequestStatus } from '../models/DataUpdateReq';
import DoctorProfile from '../models/DoctorProfile';
import PatientProfile from '../models/PatientProfile';
import { AuthRequest } from '../middleware/AuthMiddleware';

export const getMyMedicalRecord = async (req: AuthRequest, res: Response) => {
  try {
    const patient = await PatientProfile.findOne({ userId: req.user?.id });
    if (!patient) return res.status(404).json({ message: 'Patient profile not found' });

    const record = await MedicalRecord.findOne({ patientId: patient._id })
      .populate('clinicalNotesHistory.doctorId', 'fullName specialty');

    if (!record) {
      return res.status(404).json({ message: 'Medical record not found' });
    }

    res.status(200).json(record);
  } catch (error: any) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

export const getMedicalRecord = async (req: AuthRequest, res: Response) => {
  try {
    const { patientId } = req.params;
    const record = await MedicalRecord.findOne({ patientId })
      .populate('clinicalNotesHistory.doctorId', 'fullName specialty');

    if (!record) {
      return res.status(404).json({ message: 'Medical record not found' });
    }

    res.status(200).json(record);
  } catch (error: any) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

export const submitUpdateReq = async (req: AuthRequest, res: Response) => {
  try {
    const { patientId, field, oldValue, newValue, justification } = req.body;
    
    const doctor = await DoctorProfile.findOne({ userId: req.user?.id });
    if (!doctor) return res.status(404).json({ message: 'Doctor profile not found' });

    const updateReq = new DataUpdateReq({
      doctorId: doctor._id,
      patientId,
      field,
      oldValue,
      newValue,
      justification
    });

    await updateReq.save();

    res.status(201).json({ message: 'Update request submitted for admin approval', updateReq });
  } catch (error: any) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

import { logAudit } from '../utils/audit';

export const adminApproveUpdate = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;
    const { action, adminReason } = req.body;

    const updateReq = await DataUpdateReq.findById(id);
    if (!updateReq) return res.status(404).json({ message: 'Request not found' });

    if (action === 'APPROVE') {
      const field = updateReq.field;
      const newValue = updateReq.newValue;

      await MedicalRecord.findOneAndUpdate(
        { patientId: updateReq.patientId },
        { [field]: newValue },
        { upsert: true }
      );

      updateReq.status = UpdateRequestStatus.APPROVED;
    } else {
      updateReq.status = UpdateRequestStatus.REJECTED;
    }

    updateReq.adminReason = adminReason;
    await updateReq.save();

    // Log the audit event
    await logAudit(
      req.user?.id as string,
      req.user?.role as string,
      action,
      'MedicalRecordUpdate',
      id as string,
      { field: updateReq.field, newValue: updateReq.newValue, status: updateReq.status },
      String(req.ip)
    );

    res.status(200).json({ message: `Update request ${action.toLowerCase()}d`, updateReq });
  } catch (error: any) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

export const getPendingUpdates = async (req: AuthRequest, res: Response) => {
  try {
    const updates = await DataUpdateReq.find({ status: UpdateRequestStatus.PENDING })
      .populate('doctorId', 'fullName')
      .populate('patientId', 'fullName');
    res.status(200).json(updates);
  } catch (error: any) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};
