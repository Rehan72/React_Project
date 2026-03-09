import React, { useState } from "react";
import Header from "./Header";
import Sidebar from "./Sidebar";
import Footer from "./Footer";
import useUIStore from "../stores/uiStore";

function Layout({ children }) {
  const [isOpen, setIsOpen] = useState(false); // Start closed on mobile
  const { sidebarCollapsed } = useUIStore();

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <Header setIsOpen={setIsOpen} isOpen={isOpen} />
      
      <div className="flex min-h-screen pt-14">
        {/* Sidebar - Desktop */}
        <div className="hidden lg:block">
          <div className="fixed top-14 left-0 h-[calc(100vh-56px)] z-40">
            <Sidebar isOpen={true} setIsOpen={setIsOpen} />
          </div>
        </div>

        {/* Mobile Sidebar Overlay */}
        {isOpen && (
          <div className="lg:hidden fixed inset-0 z-50">
            <div 
              className="absolute inset-0 bg-black/20 backdrop-blur-sm"
              onClick={() => setIsOpen(false)}
            />
            <div className="absolute left-0 top-0 h-full">
              <Sidebar isOpen={isOpen} setIsOpen={setIsOpen} />
            </div>
          </div>
        )}

        {/* Main Content */}
        <main className={`flex-1 w-full transition-all duration-300 ${sidebarCollapsed ? 'lg:pl-20' : 'lg:pl-64'}`}>
          <div className="px-4 lg:px-6 py-6">
            {/* Content Container */}
            <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-sm rounded-2xl p-4 lg:p-6 min-h-[calc(100vh-180px)]">
              {children}
            </div>
          </div>
          
          {/* Footer */}
          <div className="px-4 lg:px-6 pb-6">
            <Footer />
          </div>
        </main>
      </div>
    </div>
  );
}

export default Layout;