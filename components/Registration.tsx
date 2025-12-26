import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, CheckCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { EVENTS } from '../constants';

const Registration: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate API call
    setTimeout(() => {
      setSubmitted(true);
      window.scrollTo(0,0);
    }, 1000);
  };

  if (submitted) {
    return (
      <div className="min-h-screen pt-20 flex items-center justify-center bg-dark-900/80 backdrop-blur-sm px-4">
        <motion.div 
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="glass-card p-8 rounded-2xl text-center max-w-md w-full"
        >
          <CheckCircle className="w-20 h-20 text-neon-green mx-auto mb-6" />
          <h2 className="text-3xl font-orbitron font-bold text-white mb-2">Registration Successful!</h2>
          <p className="text-gray-400 mb-8">Your entry for Festlia 4.0 has been recorded. Check your email for the ticket ID.</p>
          <Link to="/" className="inline-block px-8 py-3 bg-white/10 hover:bg-white/20 rounded-lg text-white font-bold transition-colors">
            Return Home
          </Link>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-dark-900/80 backdrop-blur-sm pt-24 pb-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        <Link to="/" className="inline-flex items-center text-gray-400 hover:text-white mb-8 transition-colors">
          <ArrowLeft className="w-4 h-4 mr-2" /> Back to Home
        </Link>
        
        <div className="glass-card rounded-2xl p-8 border-t-4 border-neon-cyan">
          <h2 className="text-3xl font-orbitron font-bold text-white mb-2">Participant Registration</h2>
          <p className="text-gray-400 mb-8">Fill in your details to join the grandest medical fest.</p>
          
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Full Name</label>
                <input required type="text" className="w-full bg-dark-800 border border-white/10 rounded-lg p-3 text-white focus:border-neon-cyan focus:ring-1 focus:ring-neon-cyan focus:outline-none" />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Phone Number</label>
                <input required type="tel" className="w-full bg-dark-800 border border-white/10 rounded-lg p-3 text-white focus:border-neon-cyan focus:ring-1 focus:ring-neon-cyan focus:outline-none" />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Course</label>
                <select className="w-full bg-dark-800 border border-white/10 rounded-lg p-3 text-white focus:border-neon-cyan focus:outline-none">
                  <option>Paramedical (DMLT, DRD, etc.)</option>
                  <option>B.Sc Nursing</option>
                  <option>MBBS</option>
                  <option>Other Allied Health Sciences</option>
                </select>
              </div>

               <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Year/Batch</label>
                <input required type="text" placeholder="e.g. 2023-24" className="w-full bg-dark-800 border border-white/10 rounded-lg p-3 text-white focus:border-neon-cyan focus:ring-1 focus:ring-neon-cyan focus:outline-none" />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">College Email ID</label>
              <input required type="email" className="w-full bg-dark-800 border border-white/10 rounded-lg p-3 text-white focus:border-neon-cyan focus:ring-1 focus:ring-neon-cyan focus:outline-none" />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-3">Event Participation (Select all that apply)</label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {EVENTS.map((event) => (
                  <label key={event.id} className="flex items-start p-3 rounded-lg border border-white/10 hover:bg-white/5 cursor-pointer transition-colors">
                    <input type="checkbox" className="mt-1 w-4 h-4 text-neon-cyan rounded border-gray-600 focus:ring-neon-cyan bg-dark-900" />
                    <div className="ml-3">
                      <span className="block text-sm font-medium text-white">{event.title}</span>
                      <span className="block text-xs text-gray-500">{event.category}</span>
                    </div>
                  </label>
                ))}
              </div>
            </div>

            <div className="pt-4">
              <button type="submit" className="w-full py-4 bg-gradient-to-r from-neon-violet to-neon-blue rounded-lg text-white font-bold text-lg uppercase tracking-wider hover:shadow-[0_0_20px_rgba(189,0,255,0.4)] transition-all transform hover:scale-[1.01]">
                Confirm Registration
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Registration;