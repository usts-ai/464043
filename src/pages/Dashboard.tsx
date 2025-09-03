import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Header from '../components/Header';
import Sidebar from '../components/Sidebar';
import StatsCard from '../components/StatsCard';
import ChartComponent from '../components/ChartComponent';
import RuchesList from '../components/RuchesList';
import TasksComponent from '../components/TasksComponent';
import MessagesComponent from '../components/MessagesComponent';
import ResourcesComponent from '../components/ResourcesComponent';
import Footer from '../components/Footer';
import { productionData, santeData } from '../data/mockData';

const Dashboard: React.FC = () => {
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  
  const toggleSidebar = () => {
    setIsSidebarCollapsed(!isSidebarCollapsed);
  };
  
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3
      }
    }
  };
  
  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: {
        type: 'spring',
        stiffness: 100,
        damping: 10
      }
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Header />
      
      <div className="flex flex-1 overflow-hidden">
        <Sidebar isCollapsed={isSidebarCollapsed} toggleCollapse={toggleSidebar} />
        
        <div className={`flex-1 transition-all duration-300 overflow-y-auto pb-6 ${isSidebarCollapsed ? 'pl-20' : 'pl-64'}`}>
          <main className="container mx-auto px-4 sm:px-6 py-8">
            <motion.div
              className="mb-8"
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <h1 className="text-2xl font-semibold text-gray-800">Tableau de bord</h1>
              <p className="text-gray-600 mt-1">
                Bienvenue dans votre espace apiculteur, consultez vos statistiques et l'état de vos ruches
              </p>
            </motion.div>
            
            <motion.div
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8"
              variants={containerVariants}
              initial="hidden"
              animate="visible"
            >
              <motion.div variants={itemVariants}>
                <StatsCard 
                  title="Ruches actives" 
                  value="32" 
                  icon={
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" viewBox="0 0 20 20" fill="currentColor">
                      <path d="M13 7H7v6h6V7z" />
                      <path fillRule="evenodd" d="M7 2a1 1 0 012 0v1h2V2a1 1 0 112 0v1h2a2 2 0 012 2v2h1a1 1 0 110 2h-1v2h1a1 1 0 110 2h-1v2a2 2 0 01-2 2h-2v1a1 1 0 11-2 0v-1H9v1a1 1 0 11-2 0v-1H5a2 2 0 01-2-2v-2H2a1 1 0 110-2h1V9H2a1 1 0 010-2h1V5a2 2 0 012-2h2V2zM5 5h10v10H5V5z" clipRule="evenodd" />
                    </svg>
                  }
                  color="amber" 
                  percentChange={3.8} 
                />
              </motion.div>
              
              <motion.div variants={itemVariants}>
                <StatsCard 
                  title="Production totale" 
                  value="187 kg" 
                  icon={
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M5 2a1 1 0 011 1v1h1a1 1 0 010 2H6v1a1 1 0 01-2 0V6H3a1 1 0 010-2h1V3a1 1 0 011-1zm0 10a1 1 0 011 1v1h1a1 1 0 110 2H6v1a1 1 0 11-2 0v-1H3a1 1 0 110-2h1v-1a1 1 0 011-1zM12 2a1 1 0 01.967.744L14.146 7.2 17.5 9.134a1 1 0 010 1.732l-3.354 1.935-1.18 4.455a1 1 0 01-1.933 0L9.854 12.8 6.5 10.866a1 1 0 010-1.732l3.354-1.935 1.18-4.455A1 1 0 0112 2z" clipRule="evenodd" />
                    </svg>
                  }
                  color="amber" 
                  percentChange={7.2} 
                />
              </motion.div>
              
              <motion.div variants={itemVariants}>
                <StatsCard 
                  title="Santé moyenne" 
                  value="92%" 
                  icon={
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd" />
                    </svg>
                  }
                  color="amber" 
                  percentChange={-1.5} 
                />
              </motion.div>
              
              <motion.div variants={itemVariants}>
                <StatsCard 
                  title="Tâches en attente" 
                  value="12" 
                  icon={
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" viewBox="0 0 20 20" fill="currentColor">
                      <path d="M9 2a1 1 0 000 2h2a1 1 0 100-2H9z" />
                      <path fillRule="evenodd" d="M4 5a2 2 0 012-2 3 3 0 003 3h2a3 3 0 003-3 2 2 0 012 2v11a2 2 0 01-2 2H6a2 2 0 01-2-2V5zm3 4a1 1 0 000 2h.01a1 1 0 100-2H7zm3 0a1 1 0 000 2h3a1 1 0 100-2h-3zm-3 4a1 1 0 100 2h.01a1 1 0 100-2H7zm3 0a1 1 0 100 2h3a1 1 0 100-2h-3z" clipRule="evenodd" />
                    </svg>
                  }
                  color="amber" 
                  percentChange={0} 
                />
              </motion.div>
            </motion.div>
            
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
              <motion.div 
                className="col-span-1 lg:col-span-2 bg-white rounded-xl shadow-md overflow-hidden"
                variants={itemVariants}
                initial="hidden"
                animate="visible"
                transition={{ delay: 0.2 }}
              >
                <div className="p-4 border-b border-gray-100 flex justify-between items-center">
                  <h3 className="font-medium text-gray-700">Production de miel</h3>
                  <div className="flex space-x-2">
                    <button className="px-3 py-1 bg-amber-100 text-amber-800 rounded-md text-sm font-medium">
                      Mensuel
                    </button>
                    <button className="px-3 py-1 bg-gray-100 text-gray-600 hover:bg-amber-50 hover:text-amber-800 rounded-md text-sm font-medium">
                      Annuel
                    </button>
                  </div>
                </div>
                <div className="p-4">
                  <ChartComponent 
                    type="area" 
                    data={productionData}
                    dataKey="production"
                    xAxisKey="mois"
                    stroke="#F59E0B"
                    fill="#FEF3C7"
                  />
                </div>
              </motion.div>
              
              <motion.div 
                className="col-span-1 bg-white rounded-xl shadow-md overflow-hidden"
                variants={itemVariants}
                initial="hidden"
                animate="visible"
                transition={{ delay: 0.3 }}
              >
                <div className="p-4 border-b border-gray-100">
                  <h3 className="font-medium text-gray-700">Santé des colonies</h3>
                </div>
                <div className="p-4">
                  <ChartComponent 
                    type="bar" 
                    data={santeData}
                    dataKey="indice"
                    xAxisKey="mois"
                    stroke="#D97706"
                    fill="#F59E0B"
                  />
                </div>
              </motion.div>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
              <motion.div 
                className="col-span-1"
                variants={itemVariants}
                initial="hidden"
                animate="visible"
                transition={{ delay: 0.4 }}
              >
                <RuchesList />
              </motion.div>
              
              <motion.div 
                className="col-span-1"
                variants={itemVariants}
                initial="hidden"
                animate="visible"
                transition={{ delay: 0.5 }}
              >
                <TasksComponent />
              </motion.div>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <motion.div 
                className="col-span-1"
                variants={itemVariants}
                initial="hidden"
                animate="visible"
                transition={{ delay: 0.6 }}
              >
                <MessagesComponent />
              </motion.div>
              
              <motion.div 
                className="col-span-1"
                variants={itemVariants}
                initial="hidden"
                animate="visible"
                transition={{ delay: 0.7 }}
              >
                <ResourcesComponent />
              </motion.div>
            </div>
          </main>
        </div>
      </div>
      
      <Footer />
    </div>
  );
};

export default Dashboard;
