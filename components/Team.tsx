import React from 'react';
import { TEAM } from '../constants';

const Team: React.FC = () => {
  return (
    <section id="team" className="py-20 bg-dark-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-4xl font-orbitron font-bold text-center mb-16">
                Organizing <span className="text-neon-green">Committee</span>
            </h2>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                {TEAM.map((member) => (
                    <div key={member.id} className="glass-card p-4 rounded-xl text-center group hover:-translate-y-2 transition-transform duration-300">
                        <div className="w-32 h-32 mx-auto mb-4 rounded-full overflow-hidden border-2 border-neon-cyan p-1">
                            <img src={member.image} alt={member.name} className="w-full h-full rounded-full object-cover filter grayscale group-hover:grayscale-0 transition-all" />
                        </div>
                        <h3 className="text-lg font-bold text-white">{member.name}</h3>
                        <p className="text-neon-violet text-sm font-medium">{member.role}</p>
                        <p className="text-gray-500 text-xs mt-1">{member.category}</p>
                    </div>
                ))}
            </div>
        </div>
    </section>
  )
}

export default Team;