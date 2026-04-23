import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import HomePage from './pages/HomePage';
import TechnologiesPage from './pages/TechnologiesPage';
import FacultyLoginPage from './pages/FacultyLoginPage';
import StudentLoginPage from './pages/StudentLoginPage';
import AdminLoginPage from './pages/AdminLoginPage';
import StudentPage from './pages/StudentPage';
import AdminPage from './pages/AdminPage';
import FacultyDashboard from './pages/FacultyDashboard';
import PreparationPage from './pages/PreparationPage';
import NotFoundPage from './pages/NotFoundPage';
import NewsTicker from './components/NewsTicker';
import ProtectedRoute from './components/ProtectedRoute';

function AppContent() {
  const location = useLocation();
  // Hide global navbar on Admin and Faculty portals to prevent overlap
  const isDashboard = location.pathname.includes('-panel') || location.pathname.includes('-dashboard');

  return (
    <>
      <NewsTicker />
      {!isDashboard && <Navbar />}
      <Routes>
        <Route path='/' element={<HomePage />} />
        <Route path='/preparation' element={<PreparationPage />} />
        <Route path='/technologies' element={<TechnologiesPage />} />
        
        {/* Auth routes */}
        <Route path='/faculty' element={<FacultyLoginPage />} />
        <Route path='/student' element={<StudentLoginPage />} />
        <Route path='/admin' element={<AdminLoginPage />} />

        {/* Dashboards (Protected) */}
        <Route path='/faculty-panel' element={
          <ProtectedRoute roleRequired="faculty">
            <FacultyDashboard />
          </ProtectedRoute>
        } />
        <Route path='/student-dashboard' element={
          <ProtectedRoute roleRequired="student">
            <StudentPage />
          </ProtectedRoute>
        } />
        <Route path='/admin-panel' element={
          <ProtectedRoute roleRequired="admin">
            <AdminPage />
          </ProtectedRoute>
        } />
        
        <Route path='*' element={<NotFoundPage />} />
      </Routes>
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}
