import { 
  collection, 
  addDoc, 
  getDocs, 
  updateDoc, 
  deleteDoc, 
  doc,
  query,
  where,
  orderBy
} from 'firebase/firestore';
import { db } from '../config/firebase';
import { logger } from '../utils/logger';

/**
 * Add a new soil post (Admin only)
 */
export const addSoilPost = async (soilData, adminId) => {
  try {
    const docRef = await addDoc(collection(db, 'soils'), {
      ...soilData,
      adminId,
      createdAt: new Date(),
      updatedAt: new Date(),
      views: 0
    });

    logger.logSoilAction('POST_CREATED', {
      soilId: docRef.id,
      name: soilData.name,
      adminId
    });

    return { success: true, soilId: docRef.id };
  } catch (error) {
    logger.error('Failed to create soil post', { error: error.message });
    throw error;
  }
};

/**
 * Get all soil posts
 */
export const getAllSoils = async () => {
  try {
    const soilsCollection = collection(db, 'soils');
    const q = query(soilsCollection, orderBy('createdAt', 'desc'));
    const querySnapshot = await getDocs(q);

    const soils = [];
    querySnapshot.forEach((doc) => {
      soils.push({ id: doc.id, ...doc.data() });
    });

    logger.info('Fetched all soils', { count: soils.length });
    return soils;
  } catch (error) {
    logger.error('Failed to fetch soils', { error: error.message });
    throw error;
  }
};

/**
 * Get soil by ID
 */
export const getSoilById = async (soilId) => {
  try {
    const soilDoc = await doc(db, 'soils', soilId);
    const soilSnapshot = await getDocs(query(collection(db, 'soils'), where('__name__', '==', soilId)));

    if (!soilSnapshot.empty) {
      return { id: soilId, ...soilSnapshot.docs[0].data() };
    }
    return null;
  } catch (error) {
    logger.error('Failed to fetch soil', { error: error.message });
    throw error;
  }
};

/**
 * Update soil post (Admin only)
 */
export const updateSoilPost = async (soilId, updatedData) => {
  try {
    const soilRef = doc(db, 'soils', soilId);
    await updateDoc(soilRef, {
      ...updatedData,
      updatedAt: new Date()
    });

    logger.logSoilAction('POST_UPDATED', { soilId });
    return { success: true };
  } catch (error) {
    logger.error('Failed to update soil post', { error: error.message });
    throw error;
  }
};

/**
 * Delete soil post (Admin only)
 */
export const deleteSoilPost = async (soilId) => {
  try {
    await deleteDoc(doc(db, 'soils', soilId));
    logger.logSoilAction('POST_DELETED', { soilId });
    return { success: true };
  } catch (error) {
    logger.error('Failed to delete soil post', { error: error.message });
    throw error;
  }
};

/**
 * Increment soil view count
 */
export const incrementSoilViews = async (soilId) => {
  try {
    const soilRef = doc(db, 'soils', soilId);
    const soilSnapshot = await getDocs(query(collection(db, 'soils'), where('__name__', '==', soilId)));

    if (!soilSnapshot.empty) {
      const currentViews = soilSnapshot.docs[0].data().views || 0;
      await updateDoc(soilRef, { views: currentViews + 1 });
    }
  } catch (error) {
    logger.error('Failed to increment soil views', { error: error.message });
  }
};

/**
 * Search soils by type
 */
export const searchSoilsByType = async (soilType) => {
  try {
    const soilsCollection = collection(db, 'soils');
    const q = query(soilsCollection, where('type', '==', soilType));
    const querySnapshot = await getDocs(q);

    const soils = [];
    querySnapshot.forEach((doc) => {
      soils.push({ id: doc.id, ...doc.data() });
    });

    logger.info('Searched soils', { type: soilType, count: soils.length });
    return soils;
  } catch (error) {
    logger.error('Failed to search soils', { error: error.message });
    throw error;
  }
};
