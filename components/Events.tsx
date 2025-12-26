import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { EVENTS } from '../constants';
import { ArrowRight } from 'lucide-react';

const Events: React.FC = () => {
  return (
    <section id="events" className="py-20 bg-dark-900/80 backdrop-blur-sm relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-orbitron font-bold mb-4">
            Main <span className="text-neon-cyan">Events</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            From clinical precision to artistic expression. Explore the lineup.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {EVENTS.map((event, index) => (
            <motion.div
              key={event.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="glass-card rounded-2xl p-6 group relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                {event.icon}
              </div>
              
              <div className="mb-4 inline-flex items-center justify-center w-12 h-12 rounded-lg bg-white/5 group-hover:bg-neon-cyan/20 transition-colors">
                {event.icon}
              </div>

              <div className="mb-2">
                <span className={`text-xs font-bold px-2 py-1 rounded border ${
                    event.category === 'Cultural' ? 'border-neon-violet text-neon-violet' :
                    event.category === 'Medical' ? 'border-neon-cyan text-neon-cyan' :
                    'border-neon-green text-neon-green'
                }`}>
                    {event.category.toUpperCase()}
                </span>
              </div>

              <h3 className="text-xl font-bold mb-2 text-white group-hover:text-neon-cyan transition-colors">
                {event.title}
              </h3>
              <p className="text-gray-400 text-sm mb-4 line-clamp-2">
                {event.description}
              </p>

              <div className="space-y-2 mb-6 text-sm text-gray-500">
                <p>Date: {event.date}</p>
                <p>Time: {event.time}</p>
              </div>

              <Link 
                to="/register" 
                className="inline-flex items-center text-sm font-semibold text-white hover:text-neon-cyan transition-colors"
              >
                Register Event <ArrowRight className="ml-2 w-4 h-4" />
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Events;