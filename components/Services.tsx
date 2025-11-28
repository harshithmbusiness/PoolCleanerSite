
import React from 'react';
import { SERVICES } from '../constants';
import { ArrowRight } from 'lucide-react';

const Services: React.FC = () => {
  return (
    <section id="services" className="py-32 relative bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-pool-blue font-bold tracking-widest uppercase mb-4 text-sm">Our Expertise</h2>
          <h3 className="text-5xl md:text-6xl font-serif font-bold text-pool-dark mb-6">
            Everything Your Pool Needs. <br/> Nothing It Doesn't.
          </h3>
          <p className="text-slate-500 text-lg">
            From chemical balancing to heavy-duty cleaning, we provide a full spectrum of maintenance services designed for longevity and safety.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {SERVICES.map((service, index) => (
            <div 
              key={index}
              className="group bg-slate-50 rounded-2xl p-2 pb-8 overflow-hidden hover:bg-white hover:shadow-xl hover:shadow-pool-blue/10 transition-all duration-300 border border-transparent hover:border-pool-blue/10"
            >
              <div className="relative h-48 mb-6 overflow-hidden rounded-xl">
                <img 
                  src={service.image} 
                  alt={service.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute top-4 left-4 w-12 h-12 bg-white/90 backdrop-blur rounded-lg flex items-center justify-center text-pool-blue shadow-lg">
                  <service.icon className="w-6 h-6" />
                </div>
              </div>

              <div className="px-4">
                <h4 className="text-xl font-bold text-pool-dark mb-3 group-hover:text-pool-blue transition-colors">
                  {service.title}
                </h4>
                <p className="text-slate-500 text-sm leading-relaxed mb-6">
                  {service.description}
                </p>
                
                <a href="#" className="inline-flex items-center gap-2 text-pool-dark font-bold text-sm uppercase tracking-wide group-hover:gap-3 transition-all">
                  Learn More <ArrowRight className="w-4 h-4 text-pool-blue" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
