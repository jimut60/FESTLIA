import React from 'react';
import { Mail, Phone, MapPin, Facebook, Instagram, Twitter } from 'lucide-react';

const Contact: React.FC = () => {
  return (
    <>
      <section id="contact" className="py-20 bg-dark-800/80 backdrop-blur-sm relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <h2 className="text-4xl font-orbitron font-bold mb-6">
                Get in <span className="text-neon-blue">Touch</span>
              </h2>
              <p className="text-gray-400 mb-8">
                Have questions about Festlia 4.0? Reach out to the student council or visit our campus.
              </p>

              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="p-3 bg-white/5 rounded-lg text-neon-cyan">
                    <MapPin />
                  </div>
                  <div>
                    <h4 className="text-white font-bold">Location</h4>
                    <p className="text-gray-400 text-sm">Deben Mahata Govt Medical College,<br/>Hatuara, Purulia, West Bengal</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                   <div className="p-3 bg-white/5 rounded-lg text-neon-violet">
                    <Mail />
                  </div>
                  <div>
                    <h4 className="text-white font-bold">Email</h4>
                    <p className="text-gray-400 text-sm">contact@festlia-dmgmch.in</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                   <div className="p-3 bg-white/5 rounded-lg text-neon-green">
                    <Phone />
                  </div>
                  <div>
                    <h4 className="text-white font-bold">Phone</h4>
                    <p className="text-gray-400 text-sm">+91 98765 43210</p>
                  </div>
                </div>
              </div>

              <div className="mt-8 flex space-x-4">
                 <a href="#" className="p-2 bg-white/5 rounded-full hover:bg-neon-blue hover:text-white transition-colors"><Facebook size={20}/></a>
                 <a href="#" className="p-2 bg-white/5 rounded-full hover:bg-neon-violet hover:text-white transition-colors"><Instagram size={20}/></a>
                 <a href="#" className="p-2 bg-white/5 rounded-full hover:bg-neon-cyan hover:text-black transition-colors"><Twitter size={20}/></a>
              </div>
            </div>

            <div className="glass-card p-8 rounded-2xl">
              <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-1">Your Name</label>
                  <input type="text" className="w-full bg-dark-900 border border-white/10 rounded-lg p-3 text-white focus:border-neon-cyan focus:outline-none transition-colors" placeholder="John Doe" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-1">Email Address</label>
                  <input type="email" className="w-full bg-dark-900 border border-white/10 rounded-lg p-3 text-white focus:border-neon-cyan focus:outline-none transition-colors" placeholder="john@example.com" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-1">Message</label>
                  <textarea rows={4} className="w-full bg-dark-900 border border-white/10 rounded-lg p-3 text-white focus:border-neon-cyan focus:outline-none transition-colors" placeholder="Your query..."></textarea>
                </div>
                <button className="w-full py-3 bg-gradient-to-r from-neon-blue to-neon-cyan text-black font-bold rounded-lg hover:shadow-lg hover:shadow-neon-cyan/20 transition-all">
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-dark-900/90 py-8 border-t border-white/10 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 text-center">
            <p className="text-gray-500 text-sm">
                &copy; {new Date().getFullYear()} Festlia 4.0 - DMGMCH. All rights reserved.
            </p>
            <p className="text-gray-600 text-xs mt-2">
                Made with <span className="text-red-500">♥</span> for Paramedical & Allied Health Students
            </p>
        </div>
      </footer>
    </>
  );
};

export default Contact;