import { motion } from 'motion/react';
import { useInView } from 'react-intersection-observer';
import { Quote } from 'lucide-react';

const transformations = [
  {
    name: 'Alex Johnson',
    result: '-25kg in 6 Months',
    before: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=500&auto=format&fit=crop',
    after: 'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?q=80&w=500&auto=format&fit=crop',
    testimonial: 'Iron Forge changed my life. The trainers pushed me beyond my limits and the community kept me going when I wanted to quit.'
  },
  {
    name: 'Sarah Miller',
    result: 'Muscle Gain & Tone',
    before: 'https://images.unsplash.com/photo-1518310383802-640c2de311b2?q=80&w=500&auto=format&fit=crop',
    after: 'https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?q=80&w=500&auto=format&fit=crop',
    testimonial: 'I was always intimidated by gyms. Here, I found a supportive environment and a plan that actually worked for my body type.'
  }
];

export default function SocialProof() {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <section ref={ref} className="py-24 bg-brand-gray overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-5xl md:text-7xl mb-4 leading-none">
              REAL PEOPLE. <br />
              <span className="text-brand-red">REAL RESULTS.</span>
            </h2>
            <p className="text-gray-400 text-lg">
              Don't just take our word for it. See the incredible transformations of our members who committed to the grind.
            </p>
          </div>
          <div className="bg-brand-black p-8 border-l-4 border-brand-red">
            <div className="text-5xl font-display text-white">500+</div>
            <div className="text-sm uppercase tracking-widest text-gray-500">Success Stories</div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {transformations.map((item, index) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              className="bg-brand-black p-8 flex flex-col md:flex-row gap-8 items-center"
            >
              <div className="flex-shrink-0 relative group">
                <div className="flex gap-2">
                  <div className="relative">
                    <img
                      src={item.before}
                      alt="Before"
                      className="w-32 h-48 object-cover grayscale"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute top-0 left-0 bg-black/80 text-[10px] px-2 py-1 font-bold uppercase">Before</div>
                  </div>
                  <div className="relative">
                    <img
                      src={item.after}
                      alt="After"
                      className="w-32 h-48 object-cover"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute top-0 left-0 bg-brand-red text-[10px] px-2 py-1 font-bold uppercase">After</div>
                  </div>
                </div>
              </div>

              <div className="flex-grow">
                <Quote className="w-10 h-10 text-brand-red/20 mb-4" />
                <p className="text-gray-300 italic mb-6 leading-relaxed">
                  "{item.testimonial}"
                </p>
                <div>
                  <h4 className="text-xl font-display">{item.name}</h4>
                  <p className="text-brand-red text-sm font-bold uppercase tracking-widest">{item.result}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
