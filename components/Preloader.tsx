import React from 'react';
import { motion } from 'framer-motion';
import { Activity } from 'lucide-react';

const Preloader: React.FC = () => {
  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-dark-900">
      <div className="relative">
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.5, 1, 0.5],
          }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute inset-0 bg-neon-cyan/20 blur-xl rounded-full"
        />
        <Activity size={64} className="text-neon-cyan relative z-10" />
      </div>
      <motion.div 
        initial={{ width: 0 }}
        animate={{ width: 200 }}
        transition={{ duration: 1.5, ease: "easeInOut" }}
        className="h-1 bg-gradient-to-r from-neon-cyan to-neon-violet mt-8 rounded-full"
      />
      <motion.h1
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="mt-4 text-2xl font-orbitron tracking-widest text-white"
      >
        FESTLIA 4.0
      </motion.h1>
      <p className="text-gray-400 text-sm mt-2 font-mono">Initializing Vitals...</p>
    </div>
  );
};

export default Preloader;