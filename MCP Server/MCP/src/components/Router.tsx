import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Layout from "./Layout";
import Master from "./Master";
import PageNotFound from "./PageNotFound";

const AppRouter: React.FC = () => (
  <Router>
    <Layout>
      <Routes>
        <Route path="/" element={<Master />} />
        {/* Add more routes here */}
        <Route path="*" element={<PageNotFound />} />
      </Routes>
    </Layout>
  </Router>
);

export default AppRouter;
