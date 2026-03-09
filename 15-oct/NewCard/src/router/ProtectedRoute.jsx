import Layout from "../Layout";
import { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";

const ProtectedRoute = ({ children }) => {


  

  return <Layout>{children}</Layout>;
};



export default ProtectedRoute;
