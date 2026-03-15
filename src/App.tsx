/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { ChevronDown } from 'lucide-react';

export default function App() {
  return (
    <div className="min-h-screen selection:bg-black selection:text-white">
      {/* Floating Navigation */}
      <nav className="fixed top-8 left-1/2 -translate-x-1/2 z-50">
        <motion.div 
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="dark-pill"
        >
          <div className="flex items-center gap-2 mr-4">
            <div className="w-6 h-6 bg-white rounded-full flex items-center justify-center">
              <div className="w-3 h-3 bg-black rounded-sm rotate-45" />
            </div>
            <span className="font-bold tracking-tight text-lg">farce</span>
          </div>
          
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-white/70">
            <a href="#" className="hover:text-white transition-colors">Customers</a>
            <a href="#" className="hover:text-white transition-colors flex items-center gap-1">
              Use Cases <ChevronDown size={14} />
            </a>
            <a href="#" className="hover:text-white transition-colors">Pricing</a>
          </div>

          <div className="flex items-center gap-4 ml-4">
            <button className="text-sm font-medium hover:text-white/80 transition-colors">Log in</button>
            <button className="bg-white text-black px-4 py-1.5 rounded-full text-sm font-bold hover:bg-white/90 transition-colors">
              Try for free
            </button>
          </div>
        </motion.div>
      </nav>

      <main className="max-w-7xl mx-auto px-6 pt-32 pb-24">
        {/* Hero Image Section */}
        <motion.div 
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative aspect-[21/9] w-full overflow-hidden rounded-2xl shadow-2xl mb-16"
        >
          <img 
            src="https://images.unsplash.com/photo-1614850523296-d8c1af93d400?q=80&w=2070&auto=format&fit=crop" 
            alt="Artistic Landscape"
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          {/* Overlay for that pixel/artistic feel if needed, but the image itself should be vibrant */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
        </motion.div>

        {/* Content Section */}
        <div className="grid md:grid-cols-2 gap-12 items-end">
          <div>
            <motion.h1 
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="text-6xl md:text-7xl font-bold tracking-tighter leading-[0.9] mb-8"
            >
              Say it once, <br />
              watch AI <br />
              agents do it <br />
              <span className="font-serif italic font-normal text-muted">forever</span>
            </motion.h1>

            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="space-y-4"
            >
              <p className="text-xs uppercase tracking-widest font-bold text-muted">
                Used at global enterprises such as
              </p>
              <div className="flex flex-wrap items-center gap-8 opacity-50 grayscale">
                <span className="font-bold text-xl tracking-tighter">monzo</span>
                <span className="font-serif italic text-xl">Guild</span>
                <span className="font-bold text-xl uppercase">Cleo</span>
                <span className="font-medium text-xl">trademe</span>
                <span className="font-bold text-xl">Paradigm</span>
              </div>
            </motion.div>
          </div>

          <div className="flex flex-col items-end gap-8">
            <motion.p 
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="text-xl md:text-2xl text-muted max-w-md text-right leading-tight"
            >
              Automate sales, meetings, operations, support, and admin tasks without writing a line of code.
            </motion.p>

            <motion.div 
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="w-full max-w-md bg-white/50 border border-black/5 rounded-full p-1.5 flex items-center shadow-sm"
            >
              <input 
                type="email" 
                placeholder="Enter your email" 
                className="flex-1 bg-transparent px-6 py-2 outline-none text-sm"
              />
              <button className="bg-black text-white px-6 py-2.5 rounded-full text-sm font-bold hover:bg-black/80 transition-colors">
                Try for free
              </button>
            </motion.div>
          </div>
        </div>
      </main>

      {/* Background decoration */}
      <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-yellow-200/20 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-200/20 blur-[120px] rounded-full" />
      </div>
    </div>
  );
}
