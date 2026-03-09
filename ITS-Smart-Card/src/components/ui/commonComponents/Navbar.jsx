import { motion } from "framer-motion";
import {
   Activity,
   Briefcase,
   Clipboard,
   CreditCard,
   Info,
   LayoutGrid,
   Phone,
   UserCircle
} from "lucide-react";
import { NavLink, useLocation } from "react-router-dom";
import { useTheme } from "../../context/Theme-Provider";
import { preText } from "../../utils/Constant";
import Logo from "./Logo";



const Navbar = ({ isSidebarOpen, toggleSidebar,isOpen, setIsOpen }) => {
    const { theme } = useTheme();
  const location = useLocation();


  // Sidebar animation
  const sidebarVariants = {
    open: {
      width: "14rem", // Expanded width
      transition: { type: "spring", stiffness: 90, damping: 10 },
    },
    closed: {
      width: "5rem", // Collapsed width
      transition: { type: "spring", stiffness: 90, damping: 10 },
    },
  };

  // Individual link animation
  const linkVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.3 } },
  };

  // Icon hover animation
  const iconHoverVariants = {
    rest: { scale: 1 },
    hover: { scale: 1.2, rotate: 10, transition: { duration: 0.2 } },
  };

  const menuItems = [
    { name: "Dashboard", path: `${preText}dashboard`, icon: LayoutGrid },
    { name: "ID Cards", path:`${preText}user-cards`, icon: CreditCard },
    { name: "Profile", path: `${preText}profile`, icon: UserCircle },
    { name: "Family Members", path: `${preText}family-members`, icon: Activity },
    { name: "About", path: "/about", icon: Info },
    { name: "Services", path: "/services", icon: Briefcase },
    { name: "Contact", path: "/contact", icon: Phone },
    { name: "Reports", path: "/report", icon: Clipboard },
  ];


  return (
    <motion.aside
      className="min-h-screen bg-[#0E4653]  dark:bg-gray-800 border-r-2 border-r-[#5A919E]"
      variants={sidebarVariants}
      initial="open"
      animate={isOpen ? "open" : "closed"}
    >
      <div className="p-4">
        {/* Toggle Button */}
        <div className="flex items-center justify-between mb-10 rounded-r rounded-rounded">
           <Logo isSidebarOpen={isOpen} />
           
         </div>
        
        

        {/* Navigation */}
        <nav>
          <motion.ul
            className="space-y-4"
            initial="hidden"
            animate="visible"
            transition={{ staggerChildren: 0.2 }}
          >
            {menuItems.map((item, index) => (
              <motion.li key={index} variants={linkVariants}>
                <NavLink
                  to={item.path}
                  className={({ isActive }) =>
                    location.pathname.startsWith(item.path)
                      ? "flex items-center space-x-3 bg-[#5A919E] text-white  rounded-md p-2 transition-all duration-300 dark:bg-gray-700"
                      : "flex items-center space-x-3 text-white  hover:bg-[#497884] hover:text-gray-200 rounded-md p-2 transition-all duration-300"
                  }
                >
                  <motion.div
                    variants={iconHoverVariants}
                    initial="rest"
                    whileHover="hover"
                    className="text-primary"
                  >
                    <item.icon size={20} className="text-white" />
                  </motion.div>
                  {/* Item Name */}
                  <motion.span
                    initial={{ opacity: isOpen ? 1 : 0 }}
                    animate={{ opacity: isOpen ? 1 : 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden whitespace-nowrap"
                  >
                    {isOpen ? item.name : ""}
                  </motion.span>
                </NavLink>
              </motion.li>
            ))}
          </motion.ul>
        </nav>
      </div>
    </motion.aside>
  );
};

export default Navbar;
