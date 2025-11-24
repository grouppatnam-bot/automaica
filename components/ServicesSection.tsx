import React from 'react';
import { SERVICES } from '../constants';
import { ServiceCard } from './ServiceCard';

export const ServicesSection: React.FC = () => {
  return (
    <section id="services" className="py-24 relative bg-brand-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-brand-400 font-semibold tracking-wide uppercase text-sm mb-3">
            Our Expertise
          </h2>
          <h3 className="text-3xl md:text-5xl font-bold text-white mb-6">
            Comprehensive Automation Ecosystem
          </h3>
          <p className="text-xl text-brand-200/70 max-w-2xl mx-auto">
            From lead generation to fulfillment, we have the tools to automate every step of your business journey.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {SERVICES.map((service, index) => (
            <ServiceCard key={service.id} service={service} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};