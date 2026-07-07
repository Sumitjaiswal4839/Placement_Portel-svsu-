import React, { Suspense } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import NewsTicker from './components/NewsTicker';
import ProtectedRoute from './components/ProtectedRoute';

// Lazy loaded pages
const HomePage = React.lazy(() => import('./pages/HomePage'));
const TechnologiesPage = React.lazy(() => import('./pages/TechnologiesPage'));
const FacultyLoginPage = React.lazy(() => import('./pages/FacultyLoginPage'));
const StudentLoginPage = React.lazy(() => import('./pages/StudentLoginPage'));
const AdminLoginPage = React.lazy(() => import('./pages/AdminLoginPage'));
const RecruiterLoginPage = React.lazy(() => import('./pages/RecruiterLoginPage'));
const StudentPage = React.lazy(() => import('./pages/StudentPage'));
const AdminPage = React.lazy(() => import('./pages/AdminPage'));
const RecruiterDashboard = React.lazy(() => import('./pages/RecruiterDashboard'));
const FacultyDashboard = React.lazy(() => import('./pages/FacultyDashboard'));
const PreparationPage = React.lazy(() => import('./pages/PreparationPage'));
const OpportunitiesPage = React.lazy(() => import('./pages/OpportunitiesPage'));
const NotFoundPage = React.lazy(() => import('./pages/NotFoundPage'));

function AppContent() {
  const location = useLocation();
  // Hide global navbar on Admin and Faculty portals to prevent overlap
  const isDashboard = location.pathname.includes('-panel') || location.pathname.includes('-dashboard');

  return (
    <>
      <NewsTicker />
      {!isDashboard && <Navbar />}
      <Suspense fallback={<div className="flex h-screen items-center justify-center text-white">Loading...</div>}>
        <Routes>
          <Route path='/' element={<HomePage />} />
          <Route path='/preparation' element={<PreparationPage />} />
          <Route path='/technologies' element={<TechnologiesPage />} />
          <Route path='/opportunities' element={<OpportunitiesPage />} />
          
          {/* Auth routes */}
          <Route path='/faculty' element={<FacultyLoginPage />} />
          <Route path='/student' element={<StudentLoginPage />} />
          <Route path='/admin' element={<AdminLoginPage />} />
          <Route path='/recruiter' element={<RecruiterLoginPage />} />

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
          <Route path='/recruiter-panel' element={
            <ProtectedRoute roleRequired="recruiter">
              <RecruiterDashboard />
            </ProtectedRoute>
          } />
          
          <Route path='*' element={<NotFoundPage />} />
        </Routes>
      </Suspense>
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
