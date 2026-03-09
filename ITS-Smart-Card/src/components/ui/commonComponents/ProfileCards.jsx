import { motion } from 'framer-motion';
import { cn } from '../../lib/utils';
import Carousel from '../ui/carousel';

// Profile Card component (unchanged)
export function ProfileCard({ itsId, name, imageUrl, onClick }) {
  const cardVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0 },
    hover: { scale: 1.05 },
  };

  return (
    <motion.div
      variants={cardVariants}
      initial="hidden"
      animate="visible"
      whileHover="hover"
      className="flex items-center gap-4 p-6 bg-[#ffffff] dark:bg-gray-600 shadow-lg rounded-lg transition-all"
      style={{ height: '200px' }}
      onClick={() => onClick(itsId)}
    >
      <div className="relative">
        <img
          src={imageUrl || '/placeholder.svg?height=48&width=48'}
          alt="Profile Picture"
          className="w-16 h-16 rounded-full object-cover border-2 border-gray-300 transition-all transform hover:rotate-6"
        />
      </div>
      <div>
        <div className="text-sm text-[#070707] dark:text-white">ITS ID: {itsId}</div>
        <div className="text-lg font-semibold text-[#000000] dark:text-white mt-1">{name}</div>
      </div>
    </motion.div>
  );
}

// Profile Cards component (modified to use react-carousel)
export default function ProfileCards({ data, onCardClick }) {
  return (
    <div className="mb-8">
      <Carousel
        className={cn(
          "flex gap-4 overflow-x-auto snap-x snap-mandatory",
          "scrollbar-hide"
        )}
      >
        {data?.map((profile) => {
          const { itsId, firstName, lastName, imageUrl } = profile.mumeenData;
          const fullName = `${firstName} ${lastName}`;
          return (
            <div key={itsId} className="snap-start w-64">
              <ProfileCard
                itsId={itsId}
                name={fullName}
                imageUrl={imageUrl || '/placeholder.svg?height=48&width=48'}
                onClick={onCardClick}
              />
            </div>
          );
        })}
      </Carousel>
    </div>
  );
}
