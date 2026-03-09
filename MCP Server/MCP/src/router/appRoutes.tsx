import React from "react";
import { Routes, Route } from "react-router-dom";
import Master from "./Master";
import PageNotFound from "../components/PageNotFound";
import ProtectedRoute from "./ProtectedRoute";
import { ROUTES } from "./routeConstants";

const AppRoutes: React.FC = () => (
  <Routes>
    <Route path={ROUTES.HOME} element={<Master />} />
    <Route path={ROUTES.DASHBOARD} element={
      <ProtectedRoute>
        <div>Dashboard</div>
      </ProtectedRoute>
    } />
    <Route path={ROUTES.SETTINGS} element={
      <ProtectedRoute>
        <div>Settings</div>
      </ProtectedRoute>
    } />
    <Route path="*" element={<PageNotFound />} />
  </Routes>
);

export default AppRoutes;
