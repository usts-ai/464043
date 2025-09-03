import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { notifications } from '../data/mockData';

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [currentTime, setCurrentTime] = useState(new Date());
  
  const unreadNotifications = notifications.filter(notif => !notif.lu).length;
  
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 60000);

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      clearInterval(timer);
    };
  }, []);

  return (
    <motion.header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-amber-700 shadow-lg' : 'bg-amber-800'
      }`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ type: 'spring', stiffness: 100, damping: 20 }}
    >
      <div className="container mx-auto px-4 md:px-6 py-3 flex justify-between items-center">
        <motion.div 
          className="flex items-center"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
        >
          <motion.img 
            src="https://images.unsplash.com/photo-1587248720327-8eb72564be1e?q=80&w=100&auto=format&fit=crop" 
            alt="Les Écoruches" 
            className="h-10 w-10 rounded-full mr-3 object-cover"
            whileHover={{ scale: 1.1, rotate: 5 }}
          />
          <div>
            <h1 className="text-xl font-bold text-white">Les Écoruches</h1>
            <p className="text-xs text-amber-200">Application Apiculteur</p>
          </div>
        </motion.div>
        
        <div className="flex items-center space-x-4">
          <motion.div 
            className="hidden md:block text-white text-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            {currentTime.toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' })}
            <span className="ml-2 text-amber-200">{currentTime.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })}</span>
          </motion.div>
          
          <div className="relative">
            <motion.button 
              className="p-2 rounded-full bg-amber-600 hover:bg-amber-500 text-white relative"
              onClick={() => setShowNotifications(!showNotifications)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                <path d="M10 2a6 6 0 00-6 6v3.586l-.707.707A1 1 0 004 14h12a1 1 0 00.707-1.707L16 11.586V8a6 6 0 00-6-6zM10 18a3 3 0 01-3-3h6a3 3 0 01-3 3z" />
              </svg>
              {unreadNotifications > 0 && (
                <motion.div 
                  className="absolute -top-1 -right-1 bg-red-500 text-white rounded-full w-4 h-4 flex items-center justify-center text-xs"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                >
                  {unreadNotifications}
                </motion.div>
              )}
            </motion.button>
            
            {showNotifications && (
              <motion.div 
                className="absolute right-0 mt-2 w-80 bg-white rounded-lg shadow-xl overflow-hidden z-50"
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ type: 'spring', stiffness: 200, damping: 20 }}
              >
                <div className="p-4 bg-amber-700 text-white font-medium flex justify-between items-center">
                  <h3>Notifications</h3>
                  <span className="text-sm bg-amber-600 px-2 py-1 rounded">{unreadNotifications} non lues</span>
                </div>
                <div className="max-h-80 overflow-y-auto">
                  {notifications.length > 0 ? (
                    notifications.map(notification => (
                      <div 
                        key={notification.id} 
                        className={`p-3 border-b border-gray-100 ${notification.lu ? 'bg-white' : 'bg-amber-50'}`}
                      >
                        <div className="flex items-start">
                          <div className={`w-2 h-2 mt-1.5 rounded-full flex-shrink-0 ${
                            notification.type === 'warning' ? 'bg-orange-500' :
                            notification.type === 'alert' ? 'bg-red-500' :
                            notification.type === 'success' ? 'bg-green-500' : 'bg-blue-500'
                          }`}></div>
                          <div className="ml-3">
                            <h4 className="text-sm font-medium text-gray-900">{notification.titre}</h4>
                            <p className="text-xs text-gray-600 mt-1">{notification.contenu}</p>
                            <p className="text-xs text-gray-400 mt-1">{notification.date}</p>
                          </div>
                        </div>
                      </div>
                    ))
                  ) : (
                    <p className="p-4 text-center text-gray-500">Aucune notification</p>
                  )}
                </div>
                <button className="w-full p-3 bg-amber-100 text-amber-700 text-sm font-medium hover:bg-amber-200 transition-colors">
                  Marquer tout comme lu
                </button>
              </motion.div>
            )}
          </div>
          
          <motion.div 
            className="flex items-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            <motion.img 
              src="https://images.unsplash.com/photo-1605462863863-10d9e47e15ee?q=80&w=100&auto=format&fit=crop" 
              alt="Profil" 
              className="h-8 w-8 rounded-full object-cover border-2 border-amber-400"
              whileHover={{ scale: 1.1 }}
            />
            <span className="ml-2 text-white text-sm hidden md:block">Jean Dupont</span>
          </motion.div>
        </div>
      </div>
    </motion.header>
  );
};

export default Header;
