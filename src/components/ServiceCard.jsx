import React from 'react';
import { Check, ArrowRight } from 'lucide-react';

const ServiceCard = ({ icon: Icon, title, description, features, colorClass, linkColorClass }) => {
  return (
    <div className="vis-card flex flex-col h-full group hover:translate-y-[-8px] transition-all duration-300">
      {/* Icon Container */}
      <div className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-8 ${colorClass}`}>
        <Icon size={24} />
      </div>

      {/* Title & Description */}
      <h3 className="text-2xl font-bold text-vis-text mb-4">{title}</h3>
      <p className="text-vis-muted text-sm leading-relaxed mb-8 flex-grow">
        {description}
      </p>

      {/* Features List */}
      <ul className="space-y-4 mb-10">
        {features.map((feature, index) => (
          <li key={index} className="flex items-center text-sm font-medium text-vis-text">
            <div className={`mr-3 flex items-center justify-center w-5 h-5 rounded-full border ${linkColorClass} bg-opacity-10`}>
              <Check size={12} className={linkColorClass.replace('border-', 'text-').replace('bg-', 'text-')} />
            </div>
            {feature}
          </li>
        ))}
      </ul>

      {/* CTA Link */}
      <button className={`flex items-center text-sm font-bold transition-all group-hover:gap-3 gap-2 ${linkColorClass.replace('border-', 'text-').replace('bg-', 'text-')}`}>
        Explore Service <ArrowRight size={16} />
      </button>
    </div>
  );
};

export default ServiceCard;
