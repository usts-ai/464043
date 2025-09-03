import React, { useState } from 'react';
import { motion } from 'framer-motion';

const Sidebar: React.FC = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isCollapsed, setIsCollapsed] = useState(false);

  const menuItems = [
    { id: 'dashboard', label: 'Tableau de bord', icon: 'grid' },
    { id: 'ruches', label: 'Mes Ruches', icon: 'home' },
    { id: 'visites', label: 'Fiches Visite', icon: 'clipboard' },
    { id: 'taches', label: 'Tâches', icon: 'check-square' },
    { id: 'messages', label: 'Messagerie', icon: 'message-circle' },
    { id: 'resources', label: 'Ressources', icon: 'book-open' },
    { id: 'parametres', label: 'Paramètres', icon: 'settings' }
  ];

  const svgIcons = {
    'grid': (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
        <path d="M5 3a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2V5a2 2 0 00-2-2H5zM5 11a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2v-2a2 2 0 00-2-2H5zM11 5a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V5zM11 13a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
      </svg>
    ),
    'home': (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
        <path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z" />
      </svg>
    ),
    'clipboard': (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
        <path d="M9 2a1 1 0 000 2h2a1 1 0 100-2H9z" />
        <path fillRule="evenodd" d="M4 5a2 2 0 012-2 3 3 0 003 3h2a3 3 0 003-3 2 2 0 012 2v11a2 2 0 01-2 2H6a2 2 0 01-2-2V5zm3 4a1 1 0 000 2h.01a1 1 0 100-2H7zm3 0a1 1 0 000 2h3a1 1 0 100-2h-3zm-3 4a1 1 0 100 2h.01a1 1 0 100-2H7zm3 0a1 1 0 100 2h3a1 1 0 100-2h-3z" clipRule="evenodd" />
      </svg>
    ),
    'check-square': (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
      </svg>
    ),
    'message-circle': (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M18 10c0 3.866-3.582 7-8 7a8.841 8.841 0 01-4.083-.98L2 17l1.338-3.123C2.493 12.767 2 11.434 2 10c0-3.866 3.582-7 8-7s8 3.134 8 7zM7 9H5v2h2V9zm8 0h-2v2h2V9zM9 9h2v2H9V9z" clipRule="evenodd" />
      </svg>
    ),
    'book-open': (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
        <path d="M9 4.804A7.968 7.968 0 005.5 4c-1.255 0-2.443.29-3.5.804v10A7.969 7.969 0 015.5 14c1.669 0 3.218.51 4.5 1.385A7.962 7.962 0 0114.5 14c1.255 0 2.443.29 3.5.804v-10A7.968 7.968 0 0014.5 4c-1.255 0-2.443.29-3.5.804V12a1 1 0 11-2 0V4.804z" />
      </svg>
    ),
    'settings': (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M11.49 3.17c-.38-1.56-2.6-1.56-2.98 0a1.532 1.532 0 01-2.286.948c-1.372-.836-2.942.734-2.106 2.106.54.886.061 2.042-.947 2.287-1.561.379-1.561 2.6 0 2.978a1.532 1.532 0 01.947 2.287c-.836 1.372.734 2.942 2.106 2.106a1.532 1.532 0 012.287.947c.379 1.561 2.6 1.561 2.978 0a1.533 1.533 0 012.287-.947c1.372.836 2.942-.734 2.106-2.106a1.533 1.533 0 01.947-2.287c1.561-.379 1.561-2.6 0-2.978a1.532 1.532 0 01-.947-2.287c.836-1.372-.734-2.942-2.106-2.106a1.532 1.532 0 01-2.287-.947zM10 13a3 3 0 100-6 3 3 0 000 6z" clipRule="evenodd" />
      </svg>
    )
  };

  const sidebarVariants = {
    open: {
      width: '240px',
      transition: { duration: 0.3 }
    },
    closed: {
      width: '70px',
      transition: { duration: 0.3 }
    }
  };

  const textVariants = {
    visible: {
      opacity: 1,
      x: 0,
      display: 'block',
      transition: { duration: 0.2 }
    },
    hidden: {
      opacity: 0,
      x: -10,
      transitionEnd: {
        display: 'none'
      },
      transition: { duration: 0.2 }
    }
  };

  return (
    <motion.aside
      className="fixed left-0 top-16 h-screen bg-amber-800 z-40"
      variants={sidebarVariants}
      animate={isCollapsed ? 'closed' : 'open'}
      initial="open"
    >
      <motion.div 
        className="absolute -right-3 top-5 bg-white rounded-full shadow-md p-1 cursor-pointer z-50"
        whileHover={{ scale: 1.1 }}
        onClick={() => setIsCollapsed(!isCollapsed)}
      >
        <svg xmlns="http://www.w3.org/2000/svg" className={`h-4 w-4 text-amber-800 transform ${isCollapsed ? 'rotate-180' : ''}`} viewBox="0 0 20 20" fill="currentColor">
          <path fillRule="evenodd" d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z" clipRule="evenodd" />
        </svg>
      </motion.div>
      
      <div className="py-4 overflow-y-auto h-full">
        <ul className="space-y-2 px-3">
          {menuItems.map((item) => (
            <motion.li
              key={item.id}
              whileHover={{ scale: 1.03, backgroundColor: 'rgba(255, 255, 255, 0.1)' }}
              className={`rounded-lg overflow-hidden ${activeTab === item.id ? 'bg-amber-700' : ''}`}
            >
              <button
                className={`flex items-center w-full p-2 rounded-lg text-white hover:bg-amber-700 transition-colors ${
                  isCollapsed ? 'justify-center' : ''
                }`}
                onClick={() => setActiveTab(item.id)}
              >
                <div className="flex-shrink-0">
                  {svgIcons[item.icon as keyof typeof svgIcons]}
                </div>
                <motion.span
                  className="ml-3 whitespace-nowrap"
                  variants={textVariants}
                  animate={isCollapsed ? 'hidden' : 'visible'}
                >
                  {item.label}
                </motion.span>
                {!isCollapsed && activeTab === item.id && (
                  <motion.div 
                    className="ml-auto rounded-full w-1.5 h-1.5 bg-amber-200" 
                    layoutId="activeIndicator"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                  />
                )}
              </button>
            </motion.li>
          ))}
        </ul>
        
        <motion.div 
          className="mt-auto px-3 py-4"
          animate={isCollapsed ? { opacity: 0 } : { opacity: 1 }}
        >
          {!isCollapsed && (
            <div className="mt-4 bg-amber-700 rounded-lg p-3">
              <h3 className="text-sm font-medium text-white">Aide</h3>
              <p className="mt-1 text-xs text-amber-200">Besoin d'assistance avec l'application?</p>
              <button className="mt-2 w-full bg-amber-600 hover:bg-amber-500 text-white text-xs py-1 px-2 rounded transition-colors">
                Centre d'assistance
              </button>
            </div>
          )}
        </motion.div>
      </div>
    </motion.aside>
  );
};

export default Sidebar;
