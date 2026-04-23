import { createContext, useContext, useEffect, useState } from 'react';
import { 
  onAuthStateChanged, 
  signInWithEmailAndPassword, 
  signOut,
  createUserWithEmailAndPassword
} from 'firebase/auth';
import { doc, getDoc, setDoc, onSnapshot } from 'firebase/firestore';
import { auth, db } from '../lib/firebase';

const AuthContext = createContext();

export function useAuth() {
  return useContext(AuthContext);
}

export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null);
  const [userProfile, setUserProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  // Sign Up with Role
  async function signup(email, password, role = 'student', extraData = {}) {
    const res = await createUserWithEmailAndPassword(auth, email, password);
    const user = res.user;
    
    // Create base user document
    const userDoc = {
      uid: user.uid,
      email: email,
      role: role,
      createdAt: new Date(),
      ...extraData
    };

    await setDoc(doc(db, "users", user.uid), userDoc);
    setUserProfile(userDoc); // Set profile locally for immediate access
    return res;
  }

  function login(email, password) {
    return signInWithEmailAndPassword(auth, email, password);
  }

  function logout() {
    setUserProfile(null);
    return signOut(auth);
  }

  useEffect(() => {
    const unsubscribeAuth = onAuthStateChanged(auth, async (user) => {
      setCurrentUser(user);
      if (user) {
        // Real-time profile listener
        const unsubProfile = onSnapshot(doc(db, "users", user.uid), (docSnap) => {
          if (docSnap.exists()) {
            setUserProfile(docSnap.data());
          }
          setLoading(false);
        });
        return () => unsubProfile();
      } else {
        setUserProfile(null);
        setLoading(false);
      }
    });

    return () => unsubscribeAuth();
  }, []);

  const value = {
    currentUser,
    userProfile,
    login,
    logout,
    signup,
    isAdmin: userProfile?.role === 'admin',
    isFaculty: userProfile?.role === 'faculty',
    isStudent: userProfile?.role === 'student',
    loading
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading ? children : (
        <div className="h-screen w-screen bg-[#05080a] flex items-center justify-center font-black text-emerald-500 uppercase tracking-widest animate-pulse">
           Authenticating System...
        </div>
      )}
    </AuthContext.Provider>
  );
}
