import { auth } from '../lib/firebase';

// Use Vite env var `VITE_API_BASE_URL` in production/staging; fallback to localhost for dev
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000';

/**
 * Helper function to get the current Firebase Auth token
 */
async function getAuthToken() {
  const user = auth.currentUser;
  if (!user) {
    throw new Error('User is not authenticated');
  }
  return await user.getIdToken();
}

/**
 * Updates a student's profile on the Flask backend
 */
export async function updateProfile(uid: string, profileData: any) {
  try {
    const token = await getAuthToken();
    const response = await fetch(`${API_BASE_URL}/update_profile`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify({ uid, ...profileData }),
    });
    
    if (!response.ok) {
      throw new Error('Network response was not ok');
    }
    return await response.json();
  } catch (error) {
    console.error('Error updating profile:', error);
    throw error;
  }
}

/**
 * Creates a new placement drive
 */
export async function createDrive(driveData: any) {
  try {
    const token = await getAuthToken();
    const response = await fetch(`${API_BASE_URL}/create_drive`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify(driveData),
    });
    
    if (!response.ok) {
      throw new Error('Network response was not ok');
    }
    return await response.json();
  } catch (error) {
    console.error('Error creating drive:', error);
    throw error;
  }
}

/**
 * Logs an error to the backend error_log.txt
 * (Not auth protected in backend to catch login errors)
 */
export async function logErrorToBackend(errorMessage: string) {
  try {
    const timestamp = new Date().toISOString();
    const response = await fetch(`${API_BASE_URL}/log_error`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ error: errorMessage, timestamp }),
    });
    return response.ok;
  } catch (err) {
    console.error('Failed to log error to backend:', err);
    return false;
  }
}

/**
 * Fetches the internships from the backend
 */
export async function fetchInternships() {
  try {
    const response = await fetch(`${API_BASE_URL}/get_internships`);
    if (!response.ok) {
      throw new Error('Failed to fetch internships');
    }
    return await response.json();
  } catch (error) {
    console.error('Error fetching internships:', error);
    throw error;
  }
}
