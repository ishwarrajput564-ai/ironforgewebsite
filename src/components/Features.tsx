import { motion } from 'motion/react';
import { useInView } from 'react-intersection-observer';
import { Shield, Clock, Award, Zap, Heart, Coffee } from 'lucide-react';

const features = [
  {
    title: 'Top-Tier Equipment',
    description: 'Latest Hammer Strength and Rogue Fitness gear for maximum performance.',
    icon: Zap
  },
  {
    title: '24/7 Access',
    description: 'Work out on your schedule. Our doors are always open for members.',
    icon: Clock
  },
  {
    title: 'Certified Coaches',
    description: 'Every trainer is nationally certified with years of transformation experience.',
    icon: Award
  },
  {
    title: 'Clean & Safe',
    description: 'Medical-grade cleaning protocols to ensure a safe environment for all.',
    icon: Shield
  },
  {
    title: 'Recovery Zone',
    description: 'Dedicated space for stretching, foam rolling, and percussion therapy.',
    icon: Heart
  },
  {
    title: 'Protein Bar',
    description: 'Fresh shakes and pre-workout supplements available on-site.',
    icon: Coffee
  }
];

export default function Features() {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <section className="py-24 bg-brand-gray">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div>
            <h2 className="text-6xl md:text-8xl mb-8 leading-none">
              BUILT FOR <br />
              <span className="text-brand-red">PERFORMANCE.</span>
            </h2>
            <p className="text-gray-400 text-lg mb-12">
              We provide the tools, the atmosphere, and the expertise. You provide the effort. Together, we build something legendary.
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8" ref={ref}>
              {features.map((feature, index) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="flex gap-4"
                >
                  <div className="shrink-0 w-12 h-12 bg-brand-black flex items-center justify-center border border-brand-red/30">
                    <feature.icon className="w-6 h-6 text-brand-red" />
                  </div>
                  <div>
                    <h4 className="text-lg font-display mb-1">{feature.title}</h4>
                    <p className="text-gray-500 text-sm leading-tight">{feature.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
          
          <div className="relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 1 }}
              className="relative z-10"
            >
              <img
                src="https://images.unsplash.com/photo-1540497077202-7c8a3999166f?q=80&w=2070&auto=format&fit=crop"
                alt="Gym Interior"
                className="w-full h-auto grayscale hover:grayscale-0 transition-all duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-brand-red -z-10 hidden xl:block" />
            </motion.div>
            
            <div className="absolute -top-10 -left-10 text-9xl font-display text-stroke opacity-20 hidden xl:block">
              IRON
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
