import { Navigate } from "react-router-dom";
import Layout from "../common/Layout";

const ProtectedRoute = ({ children }) => {

  const isAuthenticated = false; // Replace with your authentication logic

  if (!isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  return <Layout>{children}</Layout>;
};

export default ProtectedRoute;
