import { motion } from 'motion/react';
import { useInView } from 'react-intersection-observer';
import { Instagram, Twitter, Linkedin } from 'lucide-react';

const trainers = [
  {
    name: 'Marcus Thorne',
    specialty: 'Head Coach / Strength',
    image: 'https://images.unsplash.com/photo-1567013127542-490d757e51fc?q=80&w=800&auto=format&fit=crop',
    bio: '15+ years experience in professional bodybuilding and strength conditioning.'
  },
  {
    name: 'Elena Rodriguez',
    specialty: 'Fat Loss Specialist',
    image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?q=80&w=800&auto=format&fit=crop',
    bio: 'Certified nutritionist and HIIT expert focused on sustainable weight loss.'
  },
  {
    name: 'David Chen',
    specialty: 'Mobility & Recovery',
    image: 'https://images.unsplash.com/photo-1594381898411-846e7d193883?q=80&w=800&auto=format&fit=crop',
    bio: 'Specializes in functional movement and injury prevention for long-term health.'
  }
];

export default function Trainers() {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <section id="trainers" ref={ref} className="py-24 bg-brand-gray">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-6xl md:text-8xl mb-4">THE <span className="text-brand-red">ELITE</span> COACHES</h2>
            <p className="text-gray-400 text-lg">
              Our trainers aren't just instructors—they're architects of transformation. They've walked the path and know exactly how to guide you.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {trainers.map((trainer, index) => (
            <motion.div
              key={trainer.name}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="group"
            >
              <div className="relative aspect-[3/4] overflow-hidden mb-6">
                <img
                  src={trainer.image}
                  alt={trainer.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-brand-red/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                
                {/* Social Links */}
                <div className="absolute bottom-6 left-6 flex flex-col gap-4 translate-y-12 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                  <a href="#" className="bg-brand-black p-3 hover:bg-brand-red transition-colors"><Instagram className="w-5 h-5" /></a>
                  <a href="#" className="bg-brand-black p-3 hover:bg-brand-red transition-colors"><Twitter className="w-5 h-5" /></a>
                  <a href="#" className="bg-brand-black p-3 hover:bg-brand-red transition-colors"><Linkedin className="w-5 h-5" /></a>
                </div>
              </div>
              
              <h3 className="text-3xl mb-1">{trainer.name}</h3>
              <p className="text-brand-red font-bold uppercase tracking-widest text-sm mb-4">{trainer.specialty}</p>
              <p className="text-gray-400 text-sm leading-relaxed">
                {trainer.bio}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
