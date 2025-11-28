
import React from 'react';
import { Send, Phone, MapPin, Mail, Clock } from 'lucide-react';

const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-32 relative bg-white">
      <div className="container mx-auto px-6">
        <div className="bg-pool-surface rounded-[3rem] p-8 md:p-20 relative overflow-hidden">
          {/* Decorative Circle */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-pool-blue/10 rounded-full -translate-y-1/2 translate-x-1/2"></div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 relative z-10">
            <div>
              <h3 className="text-4xl md:text-5xl font-serif font-bold text-pool-dark mb-6">
                Let's Clear Things Up.
              </h3>
              <p className="text-slate-600 text-lg mb-10 max-w-md">
                Get a free quote for your pool maintenance needs. We usually respond within 2 hours.
              </p>

              <div className="space-y-8 bg-white/50 backdrop-blur-sm p-8 rounded-3xl border border-white/50">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-pool-blue/10 flex items-center justify-center text-pool-blue shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-bold uppercase text-slate-400">Call Now</div>
                    <div className="text-lg font-bold text-pool-dark">+1 (888) 999-HYDRO</div>
                  </div>
                </div>
                
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-pool-blue/10 flex items-center justify-center text-pool-blue shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-bold uppercase text-slate-400">Email Us</div>
                    <div className="text-lg font-bold text-pool-dark">hello@hydroscapes.com</div>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-pool-blue/10 flex items-center justify-center text-pool-blue shrink-0">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-bold uppercase text-slate-400">Working Hours</div>
                    <div className="text-lg font-bold text-pool-dark">Mon-Sat: 8am - 6pm</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white p-8 md:p-10 rounded-3xl shadow-xl shadow-pool-blue/5">
              <form className="space-y-6">
                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-pool-dark">First Name</label>
                    <input type="text" className="w-full bg-slate-50 border border-slate-200 rounded-xl p-4 text-pool-dark focus:border-pool-blue focus:ring-2 focus:ring-pool-blue/20 focus:outline-none transition-all" placeholder="John" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-pool-dark">Last Name</label>
                    <input type="text" className="w-full bg-slate-50 border border-slate-200 rounded-xl p-4 text-pool-dark focus:border-pool-blue focus:ring-2 focus:ring-pool-blue/20 focus:outline-none transition-all" placeholder="Doe" />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <label className="text-sm font-bold text-pool-dark">Email Address</label>
                  <input type="email" className="w-full bg-slate-50 border border-slate-200 rounded-xl p-4 text-pool-dark focus:border-pool-blue focus:ring-2 focus:ring-pool-blue/20 focus:outline-none transition-all" placeholder="john@example.com" />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-bold text-pool-dark">How can we help?</label>
                  <textarea rows={4} className="w-full bg-slate-50 border border-slate-200 rounded-xl p-4 text-pool-dark focus:border-pool-blue focus:ring-2 focus:ring-pool-blue/20 focus:outline-none transition-all resize-none" placeholder="I need a weekly cleaning..."></textarea>
                </div>

                <button type="button" className="w-full py-5 bg-pool-dark text-white font-bold text-lg rounded-xl hover:bg-pool-blue transition-all duration-300 flex items-center justify-center gap-3 group shadow-lg shadow-pool-dark/20">
                  Get Free Estimate
                  <Send className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
