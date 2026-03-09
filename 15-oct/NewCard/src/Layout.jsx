
import React from 'react';


/**
 * The Layout component provides the structure for the entire application.
 * It wraps the content (children) with the Header and Footer.
 */
function Layout({ children }) {
  return (
    <div className="layout-container">
      {/* <Header /> */}
      <main className="main-content">
        {children}
      </main>
      {/* <Footer /> */}
    </div>
  );
}

export default Layout;