import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { messages } from '../data/mockData';
import { Message } from '../types';

const MessagesComponent: React.FC = () => {
  const [selectedMessage, setSelectedMessage] = useState<Message | null>(null);
  
  const unreadCount = messages.filter(msg => !msg.lu).length;
  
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

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);
    
    if (date.toDateString() === today.toDateString()) {
      return `Aujourd'hui, ${date.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })}`;
    } else if (date.toDateString() === yesterday.toDateString()) {
      return `Hier, ${date.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })}`;
    } else {
      return date.toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' }) + 
        ` à ${date.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })}`;
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden h-full">
      <div className="p-4 border-b border-gray-100 flex justify-between items-center">
        <div className="flex items-center">
          <h3 className="font-medium text-gray-700">Messagerie</h3>
          {unreadCount > 0 && (
            <motion.span 
              className="ml-2 bg-amber-500 text-white text-xs px-2 py-0.5 rounded-full"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', stiffness: 300, damping: 20 }}
            >
              {unreadCount} non {unreadCount > 1 ? 'lus' : 'lu'}
            </motion.span>
          )}
        </div>
        <button className="text-amber-600 hover:text-amber-700 text-sm font-medium flex items-center">
          Nouveau message
          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 ml-1" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clipRule="evenodd" />
          </svg>
        </button>
      </div>
      
      <div className="overflow-y-auto h-[calc(100%-60px)]" style={{ maxHeight: '450px' }}>
        {messages.length > 0 ? (
          <motion.ul 
            className="divide-y divide-gray-100"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {messages.map((message) => (
              <motion.li 
                key={message.id}
                className={`p-4 hover:bg-amber-50 cursor-pointer ${!message.lu ? 'bg-amber-50' : ''}`}
                variants={itemVariants}
                onClick={() => setSelectedMessage(message)}
              >
                <div className="flex items-start">
                  <div className="flex-shrink-0">
                    <div className="h-10 w-10 rounded-full bg-amber-100 flex items-center justify-center text-amber-700 font-bold">
                      {message.expediteur.split(' ').map(n => n[0]).join('')}
                    </div>
                  </div>
                  <div className="ml-3 flex-1">
                    <div className="flex justify-between">
                      <h4 className={`text-sm font-medium ${!message.lu ? 'text-gray-900' : 'text-gray-600'}`}>
                        {message.expediteur}
                      </h4>
                      <span className="text-xs text-gray-500">{formatDate(message.date)}</span>
                    </div>
                    
                    <p className={`mt-1 text-sm line-clamp-2 ${!message.lu ? 'text-gray-800' : 'text-gray-500'}`}>
                      {message.contenu}
                    </p>
                    
                    {message.media && (
                      <div className="mt-2">
                        <img 
                          src={message.media} 
                          alt="Pièce jointe" 
                          className="h-12 w-20 object-cover rounded-md" 
                        />
                      </div>
                    )}
                    
                    {!message.lu && (
                      <span className="inline-block w-2 h-2 bg-amber-500 rounded-full mt-1"></span>
                    )}
                  </div>
                </div>
              </motion.li>
            ))}
          </motion.ul>
        ) : (
          <div className="text-center py-8">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 mx-auto text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
            <p className="mt-2 text-gray-500">Aucun message</p>
          </div>
        )}
      </div>
      
      {selectedMessage && (
        <motion.div 
          className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setSelectedMessage(null)}
        >
          <motion.div 
            className="bg-white rounded-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto m-4"
            initial={{ scale: 0.9, y: 20 }}
            animate={{ scale: 1, y: 0 }}
            transition={{ type: 'spring', stiffness: 200, damping: 20 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-6 border-b border-gray-100">
              <div className="flex justify-between items-center">
                <div className="flex items-center">
                  <div className="h-10 w-10 rounded-full bg-amber-100 flex items-center justify-center text-amber-700 font-bold">
                    {selectedMessage.expediteur.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div className="ml-3">
                    <h3 className="text-lg font-medium text-gray-800">{selectedMessage.expediteur}</h3>
                    <p className="text-sm text-gray-500">{formatDate(selectedMessage.date)}</p>
                  </div>
                </div>
                <button 
                  onClick={() => setSelectedMessage(null)}
                  className="text-gray-500 hover:text-gray-700"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                  </svg>
                </button>
              </div>
            </div>
            <div className="p-6">
              <p className="text-gray-800">{selectedMessage.contenu}</p>
              
              {selectedMessage.media && (
                <div className="mt-4">
                  <img 
                    src={selectedMessage.media} 
                    alt="Pièce jointe" 
                    className="max-w-full h-auto rounded-md" 
                  />
                </div>
              )}
              
              <div className="mt-6">
                <h4 className="text-sm font-medium text-gray-700 mb-2">Répondre</h4>
                <textarea 
                  className="w-full rounded-lg border border-gray-300 focus:ring-2 focus:ring-amber-500 focus:border-amber-500 p-3 text-sm"
                  placeholder="Écrivez votre réponse ici..."
                  rows={3}
                ></textarea>
                <div className="mt-3 flex justify-between">
                  <div className="flex">
                    <button className="text-gray-500 hover:text-gray-700 p-1">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M8 4a3 3 0 00-3 3v4a5 5 0 0010 0V7a1 1 0 112 0v4a7 7 0 11-14 0V7a5 5 0 0110 0v4a3 3 0 11-6 0V7a1 1 0 012 0v4a1 1 0 102 0V7a3 3 0 00-3-3z" clipRule="evenodd" />
                      </svg>
                    </button>
                    <button className="text-gray-500 hover:text-gray-700 p-1 ml-1">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z" clipRule="evenodd" />
                      </svg>
                    </button>
                    <button className="text-gray-500 hover:text-gray-700 p-1 ml-1">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M7 4a3 3 0 016 0v4a3 3 0 11-6 0V4zm4 10.93A7.001 7.001 0 0017 8a1 1 0 10-2 0A5 5 0 015 8a1 1 0 00-2 0 7.001 7.001 0 006 6.93V17H6a1 1 0 100 2h8a1 1 0 100-2h-3v-2.07z" clipRule="evenodd" />
                      </svg>
                    </button>
                  </div>
                  <button className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-amber-600 hover:bg-amber-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-amber-500">
                    Envoyer
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </div>
  );
};

export default MessagesComponent;
