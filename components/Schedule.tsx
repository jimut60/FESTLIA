import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { SCHEDULE } from '../constants';
import { Clock, MapPin } from 'lucide-react';

const Schedule: React.FC = () => {
  const [activeDay, setActiveDay] = useState(0);

  return (
    <section id="schedule" className="py-20 bg-dark-800/80 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-orbitron font-bold">
            Event <span className="text-neon-violet">Timeline</span>
          </h2>
        </div>

        {/* Day Toggles */}
        <div className="flex justify-center space-x-4 mb-12">
          {SCHEDULE.map((day, index) => (
            <button
              key={index}
              onClick={() => setActiveDay(index)}
              className={`px-6 py-3 rounded-full font-bold transition-all duration-300 ${
                activeDay === index
                  ? 'bg-neon-violet text-white shadow-lg shadow-neon-violet/25'
                  : 'bg-white/5 text-gray-400 hover:bg-white/10'
              }`}
            >
              {day.day}
            </button>
          ))}
        </div>

        <div className="max-w-3xl mx-auto relative">
          {/* Vertical Line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-neon-cyan via-neon-violet to-neon-green opacity-30"></div>

          <div className="space-y-12">
            {SCHEDULE[activeDay].events.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className={`flex flex-col md:flex-row items-center ${
                  index % 2 === 0 ? 'md:flex-row-reverse' : ''
                }`}
              >
                <div className="w-full md:w-1/2 p-4">
                  <div className={`glass-card p-6 rounded-xl border-l-4 ${
                      index % 2 === 0 ? 'border-neon-cyan' : 'border-neon-green'
                  }`}>
                    <h3 className="text-xl font-bold text-white mb-2">{item.event}</h3>
                    <div className="flex items-center space-x-4 text-sm text-gray-400">
                      <div className="flex items-center">
                        <Clock className="w-4 h-4 mr-1 text-neon-violet" />
                        {item.time}
                      </div>
                      <div className="flex items-center">
                        <MapPin className="w-4 h-4 mr-1 text-neon-cyan" />
                        {item.location}
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* Dot on Line */}
                <div className="absolute left-4 md:left-1/2 w-4 h-4 rounded-full bg-white border-2 border-neon-violet transform -translate-x-1/2 mt-4 md:mt-0 z-10 shadow-[0_0_10px_rgba(189,0,255,0.8)]"></div>
                
                <div className="w-full md:w-1/2"></div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Schedule;