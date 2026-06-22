import { 
  createUserWithEmailAndPassword, 
  signInWithEmailAndPassword, 
  signOut,
  onAuthStateChanged
} from 'firebase/auth';
import { 
  collection, 
  // Use setDoc to save user doc with uid as key
  setDoc,
  getDocs, 
  query, 
  where, 
  doc, 
  getDoc,
  updateDoc 
} from 'firebase/firestore';
import { auth, db } from '../config/firebase';
import { logger } from '../utils/logger';

/**
 * Register a new user with email and password
 */
export const registerUser = async (email, password, userData) => {
  try {
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    const user = userCredential.user;

    // Save user details to Firestore using UID as document id
    const userDataToSave = {
      uid: user.uid,
      email: user.email,
      fullName: userData.fullName || '',
      phone: userData.phone || '',
      role: userData.role || 'user', // 'user' or 'admin'
      createdAt: new Date(),
      updatedAt: new Date()
    };
    
    await setDoc(doc(db, 'users', user.uid), userDataToSave);
    
    logger.logAuth('REGISTER_SUCCESS', user.uid, { email, role: userData.role });
    logger.info('User registered with role', { role: userData.role, uid: user.uid });
    return { success: true, user };
  } catch (error) {
    logger.error('Registration failed', { error: error.message });
    throw error;
  }
};

/**
 * Login user with email and password
 */
export const loginUser = async (email, password) => {
  try {
    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    const user = userCredential.user;

    // Fetch user role from Firestore using uid as document ID
    let userRole = 'user';
    try {
      const userDocRef = doc(db, 'users', user.uid);
      const userDocSnapshot = await getDoc(userDocRef);
      
      if (userDocSnapshot.exists()) {
        userRole = userDocSnapshot.data().role || 'user';
        logger.info('User role fetched from Firestore', { role: userRole, uid: user.uid });
      } else {
        logger.warn('User document not found in Firestore', { uid: user.uid });
      }
    } catch (error) {
      // If we can't fetch user details, log it but continue with default role
      logger.warn('Could not fetch user role, defaulting to user', { error: error.message });
    }

    logger.logAuth('LOGIN_SUCCESS', user.uid, { email, role: userRole });
    return { success: true, user, role: userRole };
  } catch (error) {
    logger.error('Login failed', { error: error.message });
    throw error;
  }
};

/**
 * Logout user
 */
export const logoutUser = async () => {
  try {
    await signOut(auth);
    logger.info('User logged out successfully');
    return { success: true };
  } catch (error) {
    logger.error('Logout failed', { error: error.message });
    throw error;
  }
};

/**
 * Get current user details from Firestore
 */
export const getCurrentUserDetails = async (uid) => {
  try {
    const userDocRef = doc(db, 'users', uid);
    const userDocSnapshot = await getDoc(userDocRef);

    if (userDocSnapshot.exists()) {
      return userDocSnapshot.data();
    }
    return null;
  } catch (error) {
    logger.error('Failed to fetch user details', { error: error.message });
    throw error;
  }
};

/**
 * Update user role (admin only)
 */
export const updateUserRole = async (userId, newRole) => {
  try {
    const userDocRef = doc(db, 'users', userId);
    await updateDoc(userDocRef, {
      role: newRole,
      updatedAt: new Date()
    });
    logger.info('User role updated', { userId, newRole });
    return { success: true };
  } catch (error) {
    logger.error('Failed to update user role', { error: error.message });
    throw error;
  }
};

/**
 * Monitor auth state changes
 */
export const setupAuthListener = (callback) => {
  return onAuthStateChanged(auth, (user) => {
    callback(user);
  });
};
