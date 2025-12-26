import React from 'react';
import { motion } from 'framer-motion';
import { HeartPulse, FlaskConical, Users } from 'lucide-react';
import { COLLEGE_IMAGE } from '../constants';

const About: React.FC = () => {
  return (
    <section id="about" className="py-20 relative bg-dark-800/80 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl font-orbitron font-bold mb-6">
              About <span className="text-neon-cyan">DMGMCH</span>
            </h2>
            <p className="text-gray-300 mb-6 leading-relaxed">
              Deben Mahata Government Medical College & Hospital is a beacon of medical excellence. 
              We nurture not just doctors, but holistic healers and allied health professionals who form the backbone of healthcare.
            </p>
            <h2 className="text-4xl font-orbitron font-bold mb-6 text-white">
              Festlia <span className="text-neon-violet">4.0</span>
            </h2>
            <p className="text-gray-300 mb-8 leading-relaxed">
              This year, we embrace the future. Festlia 4.0 is dedicated to the Paramedical and Allied Health Science students, 
              celebrating their precision, dedication, and creativity. It's where the stethoscope meets the spotlight.
            </p>

            <div className="grid grid-cols-3 gap-4">
              <div className="glass-card p-4 rounded-lg text-center">
                <HeartPulse className="w-8 h-8 text-neon-green mx-auto mb-2" />
                <div className="text-2xl font-bold">15+</div>
                <div className="text-xs text-gray-400">Events</div>
              </div>
              <div className="glass-card p-4 rounded-lg text-center">
                <Users className="w-8 h-8 text-neon-blue mx-auto mb-2" />
                <div className="text-2xl font-bold">1000+</div>
                <div className="text-xs text-gray-400">Attendees</div>
              </div>
              <div className="glass-card p-4 rounded-lg text-center">
                <FlaskConical className="w-8 h-8 text-neon-violet mx-auto mb-2" />
                <div className="text-2xl font-bold">2</div>
                <div className="text-xs text-gray-400">Days</div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="absolute inset-0 bg-gradient-to-tr from-neon-cyan to-neon-violet opacity-20 blur-3xl rounded-full" />
            <div className="relative glass-card p-2 rounded-2xl border border-white/10 rotate-3 hover:rotate-0 transition-transform duration-500">
               <img 
                 src={COLLEGE_IMAGE} 
                 alt="College Campus" 
                 className="rounded-xl w-full h-auto object-cover"
               />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;