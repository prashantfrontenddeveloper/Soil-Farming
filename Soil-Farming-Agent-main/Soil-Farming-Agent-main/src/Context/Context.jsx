import { createContext, useState, useEffect } from "react";
import { setupAuthListener, getCurrentUserDetails } from "../services/authService";
import { getAllSoils } from "../services/soilService";
import { getAllDistributors } from "../services/distributorService";
import { logger } from "../utils/logger";

export const Context = createContext();

export const ContextProvider = ({ children }) => {
  const [soilsData, setSoilsData] = useState([]);

  const [DistributorsData, setDistributorsData] = useState([]);

  const [currentUser, setCurrentUser] = useState(null);
  const [userRole, setUserRole] = useState(null); // 🔥 start as null
  const [isAdmin, setIsAdmin] = useState(null);   // 🔥 start as null
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = setupAuthListener(async (user) => {
      setLoading(true);

      if (!user) {
        setCurrentUser(null);
        setUserRole("user");
        setIsAdmin(false);
        setLoading(false);
        logger.info("User logged out");
        return;
      }

      setCurrentUser(user);
      logger.info("User authenticated", { uid: user.uid });

      try {
        const userDetails = await getCurrentUserDetails(user.uid);
        const role = userDetails?.role || "user";

        setUserRole(role);
        setIsAdmin(role === "admin");

        logger.info("User role loaded", { role });
      } catch (error) {
        setUserRole("user");
        setIsAdmin(false);
        logger.warn("Failed to load user role", { error: error.message });
      }

      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  // fetch initial soil and distributor data from firestore
  useEffect(() => {
    const fetchData = async () => {
      try {
        const soils = await getAllSoils();
        const distributors = await getAllDistributors();
        setSoilsData(
          soils.map(s => ({
            id: s.id,
            title: s.title || s.name || '',
            category: s.category || s.type || '',
            description: s.description || s.summary || '',
            imageUrl: s.imageUrl || s.image || ''
          }))
        );
        setDistributorsData(
          distributors.map(d => ({
            id: d.id,
            name: d.name,
            companyName: d.company || d.companyName || '',
            workLocation: d.location || d.workLocation || '',
            phoneNumber: d.phone || d.phoneNumber || '',
            emailAddress: d.email || d.emailAddress || ''
          }))
        );
      } catch (err) {
        logger.error('Failed to load initial data', { error: err.message });
      }
    };

    fetchData();
  }, []);

  return (
    <Context.Provider
      value={{
        soilsData,
        setSoilsData,
        DistributorsData,
        setDistributorsData,
        currentUser,
        userRole,
        isAdmin,
        loading,
      }}
    >
      {children}
    </Context.Provider>
  );
};
