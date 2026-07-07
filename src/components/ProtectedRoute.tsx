import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function ProtectedRoute({ children, roleRequired }) {
  const { currentUser, userProfile, isAdmin, isFaculty, isStudent, loading } = useAuth();
  const location = useLocation();

  if (loading) return null; // Wait for auth provider to finish

  if (!currentUser) {
    // If not logged in, redirect to respective login pages
    if (roleRequired === 'admin') return <Navigate to="/admin" state={{ from: location }} />;
    if (roleRequired === 'faculty') return <Navigate to="/faculty" state={{ from: location }} />;
    return <Navigate to="/student" state={{ from: location }} />;
  }

  // Check roles based on userProfile from Firestore
  if (roleRequired === 'admin' && !isAdmin) {
    console.warn("Restricted Access: Non-Admin attempt.");
    return <Navigate to="/" />;
  }

  if (roleRequired === 'faculty' && !isFaculty) {
    console.warn("Restricted Access: Non-Faculty attempt.");
    return <Navigate to="/" />;
  }

  if (roleRequired === 'student' && !isStudent) {
    console.warn("Restricted Access: User is not a verified Student.");
    return <Navigate to="/student" />;
  }

  return children;
}
