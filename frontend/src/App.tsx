import { BrowserRouter as Router, Routes, Route, Navigate, Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { RootState } from './store';
import Login from './pages/Login';
import Register from './pages/Register';
import Layout from './components/Layout';
import DoctorDiscovery from './pages/DoctorDiscovery';
import PatientAppointments from './pages/PatientAppointments';
import AdminQueue from './pages/AdminQueue';
import DoctorPipeline from './pages/DoctorPipeline';
import AdminDashboard from './pages/AdminDashboard';
import MedicalRecords from './pages/MedicalRecords';
import AdminUsers from './pages/AdminUsers';

const Landing = () => (
  <div className="flex flex-col items-center justify-center min-h-screen text-white bg-gray-950 p-8">
    <div className="bg-blue-600/10 border border-blue-500/20 px-4 py-2 rounded-full mb-8">
      <p className="text-blue-500 text-sm font-bold tracking-widest uppercase">Version 1.0.0 Now Live</p>
    </div>
    <h1 className="text-7xl font-extrabold mb-4 text-white">Clinic<span className="text-blue-600">OS</span></h1>
    <p className="text-xl text-gray-400 mb-12 max-w-2xl text-center leading-relaxed">
      The Admin-Gated Clinic Management System. <br/>
      Secure. Governed. Efficient.
    </p>
    <div className="flex gap-6">
      <Link to="/login" className="bg-blue-600 hover:bg-blue-700 px-10 py-4 rounded-xl font-bold transition-all shadow-lg shadow-blue-900/20">Login</Link>
      <Link to="/register" className="bg-gray-800 hover:bg-gray-700 px-10 py-4 rounded-xl font-bold transition-all border border-gray-700">Register as Patient</Link>
    </div>
  </div>
);

function App() {
  const { isAuthenticated, user } = useSelector((state: RootState) => state.auth);

  return (
    <Router>
      <div className="min-h-screen bg-gray-950">
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/login" element={!isAuthenticated ? <Login /> : <Navigate to="/dashboard" />} />
          <Route path="/register" element={!isAuthenticated ? <Register /> : <Navigate to="/dashboard" />} />
          
          <Route element={isAuthenticated ? <Layout /> : <Navigate to="/login" />}>
            <Route path="/dashboard" element={user?.role === 'ADMIN' ? <AdminDashboard /> : (
              <div className="p-8 text-white">
                <h1 className="text-3xl font-bold mb-4">Dashboard</h1>
                <p className="text-gray-400">Welcome back, {user?.email}. Select an option from the sidebar.</p>
              </div>
            )} />
            
            {/* Patient Routes */}
            {user?.role === 'PATIENT' && (
              <>
                <Route path="/doctors" element={<DoctorDiscovery />} />
                <Route path="/appointments" element={<PatientAppointments />} />
                <Route path="/records" element={<MedicalRecords />} />
              </>
            )}

            {/* Doctor Routes */}
            {user?.role === 'DOCTOR' && (
              <>
                <Route path="/appointments" element={<DoctorPipeline />} />
              </>
            )}

            {/* Admin Routes */}
            {user?.role === 'ADMIN' && (
              <>
                <Route path="/appointments" element={<AdminQueue />} />
                <Route path="/admin" element={<AdminUsers />} />
              </>
            )}
          </Route>
        </Routes>
      </div>
    </Router>
  );
}

export default App;
