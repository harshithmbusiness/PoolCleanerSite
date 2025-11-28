
import React from 'react';
import { TESTIMONIALS } from '../constants';
import { Quote, Star } from 'lucide-react';

const Testimonials: React.FC = () => {
  return (
    <section id="reviews" className="py-32 bg-slate-50 relative">
      <div className="container mx-auto px-6">
        <div className="text-center mb-20">
          <h2 className="text-pool-blue font-bold tracking-widest uppercase mb-4 text-sm">Testimonials</h2>
          <h3 className="text-5xl font-serif text-pool-dark">
            Don't Just Take Our Word.
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((t, i) => (
            <div key={i} className="bg-white p-8 rounded-3xl shadow-lg shadow-slate-200/50 hover:shadow-xl hover:shadow-pool-blue/10 transition-all hover:-translate-y-2 relative border border-slate-100">
              <div className="absolute -top-6 left-8 bg-pool-blue text-white p-3 rounded-full shadow-lg">
                <Quote className="w-6 h-6 fill-current" />
              </div>
              
              <div className="flex gap-1 mb-6 mt-4">
                {[...Array(5)].map((_, idx) => (
                  <Star key={idx} className="w-4 h-4 fill-amber-400 text-amber-400" />
                ))}
              </div>

              <p className="text-lg text-slate-600 leading-relaxed mb-8 italic font-serif">
                "{t.text}"
              </p>
              
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-slate-200 rounded-full overflow-hidden">
                    <img src={`https://picsum.photos/100?random=${i+50}`} className="w-full h-full object-cover" alt={t.name} />
                </div>
                <div className="flex flex-col">
                  <span className="text-pool-dark font-bold text-sm">{t.name}</span>
                  <span className="text-pool-blue text-xs uppercase tracking-wide">{t.role}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
