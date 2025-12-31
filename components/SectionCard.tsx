
import React from 'react';

interface SectionCardProps {
  title: string;
  icon: string;
  children: React.ReactNode;
  gradient?: string;
}

const SectionCard: React.FC<SectionCardProps> = ({ title, icon, children, gradient = "from-blue-600 to-blue-400" }) => {
  return (
    <div className="themed-card rounded-2xl shadow-xl overflow-hidden mb-8 border transition-all hover:shadow-2xl">
      <div className={`bg-gradient-to-r ${gradient} p-4 px-6 flex items-center gap-3`}>
        <span className="text-2xl">{icon}</span>
        <h2 className="text-xl font-bold text-white tracking-tight">{title}</h2>
      </div>
      <div className="p-6 themed-text">
        {children}
      </div>
    </div>
  );
};

export default SectionCard;
