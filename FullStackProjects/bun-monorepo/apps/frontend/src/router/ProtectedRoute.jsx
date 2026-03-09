import { useEffect } from "react";
import { Navigate } from "react-router-dom";
import Layout from "../components/Layout";
import useAuthStore from "../stores/authStore";


const ProtectedRoute = ({ children }) => {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const initialize = useAuthStore((state) => state.initialize);

  useEffect(() => {
    initialize(); // Load user from localStorage
  }, [initialize]);

  if (!isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  return <Layout>{children}</Layout>;
};



export default ProtectedRoute;
