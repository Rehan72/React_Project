import { Route, Routes, useLocation, Link, Navigate } from "react-router-dom";
import ProtectedRoute from "./ProtectedRoute";
import RouteConstant from "./RouteConstant";

export default function Master() {  
  const location = useLocation();

  return (
    <>
      
      <Routes>
     
      {RouteConstant.map((route) => {
        // create a capitalized local variable for the component so JSX can render it
        const Component = route.element;
        return (
          <Route
            key={route.path}
            path={route.path}
            element={
              <ProtectedRoute>
                <Component />
              </ProtectedRoute>
            }
          />
        );
      })}
      {/* Fallback for undefined routes */}
      <Route
        path="*"
        element={<h1 className="text-center text-warning mt-4">404: Not Found</h1>}
      />
    </Routes>
    </>
  );
}
