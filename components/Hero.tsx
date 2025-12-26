import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ChevronRight, Calendar, MapPin, AlertCircle, Play } from 'lucide-react';
import { FEST_DATE } from '../constants';

const Hero: React.FC = () => {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  const [distance, setDistance] = useState(0);

  useEffect(() => {
    // Initial calculation
    const calculateTime = () => {
      const now = new Date().getTime();
      const dist = FEST_DATE.getTime() - now;
      setDistance(dist);

      if (dist < 0) {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
      } else {
        setTimeLeft({
          days: Math.floor(dist / (1000 * 60 * 60 * 24)),
          hours: Math.floor((dist % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
          minutes: Math.floor((dist % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((dist % (1000 * 60)) / 1000),
        });
      }
    };

    calculateTime();
    const timer = setInterval(calculateTime, 1000);

    return () => clearInterval(timer);
  }, []);

  // Determine styling based on urgency
  const getStatus = () => {
    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    
    if (distance <= 0) {
        return { 
            colorClass: 'text-neon-green', 
            borderClass: 'border-neon-green', 
            bgClass: 'bg-neon-green/10',
            label: 'EVENT LIVE', 
            pulse: 'animate-pulse' 
        };
    }
    if (days < 1) {
        return { 
            colorClass: 'text-[#ff2a6d]', 
            borderClass: 'border-[#ff2a6d]', 
            bgClass: 'bg-[#ff2a6d]/10',
            label: 'CRITICAL PROXIMITY', 
            pulse: 'animate-pulse' 
        };
    }
    if (days < 30) {
        return { 
            colorClass: 'text-neon-violet', 
            borderClass: 'border-neon-violet', 
            bgClass: 'bg-neon-violet/10',
            label: 'SEQUENCE INITIATED', 
            pulse: 'animate-pulse-slow' 
        };
    }
    return { 
        colorClass: 'text-neon-cyan', 
        borderClass: 'border-neon-cyan', 
        bgClass: 'bg-neon-cyan/10',
        label: 'SYSTEM STABLE', 
        pulse: '' 
    };
  };

  const status = getStatus();

  const CircleProgress = ({ value, max, label }: { value: number, max: number, label: string }) => {
     const radius = 36;
     const circumference = 2 * Math.PI * radius;
     const strokeDashoffset = circumference - (value / max) * circumference;

     return (
        <div className="flex flex-col items-center mx-2 sm:mx-4 relative group">
            <div className="relative w-24 h-24 sm:w-28 sm:h-28 flex items-center justify-center">
                {/* Glow effect */}
                <div className={`absolute inset-0 rounded-full blur-xl opacity-20 ${status.bgClass.replace('/10', '/30')}`} />
                
                {/* Background Circle */}
                <svg className="absolute top-0 left-0 w-full h-full transform -rotate-90 drop-shadow-lg">
                    <circle
                        cx="50%" cy="50%" r={radius}
                        stroke="currentColor"
                        strokeWidth="6"
                        fill="transparent"
                        className="text-white/5"
                    />
                    {/* Progress Circle */}
                    <circle
                        cx="50%" cy="50%" r={radius}
                        stroke="currentColor"
                        strokeWidth="6"
                        fill="transparent"
                        strokeDasharray={circumference}
                        strokeDashoffset={strokeDashoffset}
                        strokeLinecap="round"
                        className={`${status.colorClass} transition-all duration-1000 ease-out`}
                    />
                </svg>
                <div className={`text-2xl sm:text-3xl font-bold font-orbitron ${status.colorClass} tabular-nums relative z-10`}>
                    {String(value).padStart(2, '0')}
                </div>
            </div>
            <span className="text-xs text-gray-400 uppercase tracking-widest mt-2 font-medium">{label}</span>
        </div>
     );
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center pt-16 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 z-0">
        <div className={`absolute top-1/4 left-1/4 w-96 h-96 ${status.bgClass} opacity-20 rounded-full blur-[100px] animate-pulse-slow transition-colors duration-1000`} />
        <div className={`absolute bottom-1/4 right-1/4 w-96 h-96 ${status.bgClass} opacity-20 rounded-full blur-[100px] animate-pulse-slow delay-1000 transition-colors duration-1000`} />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="inline-block py-1 px-3 rounded-full bg-white/5 border border-white/10 text-neon-green text-sm font-semibold tracking-wider mb-6">
            DMGMCH PRESENTS
          </span>
          <h1 className="text-6xl md:text-8xl font-orbitron font-black text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-200 to-gray-400 mb-4 drop-shadow-[0_0_15px_rgba(255,255,255,0.3)]">
            FESTLIA <span className="text-neon-cyan">4.0</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 font-light max-w-2xl mx-auto mb-8">
            The Ultimate Fusion of Medical Science & Cultural Artistry.
            <br />
            <span className="text-neon-violet font-semibold">Freshers Party & Annual Fest</span>
          </p>
        </motion.div>

        {/* Countdown Section */}
        <div className="flex flex-col items-center mb-12">
            {/* Status Indicator */}
            <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className={`flex items-center gap-2 mb-8 px-4 py-2 rounded-full border ${status.borderClass} ${status.bgClass} backdrop-blur-md ${status.pulse}`}
            >
                <AlertCircle className={`w-4 h-4 ${status.colorClass}`} />
                <span className={`text-xs font-bold tracking-widest ${status.colorClass}`}>
                    STATUS: {status.label}
                </span>
            </motion.div>

            {distance > 0 ? (
                /* Circular Timers */
                <motion.div 
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.4, duration: 0.6 }}
                    className="flex justify-center flex-wrap gap-2 sm:gap-6"
                >
                    <CircleProgress value={timeLeft.days} max={60} label="Days" />
                    <CircleProgress value={timeLeft.hours} max={24} label="Hours" />
                    <CircleProgress value={timeLeft.minutes} max={60} label="Minutes" />
                    <CircleProgress value={timeLeft.seconds} max={60} label="Seconds" />
                </motion.div>
            ) : (
                /* Live Event UI */
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="glass-card p-8 rounded-2xl border border-neon-green/50 flex flex-col items-center"
                >
                    <div className="w-16 h-16 rounded-full bg-neon-green/20 flex items-center justify-center mb-4 animate-pulse">
                        <Play className="w-8 h-8 text-neon-green ml-1" />
                    </div>
                    <h2 className="text-3xl font-orbitron font-bold text-white mb-2">FEST IS LIVE!</h2>
                    <p className="text-gray-400 mb-6">Join us at the Main Auditorium</p>
                    <button onClick={() => document.getElementById('events')?.scrollIntoView({ behavior: 'smooth'})} className="px-6 py-2 bg-neon-green text-black font-bold rounded-full hover:bg-neon-green/80 transition-colors">
                        View Schedule
                    </button>
                </motion.div>
            )}
        </div>

        <motion.div
           initial={{ opacity: 0, y: 20 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ delay: 0.6 }}
           className="flex flex-col sm:flex-row items-center justify-center gap-6"
        >
          <Link 
            to="/register" 
            className="group relative px-8 py-4 bg-neon-cyan text-black font-bold text-lg rounded-full overflow-hidden transition-all hover:scale-105 hover:shadow-[0_0_20px_rgba(0,243,255,0.4)]"
          >
            <span className="relative z-10 flex items-center">
              Register Now <ChevronRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </span>
            <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
          </Link>
          
          <button 
             onClick={() => document.getElementById('events')?.scrollIntoView({ behavior: 'smooth'})}
             className="px-8 py-4 bg-transparent border border-white/20 text-white font-bold text-lg rounded-full hover:bg-white/5 transition-all flex items-center"
          >
            Explore Events
          </button>
        </motion.div>

        <div className="mt-16 flex justify-center gap-8 text-sm text-gray-400">
            <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-neon-violet" />
                <span>Feb 14-15, 2025 • 10:00 AM</span>
            </div>
            <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-neon-cyan" />
                <span>DMGMCH Campus</span>
            </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;