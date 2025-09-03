import React from 'react';
import { motion } from 'framer-motion';

interface StatsCardProps {
  title: string;
  value: string | number;
  icon: React.ReactNode;
  color: string;
  percentChange?: number;
  delay?: number;
}

const StatsCard: React.FC<StatsCardProps> = ({ 
  title, 
  value, 
  icon, 
  color, 
  percentChange, 
  delay = 0 
}) => {
  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: {
        type: 'spring',
        stiffness: 100,
        damping: 12,
        delay
      }
    }
  };

  const isPositiveChange = percentChange && percentChange > 0;
  
  return (
    <motion.div 
      className={`bg-white rounded-xl shadow-md overflow-hidden border-t-4 ${color}`}
      variants={cardVariants}
      initial="hidden"
      animate="visible"
      whileHover={{ y: -5, boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)' }}
      transition={{ duration: 0.2 }}
    >
      <div className="p-5">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-gray-500 text-sm font-medium">{title}</h3>
            <motion.p 
              className="text-2xl font-bold mt-1" 
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: delay + 0.2, type: 'spring' }}
            >
              {value}
            </motion.p>
          </div>
          <div className={`p-3 rounded-full ${color.replace('border-', 'bg-').replace('-500', '-100')}`}>
            {icon}
          </div>
        </div>
        
        {percentChange !== undefined && (
          <div className="mt-3 flex items-center text-xs">
            <span className={`font-medium ${isPositiveChange ? 'text-green-600' : 'text-red-600'}`}>
              {isPositiveChange ? '+' : ''}{percentChange}%
            </span>
            <span className="ml-1 text-gray-500">depuis le mois dernier</span>
          </div>
        )}
      </div>
    </motion.div>
  );
};

export default StatsCard;
