import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { motion } from 'framer-motion';

const images = [
    'https://picsum.photos/600/400?random=10',
    'https://picsum.photos/600/800?random=11',
    'https://picsum.photos/600/400?random=12',
    'https://picsum.photos/600/600?random=13',
    'https://picsum.photos/600/400?random=14',
    'https://picsum.photos/600/800?random=15',
    'https://picsum.photos/600/400?random=16',
    'https://picsum.photos/600/600?random=17',
];

const Gallery: React.FC = () => {
  return (
    <div className="min-h-screen bg-dark-900/80 backdrop-blur-sm pt-24 pb-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
             <div className="flex items-center justify-between mb-8">
                <Link to="/" className="inline-flex items-center text-gray-400 hover:text-white transition-colors">
                    <ArrowLeft className="w-4 h-4 mr-2" /> Back to Home
                </Link>
                <h1 className="text-3xl font-orbitron font-bold text-white">Flashback <span className="text-neon-green">3.0</span></h1>
            </div>

            <div className="columns-1 md:columns-2 lg:columns-3 gap-4 space-y-4">
                {images.map((src, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1 }}
                        className="break-inside-avoid relative group rounded-xl overflow-hidden"
                    >
                        <img src={src} alt={`Gallery ${index}`} className="w-full h-auto rounded-xl hover:scale-110 transition-transform duration-700" />
                        <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                            <span className="text-neon-cyan font-orbitron font-bold">Festlia 3.0</span>
                        </div>
                    </motion.div>
                ))}
            </div>
        </div>
    </div>
  );
};

export default Gallery;