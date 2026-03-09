import { motion } from "framer-motion";
import { ArrowLeft, Bell } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useSelector } from "react-redux";
import { Link } from 'react-router-dom';
import LocalStorageService from "../../services/shared/LocalStorageService";
import ThemeToggle from './Theme-Toggle';
import UserProfile from './UserProfile';

export default function Header({ setIsOpen,isOpen, toggleDropdown }) {
   const { data, loading, error } = useSelector((state) => state.user);

   // Safely access mumeens[0] only if data exists
   // const userData = data?.mumeens?.[0];
    let UserName = "User"; // Default value
   const userData=LocalStorageService.get('userData' )
   if (userData) {
     const { firstName, lastName } = userData[0]; // Extracting data safely
     UserName = `${firstName} ${lastName}`;
   }
  


     const [isSmallScreen, setIsSmallScreen] = useState(false);

     // Check screen size and update state
       useEffect(() => {
         const handleResize = () => {
           const isSmall = window.innerWidth < 768; // Define breakpoint (768px for small screens)
           setIsSmallScreen(isSmall);
           if (isSmall) {
             setIsOpen(false);
           } else{
             setIsOpen(true);
           }
         };
     
         handleResize(); // Run on initial render
         window.addEventListener("resize", handleResize);
         return () => window.removeEventListener("resize", handleResize);
       }, []);

  
   
  return (
   <header className="shadow-md py-6 px-4 bg-[#0E4653] dark:bg-gray-800">
   <div className=" flex justify-between items-center">
   {!isSmallScreen && (
             <button
               onClick={toggleDropdown}
               className="flex items-center justify-center w-8 h-8 bg-[#5A919E] rounded-full shadow-md hover:bg-[#145868] transition-all"
             >
               <motion.div
                 animate={{ rotate: isOpen ? 0 : 180 }}
                 transition={{ duration: 0.3 }}
               >
                 <ArrowLeft size={20} color="#000000" />
               </motion.div>
             </button>
           )}
     <div className='text-white text-2xl'>
       <Link to="/its-smart/dashboard">ITS Smart Card</Link>
     </div>
     
     <div className="flex gap-4">
     
      <ThemeToggle />
     
       
       <div className="flex items-center space-x-4">
       <button className="relative">
            <Bell className="h-6 w-6 text-[#5A919E]  dark:text-yellow-500" />
            <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full"></span>
          </button>
       </div>
       
        <UserProfile UserName={UserName}/>
        
     </div>
    
   </div>
 </header>
  );
}