/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Search, 
  User, 
  LogIn, 
  UserPlus, 
  Phone, 
  Mail, 
  MapPin, 
  Hammer, 
  Paintbrush, 
  Calculator, 
  Info,
  X,
  Menu,
  ChevronRight,
  ArrowRight,
  CheckCircle2,
  Facebook,
  Twitter,
  Instagram,
  Linkedin
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

// Utility for tailwind classes
function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// --- Components ---

const Modal = ({ isOpen, onClose, title, children }: { isOpen: boolean, onClose: () => void, title: string, children: React.ReactNode }) => (
  <AnimatePresence>
    {isOpen && (
      <>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50"
        />
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="fixed inset-4 md:inset-auto md:top-1/2 md:left-1/2 md:-translate-x-1/2 md:-translate-y-1/2 md:w-[450px] bg-white rounded-3xl shadow-2xl z-[60] overflow-hidden"
        >
          <div className="p-8">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-slate-900">{title}</h2>
              <button onClick={onClose} className="p-2 hover:bg-slate-100 rounded-full transition-colors">
                <X className="w-5 h-5 text-slate-400" />
              </button>
            </div>
            {children}
          </div>
        </motion.div>
      </>
    )}
  </AnimatePresence>
);

export default function App() {
  const [isSignInOpen, setIsSignInOpen] = useState(false);
  const [isSignUpOpen, setIsSignUpOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const interiorPackages = [
    { name: 'Basic', features: ['Modular Kitchen', 'Wardrobes in 2 Rooms', 'Basic Lighting'], price: '₹4.5 Lakhs+' },
    { name: 'Premium', features: ['Modular Kitchen', 'Wardrobes in all Rooms', 'False Ceiling', 'Wall Decor'], price: '₹8.5 Lakhs+' },
    { name: 'Luxury', features: ['Italian Marble', 'Smart Home Automation', 'Custom Furniture', 'Premium Lighting'], price: '₹15 Lakhs+' },
  ];

  const constructionCosts = [
    { type: 'Residential (Standard)', cost: '₹1,800 - ₹2,200', unit: 'per sq.ft' },
    { type: 'Residential (Premium)', cost: '₹2,500 - ₹3,200', unit: 'per sq.ft' },
    { type: 'Commercial Space', cost: '₹3,500 - ₹5,000', unit: 'per sq.ft' },
    { type: 'Industrial Shed', cost: '₹1,200 - ₹1,600', unit: 'per sq.ft' },
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-amber-100">
      {/* Navigation */}
      <nav className="sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-amber-500 p-2 rounded-lg">
              <Hammer className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl font-bold tracking-tight text-slate-900">Atharva <span className="text-amber-500">Constructions</span></span>
          </div>

          <div className="hidden md:flex items-center gap-8">
            <a href="#about" className="text-sm font-medium text-slate-600 hover:text-amber-500 transition-colors">About Us</a>
            <a href="#interior" className="text-sm font-medium text-slate-600 hover:text-amber-500 transition-colors">Interior Design</a>
            <a href="#costs" className="text-sm font-medium text-slate-600 hover:text-amber-500 transition-colors">Pricing</a>
            <a href="#contact" className="text-sm font-medium text-slate-600 hover:text-amber-500 transition-colors">Contact</a>
          </div>

          <div className="flex items-center gap-4">
            <div className="relative hidden lg:block">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input 
                type="text" 
                placeholder="Search projects..." 
                className="pl-10 pr-4 py-2 bg-slate-100 border-none rounded-full text-sm w-64 focus:ring-2 focus:ring-amber-500 transition-all"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <button 
              onClick={() => setIsSignInOpen(true)}
              className="flex items-center gap-2 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100 rounded-xl transition-colors"
            >
              <LogIn className="w-4 h-4" />
              <span>Sign In</span>
            </button>
            <button 
              onClick={() => setIsSignUpOpen(true)}
              className="bg-slate-900 text-white px-5 py-2.5 rounded-xl text-sm font-semibold hover:bg-slate-800 transition-all shadow-lg shadow-slate-200"
            >
              Sign Up
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative h-[80vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&q=80&w=2070" 
            alt="Construction Site" 
            className="w-full h-full object-cover brightness-50"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl"
          >
            <span className="inline-block px-4 py-1.5 bg-amber-500 text-white text-xs font-bold uppercase tracking-widest rounded-full mb-6">
              Building Excellence Since 2005
            </span>
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
              We Build Your <span className="text-amber-500">Dreams</span> Into Reality
            </h1>
            <p className="text-xl text-slate-200 mb-10 leading-relaxed">
              From architectural planning to luxury interior design, Atharva Constructions delivers precision and quality in every square foot.
            </p>
            <div className="flex flex-wrap gap-4">
              <button className="bg-amber-500 text-white px-8 py-4 rounded-2xl font-bold hover:bg-amber-600 transition-all flex items-center gap-2 shadow-xl shadow-amber-500/20">
                Start Your Project
                <ArrowRight className="w-5 h-5" />
              </button>
              <button className="bg-white/10 backdrop-blur-md text-white border border-white/20 px-8 py-4 rounded-2xl font-bold hover:bg-white/20 transition-all">
                View Portfolio
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* About Us */}
      <section id="about" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-sm font-bold text-amber-500 uppercase tracking-widest mb-4">About Atharva Constructions</h2>
              <h3 className="text-4xl font-bold text-slate-900 mb-6">Crafting Spaces with Precision and Passion</h3>
              <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                With over 15 years of experience in the industry, Atharva Constructions has established itself as a leader in residential and commercial development. We believe that a building is more than just bricks and mortar—it's a sanctuary for families and a hub for businesses.
              </p>
              <div className="space-y-4">
                {[
                  'Quality Assurance & Safety First',
                  'On-time Project Delivery',
                  'Transparent Pricing & No Hidden Costs',
                  'Expert Architects & Interior Designers'
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-amber-500" />
                    <span className="font-medium text-slate-700">{item}</span>
                  </div>
                ))}
              </div>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <img 
                src="https://images.unsplash.com/photo-1503387762-592dee58c460?auto=format&fit=crop&q=80&w=2070" 
                alt="Modern Architecture" 
                className="rounded-[40px] shadow-2xl"
                referrerPolicy="no-referrer"
              />
              <div className="absolute -bottom-8 -left-8 bg-amber-500 p-8 rounded-3xl text-white shadow-xl">
                <p className="text-4xl font-bold mb-1">500+</p>
                <p className="text-sm font-medium opacity-90">Projects Completed</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Interior Design Table */}
      <section id="interior" className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-sm font-bold text-amber-500 uppercase tracking-widest mb-4">Interior Design</h2>
            <h3 className="text-4xl font-bold text-slate-900">Choose Your Style</h3>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full bg-white rounded-3xl overflow-hidden shadow-sm border border-slate-200">
              <thead>
                <tr className="bg-slate-900 text-white">
                  <th className="px-8 py-6 text-left font-bold">Package Name</th>
                  <th className="px-8 py-6 text-left font-bold">Key Features</th>
                  <th className="px-8 py-6 text-right font-bold">Starting Price</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {interiorPackages.map((pkg, i) => (
                  <tr key={i} className="hover:bg-slate-50 transition-colors">
                    <td className="px-8 py-6">
                      <div className="flex items-center gap-3">
                        <Paintbrush className="w-5 h-5 text-amber-500" />
                        <span className="font-bold text-slate-900">{pkg.name}</span>
                      </div>
                    </td>
                    <td className="px-8 py-6">
                      <div className="flex flex-wrap gap-2">
                        {pkg.features.map((f, j) => (
                          <span key={j} className="text-xs font-medium bg-slate-100 text-slate-600 px-3 py-1 rounded-full">
                            {f}
                          </span>
                        ))}
                      </div>
                    </td>
                    <td className="px-8 py-6 text-right font-bold text-amber-600">{pkg.price}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Construction Costs Table */}
      <section id="costs" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-3 gap-16 items-start">
            <div className="lg:col-span-1">
              <h2 className="text-sm font-bold text-amber-500 uppercase tracking-widest mb-4">Pricing Guide</h2>
              <h3 className="text-4xl font-bold text-slate-900 mb-6">Construction Cost Estimator</h3>
              <p className="text-slate-600 mb-8 leading-relaxed">
                Our pricing is transparent and based on current market rates for materials and labor. Use this table as a general guide for your project budget.
              </p>
              <div className="p-6 bg-amber-50 rounded-2xl border border-amber-100">
                <div className="flex gap-4">
                  <Calculator className="w-6 h-6 text-amber-500 shrink-0" />
                  <p className="text-sm text-amber-800">
                    <strong>Note:</strong> Final costs may vary based on site location, soil conditions, and specific material choices.
                  </p>
                </div>
              </div>
            </div>
            
            <div className="lg:col-span-2">
              <div className="overflow-hidden rounded-3xl border border-slate-200 shadow-sm">
                <table className="w-full text-left">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-200">
                      <th className="px-8 py-5 font-bold text-slate-900">Project Type</th>
                      <th className="px-8 py-5 font-bold text-slate-900">Estimated Cost</th>
                      <th className="px-8 py-5 font-bold text-slate-900">Unit</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {constructionCosts.map((item, i) => (
                      <tr key={i} className="hover:bg-slate-50 transition-colors">
                        <td className="px-8 py-5 font-medium text-slate-700">{item.type}</td>
                        <td className="px-8 py-5 font-bold text-amber-600">{item.cost}</td>
                        <td className="px-8 py-5 text-slate-500 text-sm italic">{item.unit}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Information */}
      <section id="contact" className="py-24 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16">
            <div>
              <h2 className="text-sm font-bold text-amber-500 uppercase tracking-widest mb-4">Contact Us</h2>
              <h3 className="text-4xl font-bold mb-8">Let's Build Something Great Together</h3>
              <p className="text-slate-400 mb-12 leading-relaxed">
                Ready to start your next project? Get in touch with our expert team today for a free consultation and site visit.
              </p>
              
              <div className="space-y-8">
                <div className="flex items-start gap-6">
                  <div className="p-4 bg-white/5 rounded-2xl border border-white/10">
                    <MapPin className="w-6 h-6 text-amber-500" />
                  </div>
                  <div>
                    <h4 className="font-bold mb-1">Our Office</h4>
                    <p className="text-slate-400">123 Construction Hub, Skyline Towers, Bangalore - 560001</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-6">
                  <div className="p-4 bg-white/5 rounded-2xl border border-white/10">
                    <Phone className="w-6 h-6 text-amber-500" />
                  </div>
                  <div>
                    <h4 className="font-bold mb-1">Call Us</h4>
                    <p className="text-slate-400">+91 98765 43210</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-6">
                  <div className="p-4 bg-white/5 rounded-2xl border border-white/10">
                    <Mail className="w-6 h-6 text-amber-500" />
                  </div>
                  <div>
                    <h4 className="font-bold mb-1">Email Us</h4>
                    <p className="text-slate-400">contact@atharvaconstructions.com</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="bg-white rounded-[40px] p-10 text-slate-900">
              <h4 className="text-2xl font-bold mb-6">Send a Message</h4>
              <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-500">Full Name</label>
                    <input type="text" className="w-full px-5 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-amber-500 transition-all outline-none" placeholder="John Doe" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-500">Email Address</label>
                    <input type="email" className="w-full px-5 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-amber-500 transition-all outline-none" placeholder="john@example.com" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-500">Project Type</label>
                  <select className="w-full px-5 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-amber-500 transition-all outline-none">
                    <option>Residential Construction</option>
                    <option>Commercial Construction</option>
                    <option>Interior Design</option>
                    <option>Renovation</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-500">Message</label>
                  <textarea rows={4} className="w-full px-5 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-amber-500 transition-all outline-none" placeholder="Tell us about your project..."></textarea>
                </div>
                <button className="w-full bg-amber-500 text-white py-4 rounded-xl font-bold hover:bg-amber-600 transition-all shadow-lg shadow-amber-500/20">
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-950 py-12 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="flex items-center gap-2">
              <Hammer className="w-5 h-5 text-amber-500" />
              <span className="font-bold text-white">Atharva Constructions</span>
            </div>
            
            <div className="flex gap-8">
              <a href="#" className="text-slate-500 hover:text-white transition-colors"><Facebook className="w-5 h-5" /></a>
              <a href="#" className="text-slate-500 hover:text-white transition-colors"><Twitter className="w-5 h-5" /></a>
              <a href="#" className="text-slate-500 hover:text-white transition-colors"><Instagram className="w-5 h-5" /></a>
              <a href="#" className="text-slate-500 hover:text-white transition-colors"><Linkedin className="w-5 h-5" /></a>
            </div>
            
            <p className="text-sm text-slate-600">
              &copy; {new Date().getFullYear()} Atharva Constructions. All rights reserved.
            </p>
          </div>
        </div>
      </footer>

      {/* Modals */}
      <Modal isOpen={isSignInOpen} onClose={() => setIsSignInOpen(false)} title="Sign In">
        <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-500">Email</label>
            <input type="email" className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-amber-500" placeholder="your@email.com" />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-500">Password</label>
            <input type="password" className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-amber-500" placeholder="••••••••" />
          </div>
          <button className="w-full bg-slate-900 text-white py-3 rounded-xl font-bold hover:bg-slate-800 transition-all mt-4">
            Login
          </button>
          <p className="text-center text-sm text-slate-500 mt-4">
            Don't have an account? <button onClick={() => { setIsSignInOpen(false); setIsSignUpOpen(true); }} className="text-amber-600 font-bold">Sign Up</button>
          </p>
        </form>
      </Modal>

      <Modal isOpen={isSignUpOpen} onClose={() => setIsSignUpOpen(false)} title="Create Account">
        <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-500">Full Name</label>
            <input type="text" className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-amber-500" placeholder="John Doe" />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-500">Email</label>
            <input type="email" className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-amber-500" placeholder="your@email.com" />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-500">Password</label>
            <input type="password" className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-amber-500" placeholder="••••••••" />
          </div>
          <button className="w-full bg-amber-500 text-white py-3 rounded-xl font-bold hover:bg-amber-600 transition-all mt-4">
            Register
          </button>
          <p className="text-center text-sm text-slate-500 mt-4">
            Already have an account? <button onClick={() => { setIsSignUpOpen(false); setIsSignInOpen(true); }} className="text-amber-600 font-bold">Sign In</button>
          </p>
        </form>
      </Modal>
    </div>
  );
}
