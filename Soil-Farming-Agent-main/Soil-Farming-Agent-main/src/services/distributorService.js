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
 * Add a new distributor post (Admin only)
 */
export const addDistributorPost = async (distributorData, adminId) => {
  try {
    const docRef = await addDoc(collection(db, 'distributors'), {
      ...distributorData,
      adminId,
      createdAt: new Date(),
      updatedAt: new Date(),
      views: 0,
      isVerified: false
    });

    logger.logDistributorAction('POST_CREATED', {
      distributorId: docRef.id,
      name: distributorData.name,
      adminId
    });

    return { success: true, distributorId: docRef.id };
  } catch (error) {
    logger.error('Failed to create distributor post', { error: error.message });
    throw error;
  }
};

/**
 * Get all distributor posts
 */
export const getAllDistributors = async () => {
  try {
    const distributorsCollection = collection(db, 'distributors');
    const q = query(distributorsCollection, orderBy('createdAt', 'desc'));
    const querySnapshot = await getDocs(q);

    const distributors = [];
    querySnapshot.forEach((doc) => {
      distributors.push({ id: doc.id, ...doc.data() });
    });

    logger.info('Fetched all distributors', { count: distributors.length });
    return distributors;
  } catch (error) {
    logger.error('Failed to fetch distributors', { error: error.message });
    throw error;
  }
};

/**
 * Get distributor by ID
 */
export const getDistributorById = async (distributorId) => {
  try {
    const distributorRef = doc(db, 'distributors', distributorId);
    const distributorDoc = await getDocs(query(collection(db, 'distributors'), where('__name__', '==', distributorId)));

    if (!distributorDoc.empty) {
      return { id: distributorId, ...distributorDoc.docs[0].data() };
    }
    return null;
  } catch (error) {
    logger.error('Failed to fetch distributor', { error: error.message });
    throw error;
  }
};

/**
 * Update distributor post (Admin only)
 */
export const updateDistributorPost = async (distributorId, updatedData) => {
  try {
    const distributorRef = doc(db, 'distributors', distributorId);
    await updateDoc(distributorRef, {
      ...updatedData,
      updatedAt: new Date()
    });

    logger.logDistributorAction('POST_UPDATED', { distributorId });
    return { success: true };
  } catch (error) {
    logger.error('Failed to update distributor post', { error: error.message });
    throw error;
  }
};

/**
 * Delete distributor post (Admin only)
 */
export const deleteDistributorPost = async (distributorId) => {
  try {
    await deleteDoc(doc(db, 'distributors', distributorId));
    logger.logDistributorAction('POST_DELETED', { distributorId });
    return { success: true };
  } catch (error) {
    logger.error('Failed to delete distributor post', { error: error.message });
    throw error;
  }
};

/**
 * Verify distributor (Admin only)
 */
export const verifyDistributor = async (distributorId) => {
  try {
    const distributorRef = doc(db, 'distributors', distributorId);
    await updateDoc(distributorRef, {
      isVerified: true,
      verifiedAt: new Date(),
      updatedAt: new Date()
    });

    logger.logDistributorAction('VERIFIED', { distributorId });
    return { success: true };
  } catch (error) {
    logger.error('Failed to verify distributor', { error: error.message });
    throw error;
  }
};

/**
 * Increment distributor view count
 */
export const incrementDistributorViews = async (distributorId) => {
  try {
    const distributorRef = doc(db, 'distributors', distributorId);
    const distributorSnapshot = await getDocs(query(collection(db, 'distributors'), where('__name__', '==', distributorId)));

    if (!distributorSnapshot.empty) {
      const currentViews = distributorSnapshot.docs[0].data().views || 0;
      await updateDoc(distributorRef, { views: currentViews + 1 });
    }
  } catch (error) {
    logger.error('Failed to increment distributor views', { error: error.message });
  }
};

/**
 * Search distributors by location
 */
export const searchDistributorsByLocation = async (location) => {
  try {
    const distributorsCollection = collection(db, 'distributors');
    const q = query(distributorsCollection, where('location', '==', location));
    const querySnapshot = await getDocs(q);

    const distributors = [];
    querySnapshot.forEach((doc) => {
      distributors.push({ id: doc.id, ...doc.data() });
    });

    logger.info('Searched distributors', { location, count: distributors.length });
    return distributors;
  } catch (error) {
    logger.error('Failed to search distributors', { error: error.message });
    throw error;
  }
};
