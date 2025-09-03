import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { tasks } from '../data/mockData';
import { ApiculteurTask } from '../types';

const TasksComponent: React.FC = () => {
  const [selectedFilter, setSelectedFilter] = useState('all');
  
  const getPriorityColor = (priorite: string) => {
    switch (priorite) {
      case 'haute':
        return 'bg-orange-500';
      case 'urgente':
        return 'bg-red-500';
      case 'moyenne':
        return 'bg-amber-500';
      case 'basse':
        return 'bg-green-500';
      default:
        return 'bg-gray-500';
    }
  };

  const getPriorityLabel = (priorite: string) => {
    return priorite.charAt(0).toUpperCase() + priorite.slice(1);
  };

  const filters = [
    { id: 'all', label: 'Toutes' },
    { id: 'à faire', label: 'À faire' },
    { id: 'en cours', label: 'En cours' },
    { id: 'terminée', label: 'Terminées' }
  ];

  const filteredTasks = selectedFilter === 'all' 
    ? tasks 
    : tasks.filter(task => task.statut === selectedFilter);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: 'spring', stiffness: 100, damping: 10 }
    }
  };

  const handleTaskStatusChange = (taskId: number) => {
    // In a real app, this would update the task status
    console.log(`Changing status for task ${taskId}`);
  };

  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden">
      <div className="p-4 border-b border-gray-100 flex justify-between items-center">
        <h3 className="font-medium text-gray-700">Tâches à effectuer</h3>
        <button className="text-amber-600 hover:text-amber-700 text-sm font-medium flex items-center">
          Créer une tâche
          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 ml-1" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clipRule="evenodd" />
          </svg>
        </button>
      </div>
      
      <div className="p-4 border-b border-gray-100">
        <div className="flex space-x-2 overflow-x-auto pb-1">
          {filters.map(filter => (
            <button
              key={filter.id}
              className={`px-3 py-1 rounded-full text-sm font-medium transition-colors ${
                selectedFilter === filter.id
                  ? 'bg-amber-500 text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
              onClick={() => setSelectedFilter(filter.id)}
            >
              {filter.label}
            </button>
          ))}
        </div>
      </div>
      
      <div className="p-4">
        {filteredTasks.length > 0 ? (
          <motion.ul 
            className="space-y-3"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {filteredTasks.map((task) => (
              <motion.li 
                key={task.id}
                className="bg-gray-50 rounded-lg p-4 flex items-start"
                variants={itemVariants}
                whileHover={{ scale: 1.01, backgroundColor: 'rgba(245, 158, 11, 0.05)' }}
              >
                <input 
                  type="checkbox" 
                  className="h-5 w-5 rounded border-gray-300 text-amber-600 focus:ring-amber-500 mt-1"
                  checked={task.statut === 'terminée'}
                  onChange={() => handleTaskStatusChange(task.id)}
                />
                <div className="ml-3 flex-1">
                  <div className="flex justify-between items-center">
                    <h4 className={`text-sm font-medium ${
                      task.statut === 'terminée' ? 'text-gray-400 line-through' : 'text-gray-800'
                    }`}>
                      {task.title}
                    </h4>
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                      task.priorite === 'haute' ? 'bg-orange-100 text-orange-800' :
                      task.priorite === 'urgente' ? 'bg-red-100 text-red-800' :
                      task.priorite === 'moyenne' ? 'bg-amber-100 text-amber-800' :
                      'bg-green-100 text-green-800'
                    }`}>
                      <span className={`h-1.5 w-1.5 rounded-full mr-1.5 ${getPriorityColor(task.priorite)}`}></span>
                      {getPriorityLabel(task.priorite)}
                    </span>
                  </div>
                  <p className={`mt-1 text-sm ${
                    task.statut === 'terminée' ? 'text-gray-400' : 'text-gray-600'
                  }`}>
                    {task.description}
                  </p>
                  <div className="mt-2 flex justify-between items-center">
                    <span className="text-xs text-gray-500">
                      Date limite: {new Date(task.dateLimite).toLocaleDateString('fr-FR')}
                    </span>
                    <div className="flex space-x-1">
                      <button className="p-1 text-gray-400 hover:text-amber-600 rounded">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                          <path d="M13.586 3.586a2 2 0 112.828 2.828l-.793.793-2.828-2.828.793-.793zM11.379 5.793L3 14.172V17h2.828l8.38-8.379-2.83-2.828z" />
                        </svg>
                      </button>
                      <button className="p-1 text-gray-400 hover:text-red-600 rounded">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                          <path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
                        </svg>
                      </button>
                    </div>
                  </div>
                </div>
              </motion.li>
            ))}
          </motion.ul>
        ) : (
          <div className="text-center py-8">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 mx-auto text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <p className="mt-2 text-gray-500">Aucune tâche {selectedFilter !== 'all' ? 'dans cette catégorie' : ''}</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default TasksComponent;
