import { motion } from 'motion/react';
import { useInView } from 'react-intersection-observer';
import { Check, AlertCircle } from 'lucide-react';

const plans = [
  {
    name: 'Basic',
    price: '49',
    description: 'Perfect for those starting their fitness journey.',
    features: ['24/7 Gym Access', 'Locker Room Access', 'Standard Equipment', 'Mobile App Access'],
    popular: false
  },
  {
    name: 'Standard',
    price: '89',
    description: 'Most popular choice for consistent results.',
    features: ['Everything in Basic', 'Group Fitness Classes', '1 PT Session / Month', 'Nutrition Guide', 'Sauna Access'],
    popular: true
  },
  {
    name: 'Premium',
    price: '149',
    description: 'The ultimate transformation experience.',
    features: ['Everything in Standard', 'Unlimited PT Sessions', 'Custom Meal Plans', 'Recovery Zone Access', 'Guest Passes'],
    popular: false
  }
];

export default function Pricing() {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <section id="pricing" ref={ref} className="py-24 bg-brand-black relative overflow-hidden">
      {/* Urgency Banner */}
      <div className="bg-brand-red py-3 overflow-hidden whitespace-nowrap">
        <motion.div
          animate={{ x: [0, -1000] }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="inline-block"
        >
          {[...Array(10)].map((_, i) => (
            <span key={i} className="text-sm font-bold uppercase tracking-[0.3em] mx-8">
              Limited Slots Available • Join Now & Save 20% • Only 7 Slots Left This Month •
            </span>
          ))}
        </motion.div>
      </div>

      <div className="max-w-7xl mx-auto px-6 mt-20">
        <div className="text-center mb-20">
          <h2 className="text-6xl md:text-8xl mb-6">INVEST IN <span className="text-brand-red">YOURSELF</span></h2>
          <p className="max-w-2xl mx-auto text-gray-400 text-lg">
            No hidden fees. No long-term contracts. Just pure results. Choose the plan that fits your ambition.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className={`relative p-10 border ${
                plan.popular ? 'border-brand-red bg-brand-gray scale-105 z-10' : 'border-white/10 bg-brand-black'
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-brand-red text-white px-4 py-1 text-xs font-bold uppercase tracking-widest">
                  Best Value
                </div>
              )}

              <h3 className="text-3xl mb-2">{plan.name}</h3>
              <div className="flex items-baseline gap-1 mb-6">
                <span className="text-5xl font-display text-brand-red">${plan.price}</span>
                <span className="text-gray-500 uppercase text-xs tracking-widest">/ month</span>
              </div>
              <p className="text-gray-400 text-sm mb-8">{plan.description}</p>

              <ul className="space-y-4 mb-10">
                {plan.features.map(feature => (
                  <li key={feature} className="flex items-center gap-3 text-sm">
                    <Check className="w-5 h-5 text-brand-red shrink-0" />
                    <span className="text-gray-300">{feature}</span>
                  </li>
                ))}
              </ul>

              <a
                href="#contact"
                className={`block w-full py-4 text-center font-display text-xl tracking-wide transition-all ${
                  plan.popular 
                    ? 'bg-brand-red text-white hover:bg-red-700' 
                    : 'bg-white/10 text-white hover:bg-white/20'
                }`}
              >
                GET STARTED
              </a>
              
              {plan.popular && (
                <div className="mt-4 flex items-center justify-center gap-2 text-brand-red text-[10px] font-bold uppercase tracking-widest">
                  <AlertCircle className="w-3 h-3" />
                  Only 3 slots left at this price
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
