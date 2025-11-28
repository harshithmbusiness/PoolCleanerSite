
import React from 'react';
import { Droplet, Instagram, Facebook, Linkedin, Twitter } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-pool-dark text-white pt-24 pb-12 rounded-t-[3rem] mt-[-3rem] relative z-20">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-start mb-16 gap-12">
          <div className="max-w-md">
            <div className="flex items-center gap-2 mb-6">
              <div className="p-2 bg-pool-blue rounded-full">
                <Droplet className="w-6 h-6 fill-white" />
              </div>
              <span className="text-2xl font-bold font-serif tracking-tight">
                HYDRO<span className="text-pool-blue">SCAPES</span>
              </span>
            </div>
            <p className="text-slate-300 leading-relaxed text-lg">
              Setting the gold standard for residential and commercial aquatic management. 
              Certified, insured, and obsessively detailed.
            </p>
          </div>

          <div className="flex flex-wrap gap-16">
            <div>
              <h4 className="font-bold text-white mb-6 text-lg">Company</h4>
              <ul className="space-y-4">
                {['Home', 'Services', 'About', 'Careers'].map(item => (
                  <li key={item}>
                    <a href="#" className="text-slate-300 hover:text-pool-blue transition-colors">{item}</a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-white mb-6 text-lg">Support</h4>
              <ul className="space-y-4">
                {['Help Center', 'Terms of Service', 'Privacy Policy', 'Contact'].map(item => (
                  <li key={item}>
                    <a href="#" className="text-slate-300 hover:text-pool-blue transition-colors">{item}</a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-white/10 gap-6">
          <p className="text-slate-400 text-sm">
            © {new Date().getFullYear()} HydroScapes Inc. All rights reserved.
          </p>
          
          <div className="flex gap-4">
            {[Instagram, Facebook, Linkedin, Twitter].map((Icon, i) => (
              <a key={i} href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white hover:bg-pool-blue transition-all">
                <Icon className="w-5 h-5" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
