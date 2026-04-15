import { motion } from 'motion/react';
import { useInView } from 'react-intersection-observer';
import { Target, Zap, Users, ArrowRight } from 'lucide-react';

const programs = [
  {
    title: 'Weight Loss',
    description: 'High-intensity metabolic conditioning designed to torch fat and reveal lean muscle in record time.',
    icon: Target,
    image: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=800&auto=format&fit=crop',
    benefits: ['Personalized Nutrition', 'HIIT Workouts', 'Weekly Progress Tracking']
  },
  {
    title: 'Muscle Building',
    description: 'Hypertrophy-focused strength training for those looking to pack on serious size and strength.',
    icon: Zap,
    image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=800&auto=format&fit=crop',
    benefits: ['Heavy Lifting Plans', 'Supplement Guidance', 'Form Correction']
  },
  {
    title: 'Personal Training',
    description: '1-on-1 elite coaching tailored specifically to your unique goals, limitations, and lifestyle.',
    icon: Users,
    image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?q=80&w=800&auto=format&fit=crop',
    benefits: ['Dedicated Coach', 'Flexible Scheduling', 'Customized Roadmap']
  }
];

export default function Programs() {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <section id="programs" ref={ref} className="py-24 bg-brand-black">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <h2 className="text-6xl md:text-8xl mb-6">CHOOSE YOUR <span className="text-brand-red">WEAPON</span></h2>
          <p className="max-w-2xl mx-auto text-gray-400 text-lg">
            We don't do generic. Our programs are engineered for specific outcomes. Pick the path that leads to your best self.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {programs.map((program, index) => (
            <motion.div
              key={program.title}
              initial={{ opacity: 0, y: 50 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="group relative overflow-hidden bg-brand-gray"
            >
              <div className="aspect-[4/5] relative overflow-hidden">
                <img
                  src={program.image}
                  alt={program.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 grayscale group-hover:grayscale-0"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-black via-brand-black/20 to-transparent" />
                
                <div className="absolute bottom-0 left-0 right-0 p-8">
                  <program.icon className="w-12 h-12 text-brand-red mb-4" />
                  <h3 className="text-4xl mb-2">{program.title}</h3>
                  <p className="text-gray-300 text-sm mb-6 line-clamp-2 group-hover:line-clamp-none transition-all duration-300">
                    {program.description}
                  </p>
                  
                  <ul className="space-y-2 mb-8 hidden group-hover:block animate-in fade-in slide-in-from-bottom-2">
                    {program.benefits.map(benefit => (
                      <li key={benefit} className="text-xs uppercase tracking-widest text-brand-red flex items-center gap-2">
                        <div className="w-1 h-1 bg-brand-red rounded-full" />
                        {benefit}
                      </li>
                    ))}
                  </ul>

                  <a
                    href="#contact"
                    className="inline-flex items-center gap-2 text-white font-display text-xl tracking-wide group/btn"
                  >
                    LEARN MORE
                    <ArrowRight className="w-5 h-5 group-hover/btn:translate-x-2 transition-transform" />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
