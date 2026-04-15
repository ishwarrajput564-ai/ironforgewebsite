import { motion } from 'motion/react';
import { useInView } from 'react-intersection-observer';
import { ArrowRight, Play } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative h-screen w-full overflow-hidden flex items-center justify-center">
      {/* Background Video/Image with Parallax Effect */}
      <motion.div 
        initial={{ scale: 1.1 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
        className="absolute inset-0 z-0"
      >
        <img
          src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070&auto=format&fit=crop"
          alt="Gym Background"
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-black/70" />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-black via-transparent to-transparent" />
      </motion.div>

      {/* Brutalist Marquee Background */}
      <div className="absolute top-1/2 left-0 right-0 -translate-y-1/2 overflow-hidden whitespace-nowrap pointer-events-none z-0 opacity-10">
        <motion.div
          animate={{ x: [0, -1000] }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
          className="text-[25vw] font-display text-stroke leading-none"
        >
          IRON FORGE IRON FORGE IRON FORGE IRON FORGE
        </motion.div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-8">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <div className="flex items-center gap-4 mb-8">
                <div className="w-12 h-px bg-brand-red" />
                <span className="text-brand-red font-bold uppercase tracking-[0.4em] text-xs">
                  Est. 2010 • Elite Performance
                </span>
              </div>
              
              <h1 className="text-[12vw] lg:text-[10vw] font-display leading-[0.85] mb-8 tracking-tighter">
                FORGE YOUR <br />
                <span className="text-brand-red">LEGACY.</span>
              </h1>
              
              <div className="flex flex-col sm:flex-row items-center gap-6">
                <motion.a
                  href="#contact"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-full sm:w-auto bg-brand-red hover:bg-red-700 text-white px-12 py-6 font-display text-3xl tracking-wide flex items-center justify-center gap-3 transition-all group"
                >
                  START FREE TRIAL
                  <ArrowRight className="w-8 h-8 group-hover:translate-x-2 transition-transform" />
                </motion.a>
                
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-full sm:w-auto flex items-center justify-center gap-4 group"
                >
                  <div className="w-16 h-16 rounded-full border border-white/30 flex items-center justify-center group-hover:border-brand-red transition-colors">
                    <Play className="w-6 h-6 fill-white group-hover:fill-brand-red transition-colors" />
                  </div>
                  <span className="font-display text-xl tracking-widest uppercase">Watch Story</span>
                </motion.button>
              </div>
            </motion.div>
          </div>

          <div className="lg:col-span-4 hidden lg:block">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="bg-brand-gray/30 backdrop-blur-xl p-8 border border-white/10"
            >
              <div className="text-sm text-gray-400 uppercase tracking-widest mb-6">Current Status</div>
              <div className="space-y-6">
                <div className="flex justify-between items-end">
                  <div className="text-xs uppercase tracking-widest text-gray-500">Active Members</div>
                  <div className="text-3xl font-display">1,240</div>
                </div>
                <div className="w-full h-1 bg-white/10">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: '85%' }}
                    transition={{ duration: 1.5, delay: 1 }}
                    className="h-full bg-brand-red" 
                  />
                </div>
                <div className="flex justify-between items-end">
                  <div className="text-xs uppercase tracking-widest text-gray-500">Success Rate</div>
                  <div className="text-3xl font-display text-brand-red">98%</div>
                </div>
                <p className="text-[10px] text-gray-500 uppercase tracking-widest leading-relaxed">
                  Join the elite 2% who actually finish what they start. Our transformation protocols are scientifically backed.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Bottom Rail */}
      <div className="absolute bottom-0 left-0 right-0 border-t border-white/10 bg-brand-black/50 backdrop-blur-md py-6 z-10">
        <div className="max-w-7xl mx-auto px-6 flex flex-wrap justify-between items-center gap-8">
          <div className="flex items-center gap-12">
            <div className="flex items-center gap-3">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
              <span className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Gym Open Now</span>
            </div>
            <div className="hidden sm:block">
              <span className="text-[10px] font-bold uppercase tracking-widest text-gray-500 block mb-1">Next Class</span>
              <span className="text-sm font-display tracking-widest">POWER LIFTING • 05:00 PM</span>
            </div>
          </div>
          
          <div className="flex gap-8">
            <div className="text-right">
              <span className="text-[10px] font-bold uppercase tracking-widest text-gray-500 block mb-1">Location</span>
              <span className="text-sm font-display tracking-widest">DOWNTOWN HQ</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
