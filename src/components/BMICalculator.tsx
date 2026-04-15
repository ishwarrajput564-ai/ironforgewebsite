import { useState, FormEvent } from 'react';
import { motion } from 'motion/react';
import { Calculator, Info, ArrowRight } from 'lucide-react';
import { cn } from '../lib/utils';

export default function BMICalculator() {
  const [weight, setWeight] = useState<string>('');
  const [height, setHeight] = useState<string>('');
  const [bmi, setBmi] = useState<number | null>(null);
  const [category, setCategory] = useState<string>('');

  const calculateBMI = (e: FormEvent) => {
    e.preventDefault();
    if (weight && height) {
      const h = parseFloat(height) / 100;
      const w = parseFloat(weight);
      const val = w / (h * h);
      setBmi(Math.round(val * 10) / 10);
      
      if (val < 18.5) setCategory('Underweight');
      else if (val < 25) setCategory('Normal');
      else if (val < 30) setCategory('Overweight');
      else setCategory('Obese');
    }
  };

  return (
    <section className="py-24 bg-brand-gray relative overflow-hidden">
      <div className="absolute top-0 right-0 text-[20vw] font-display text-stroke opacity-5 select-none pointer-events-none translate-x-1/4 -translate-y-1/4">
        CALCULATE
      </div>
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div>
            <h2 className="text-6xl md:text-8xl mb-8 leading-none">
              KNOW YOUR <br />
              <span className="text-brand-red">NUMBERS.</span>
            </h2>
            <p className="text-gray-400 text-lg mb-12 max-w-md">
              Your journey starts with data. Use our professional BMI calculator to understand your starting point and set realistic goals.
            </p>
            
            <div className="space-y-6">
              <div className="flex items-start gap-4 p-6 bg-brand-black border-l-4 border-brand-red">
                <Info className="w-6 h-6 text-brand-red shrink-0 mt-1" />
                <div>
                  <h4 className="font-display text-xl mb-1 uppercase">Why BMI Matters?</h4>
                  <p className="text-gray-500 text-sm">Body Mass Index (BMI) is a simple index of weight-for-height that is commonly used to classify underweight, overweight and obesity in adults.</p>
                </div>
              </div>
            </div>
          </div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-brand-black p-10 border border-white/10 relative"
          >
            <div className="absolute -top-6 -right-6 w-20 h-20 bg-brand-red flex items-center justify-center">
              <Calculator className="w-10 h-10 text-white" />
            </div>

            <form onSubmit={calculateBMI} className="space-y-8">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                <div className="space-y-3">
                  <label className="text-xs uppercase tracking-[0.2em] text-gray-500 font-bold">Weight (kg)</label>
                  <input
                    type="number"
                    value={weight}
                    onChange={(e) => setWeight(e.target.value)}
                    placeholder="e.g. 85"
                    className="w-full bg-brand-gray border border-white/5 px-6 py-4 text-2xl font-display outline-none focus:border-brand-red transition-colors"
                    required
                  />
                </div>
                <div className="space-y-3">
                  <label className="text-xs uppercase tracking-[0.2em] text-gray-500 font-bold">Height (cm)</label>
                  <input
                    type="number"
                    value={height}
                    onChange={(e) => setHeight(e.target.value)}
                    placeholder="e.g. 180"
                    className="w-full bg-brand-gray border border-white/5 px-6 py-4 text-2xl font-display outline-none focus:border-brand-red transition-colors"
                    required
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-brand-red hover:bg-red-700 text-white py-5 font-display text-2xl tracking-widest flex items-center justify-center gap-3 transition-all group"
              >
                CALCULATE NOW
                <ArrowRight className="w-6 h-6 group-hover:translate-x-2 transition-transform" />
              </button>
            </form>

            {bmi !== null && (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="mt-10 pt-10 border-t border-white/10 text-center"
              >
                <div className="text-sm uppercase tracking-[0.3em] text-gray-500 mb-2">Your Result</div>
                <div className="text-7xl font-display text-brand-red mb-2">{bmi}</div>
                <div className={cn(
                  "inline-block px-4 py-1 text-xs font-bold uppercase tracking-widest mb-6",
                  category === 'Normal' ? 'bg-green-500 text-white' : 'bg-yellow-500 text-black'
                )}>
                  {category}
                </div>
                <p className="text-gray-400 text-sm max-w-xs mx-auto">
                  {category === 'Normal' 
                    ? "Great job! You're in a healthy range. Let's maintain it with our Standard plan."
                    : "Don't worry, we've got a transformation plan ready for you. Book a consultation now."}
                </p>
              </motion.div>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
