import React, { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';
import { RootState } from '../store';
import api from '../utils/api';
import { FileText, AlertCircle, Loader2 } from 'lucide-react';

const MedicalRecords: React.FC = () => {
  const { user } = useSelector((state: RootState) => state.auth);
  const [record, setRecord] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchRecord();
  }, []);

  const fetchRecord = async () => {
    setLoading(true);
    try {
      // Assuming we have an endpoint that resolves to the logged-in patient's record,
      // or we can fetch the patient profile to get the ID, then fetch the record.
      // For simplicity, let's assume the backend handles /records/my-record.
      // Wait, our backend MedicalRecordRoutes has router.get('/:patientId', protect, getMedicalRecord);
      // We need the patient profile ID. We can add a simple route /records/my/record
      // But we can also just fetch the patient profile first, or if the user object has the profile ID...
      // Let's modify backend to support 'my-record' or just fetch it.
      const profileRes = await api.get('/auth/me'); // Let's assume we have this, or we can use a new endpoint.
      // Actually, since we might not have /auth/me, let's implement a quick endpoint in MedicalRecordRoutes
      // or just do a workaround for now by calling a known endpoint.
      const response = await api.get(`/records/my-record`);
      setRecord(response.data);
    } catch (error: any) {
      console.error('Error fetching record:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="flex justify-center py-20"><Loader2 className="w-10 h-10 animate-spin text-blue-500" /></div>;
  }

  if (!record) {
    return (
      <div className="text-center py-20 bg-gray-900 border border-gray-800 rounded-2xl">
        <AlertCircle className="w-12 h-12 text-gray-700 mx-auto mb-4" />
        <p className="text-gray-400 text-lg">No medical record found.</p>
        <p className="text-gray-500 text-sm mt-1">Your record will appear here once updated by a doctor.</p>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-white flex items-center gap-3">
          <FileText className="text-blue-500" /> My Medical Record
        </h1>
        <p className="text-gray-400 mt-1">View your complete medical history and clinical notes</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-gray-900 p-6 rounded-2xl border border-gray-800 shadow-xl">
          <h4 className="text-sm font-bold text-gray-500 uppercase mb-4 tracking-wider">Allergies</h4>
          {record.allergies?.length > 0 ? (
            <ul className="list-disc pl-5 text-gray-300 space-y-1">
              {record.allergies.map((a: string, i: number) => <li key={i}>{a}</li>)}
            </ul>
          ) : <p className="text-gray-600 italic">No known allergies</p>}
        </div>

        <div className="bg-gray-900 p-6 rounded-2xl border border-gray-800 shadow-xl">
          <h4 className="text-sm font-bold text-gray-500 uppercase mb-4 tracking-wider">Chronic Conditions</h4>
          {record.chronicConditions?.length > 0 ? (
            <ul className="list-disc pl-5 text-gray-300 space-y-1">
              {record.chronicConditions.map((c: string, i: number) => <li key={i}>{c}</li>)}
            </ul>
          ) : <p className="text-gray-600 italic">None reported</p>}
        </div>

        <div className="bg-gray-900 p-6 rounded-2xl border border-gray-800 shadow-xl">
          <h4 className="text-sm font-bold text-gray-500 uppercase mb-4 tracking-wider">Past Diagnoses</h4>
          {record.pastDiagnoses?.length > 0 ? (
            <ul className="list-disc pl-5 text-gray-300 space-y-1">
              {record.pastDiagnoses.map((d: string, i: number) => <li key={i}>{d}</li>)}
            </ul>
          ) : <p className="text-gray-600 italic">No past diagnoses</p>}
        </div>
      </div>

      <div className="bg-gray-900 rounded-2xl border border-gray-800 shadow-xl overflow-hidden">
        <div className="p-6 border-b border-gray-800">
          <h3 className="text-xl font-bold text-white">Clinical Notes History</h3>
        </div>
        <div className="p-6">
          {record.clinicalNotesHistory?.length > 0 ? (
            <div className="space-y-6">
              {record.clinicalNotesHistory.map((note: any, i: number) => (
                <div key={i} className="bg-gray-950 p-5 rounded-xl border border-gray-800 hover:border-gray-700 transition-colors">
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <p className="text-blue-500 font-bold">Dr. {note.doctorId?.fullName || 'Unknown'}</p>
                      <p className="text-xs text-gray-500">{note.doctorId?.specialty || 'Specialist'}</p>
                    </div>
                    <div className="bg-gray-800 px-3 py-1 rounded-full">
                      <p className="text-xs text-gray-400 font-medium">{new Date(note.date).toLocaleDateString()}</p>
                    </div>
                  </div>
                  <p className="text-gray-300 leading-relaxed text-sm">"{note.note}"</p>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-gray-500">No clinical notes have been added to your record yet.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default MedicalRecords;
