import { useState } from "react";
import Footer from "./Footer";
import Header from "./Header";
import Navbar from "./Navbar";

export default function Layout({ children }) {
   const [isOpen, setIsOpen] = useState(true);

   const toggleDropdown = () => {
      setIsOpen((prev) => !prev);
    };

  return (
    <>
      <div className="flex min-h-screen">
      {/* Navbar */}
      <Navbar isOpen={isOpen} toggleDropdown={toggleDropdown} setIsOpen={setIsOpen}/>

      {/* Main Content */}
      <main
        className={'transition-all duration-300 bg-app_background_image bg-[#5A919E] dark:bg-gray-900 w-full flex-1'}
      >
        <Header isOpen={isOpen} setIsOpen={setIsOpen} toggleDropdown={toggleDropdown}/>
        <div className="p-8">{children}</div>
      </main>
       
    </div>
    {/* Footer */}
    <Footer />
    </>
    
  );
}
