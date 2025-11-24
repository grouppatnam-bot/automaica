import React from 'react';
import { motion } from 'framer-motion';
import { ServiceItem } from '../types';

interface ServiceCardProps {
  service: ServiceItem;
  index: number;
}

export const ServiceCard: React.FC<ServiceCardProps> = ({ service, index }) => {
  const Icon = service.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.05 }}
      whileHover={{ y: -5 }}
      className="bg-brand-900/30 backdrop-blur-sm border border-brand-800 rounded-2xl p-6 hover:border-brand-600 transition-colors group h-full"
    >
      <div className="w-12 h-12 bg-brand-900 rounded-lg flex items-center justify-center mb-6 group-hover:bg-brand-800 transition-colors border border-brand-700">
        <Icon className="w-6 h-6 text-brand-400 group-hover:text-brand-300" />
      </div>
      <h3 className="text-xl font-bold text-white mb-3 group-hover:text-brand-300 transition-colors">
        {service.title}
      </h3>
      <p className="text-brand-300/80 text-sm leading-relaxed">
        {service.description}
      </p>
    </motion.div>
  );
};