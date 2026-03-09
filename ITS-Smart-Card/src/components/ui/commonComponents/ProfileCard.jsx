import { motion } from 'framer-motion';
import { useState } from 'react';

// Profile Card component
export function ProfileCard({ itsId, name, imageUrl,onClick,isSelected,jamaatName, mobileNo }) {
  const cardVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0 },
    hover: { scale: 1.05 },
  };
  const handleClick = () => {
   if (onClick) {
     onClick(itsId); // Call onClick if it's passed as a prop
   }
 };

  return (
   <motion.div
      variants={cardVariants}
      initial="hidden"
      animate="visible"
      whileHover="hover"
      // Keeping your original height and style
      style={{ height: '200px' }}
      onClick={() => handleClick(itsId)}
      className={`flex items-center gap-4 p-6 bg-[#ffffff] dark:bg-gray-600 shadow-lg rounded-lg transition-all ${
        isSelected ? 'ring-2 ring-[#0E4653]' : '' // Apply border if selected
      }`}
    >
      {/* Image */}
      <div className="relative">
        <img
          src={imageUrl || '/placeholder.svg?height=48&width=48'} // Fallback image
          alt="Profile Picture"
          className="w-16 h-16 rounded-full object-cover border-2 border-gray-300 transition-all transform hover:rotate-6"
        />
      </div>
      {/* Content */}
      <div className="flex flex-col">
        <div className="text-sm text-[#070707] dark:text-white">ITS ID: {itsId}</div>
        <div className="text-lg font-semibold text-[#000000] dark:text-white mt-1">Name: {name}</div>
        <div className="text-sm text-[#070707] dark:text-white mt-1">Phone No.: {mobileNo}</div>
        <div className="text-sm text-[#070707] dark:text-white mt-1">Jamaat Name: {jamaatName}</div>
      </div>
    </motion.div>
  );
}

// Profile Cards component
export default function ProfileCards({ data, onCardClick }) {
   const [selectedCardId, setSelectedCardId] = useState(null); 
console.log(data,"Profile");

     // Handle card click
  const handleCardClick = (itsId) => {
   if (onCardClick) {
     onCardClick(itsId); // Optional: Call the parent function to pass the selected card ID
     setSelectedCardId(itsId);
   }
 };

 
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
      {data?.mumeens?.map((profile) => {
        {/* const { itsId, firstName,lastName, imageUrl } = profile; // Extracting data from mumeenData
        const fullName = `${firstName} ${lastName}`; */}
        return (
          <ProfileCard 
             key={profile.itsId}
          itsId={profile.itsId}
          name={`${profile.firstName} ${profile.lastName}`}
          imageUrl={profile.photograph}
          jamaatName={profile.jamaatName}
          mobileNo={profile.mobileNo}
          isSelected={profile.itsId === selectedCardId}
          onClick={handleCardClick}
          />
        );
      })}
    </div>
  );
}
