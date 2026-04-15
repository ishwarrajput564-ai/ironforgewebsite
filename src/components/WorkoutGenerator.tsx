import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { RefreshCw, Dumbbell, Flame, Trophy, ChevronRight } from 'lucide-react';
import { cn } from '../lib/utils';

const workouts = {
  'Weight Loss': [
    { name: 'Burpee Blast', reps: '4 Sets x 15 Reps', focus: 'Cardio' },
    { name: 'Mountain Climbers', reps: '4 Sets x 45 Sec', focus: 'Core' },
    { name: 'Jump Squats', reps: '3 Sets x 20 Reps', focus: 'Legs' },
    { name: 'Battle Ropes', reps: '5 Sets x 30 Sec', focus: 'Full Body' },
  ],
  'Muscle Building': [
    { name: 'Barbell Bench Press', reps: '4 Sets x 8-10 Reps', focus: 'Chest' },
    { name: 'Deadlifts', reps: '3 Sets x 5 Reps', focus: 'Back' },
    { name: 'Overhead Press', reps: '4 Sets x 10 Reps', focus: 'Shoulders' },
    { name: 'Barbell Rows', reps: '4 Sets x 12 Reps', focus: 'Back' },
  ],
  'General Fitness': [
    { name: 'Plank Holds', reps: '3 Sets x 60 Sec', focus: 'Core' },
    { name: 'Bodyweight Lunges', reps: '3 Sets x 15 Reps/Leg', focus: 'Legs' },
    { name: 'Push Ups', reps: '3 Sets x Max Reps', focus: 'Chest' },
    { name: 'Pull Ups', reps: '3 Sets x 8 Reps', focus: 'Back' },
  ]
};

type Goal = keyof typeof workouts;

export default function WorkoutGenerator() {
  const [goal, setGoal] = useState<Goal>('Weight Loss');
  const [isGenerating, setIsGenerating] = useState(false);

  const generateWorkout = () => {
    setIsGenerating(true);
    setTimeout(() => setIsGenerating(false), 800);
  };

  return (
    <section className="py-24 bg-brand-gray relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="bg-brand-black p-8 md:p-16 border border-white/10 relative">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="inline-flex items-center gap-2 text-brand-red mb-4">
                <Flame className="w-5 h-5" />
                <span className="text-xs font-bold uppercase tracking-[0.3em]">Daily Fuel</span>
              </div>
              <h2 className="text-5xl md:text-7xl mb-6 leading-none">SAMPLE <br /><span className="text-brand-red">WORKOUT</span></h2>
              <p className="text-gray-400 mb-10">
                Not sure where to start? Select your goal and get a sample workout routine designed by our head coaches. This is just a taste of what we offer.
              </p>

              <div className="flex flex-wrap gap-4 mb-10">
                {(Object.keys(workouts) as Goal[]).map((g) => (
                  <button
                    key={g}
                    onClick={() => setGoal(g)}
                    className={cn(
                      "px-6 py-3 font-display tracking-widest transition-all border",
                      goal === g 
                        ? "bg-brand-red border-brand-red text-white" 
                        : "bg-brand-gray border-white/5 text-gray-500 hover:text-white"
                    )}
                  >
                    {g.toUpperCase()}
                  </button>
                ))}
              </div>

              <button
                onClick={generateWorkout}
                disabled={isGenerating}
                className="inline-flex items-center gap-3 bg-white text-black px-8 py-4 font-display text-xl tracking-widest hover:bg-brand-red hover:text-white transition-all disabled:opacity-50"
              >
                <RefreshCw className={cn("w-5 h-5", isGenerating && "animate-spin")} />
                GENERATE NEW
              </button>
            </div>

            <div className="relative">
              <AnimatePresence mode="wait">
                {!isGenerating ? (
                  <motion.div
                    key={goal}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 1.05 }}
                    className="space-y-4"
                  >
                    {workouts[goal].map((exercise, idx) => (
                      <motion.div
                        key={exercise.name}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: idx * 0.1 }}
                        className="bg-brand-gray/50 p-6 border-l-2 border-brand-red flex items-center justify-between group hover:bg-brand-gray transition-colors"
                      >
                        <div>
                          <div className="text-xs uppercase tracking-widest text-gray-500 mb-1">{exercise.focus}</div>
                          <h4 className="text-xl font-display group-hover:text-brand-red transition-colors">{exercise.name}</h4>
                        </div>
                        <div className="text-right">
                          <div className="text-sm font-bold text-white">{exercise.reps}</div>
                          <ChevronRight className="w-4 h-4 text-brand-red ml-auto mt-1 opacity-0 group-hover:opacity-100 transition-opacity" />
                        </div>
                      </motion.div>
                    ))}
                    
                    <div className="pt-6 flex items-center justify-between">
                      <div className="flex items-center gap-2 text-gray-500">
                        <Trophy className="w-4 h-4" />
                        <span className="text-[10px] uppercase tracking-widest">Estimated Time: 45-60 Min</span>
                      </div>
                      <a href="#contact" className="text-brand-red text-xs font-bold uppercase tracking-widest hover:underline">
                        Get Full Plan
                      </a>
                    </div>
                  </motion.div>
                ) : (
                  <div className="h-[400px] flex items-center justify-center">
                    <Dumbbell className="w-16 h-16 text-brand-red animate-bounce" />
                  </div>
                )}
              </AnimatePresence>

              {/* Decorative elements */}
              <div className="absolute -top-10 -right-10 w-32 h-32 border border-brand-red/20 -z-10" />
              <div className="absolute -bottom-10 -left-10 w-32 h-32 border border-brand-red/20 -z-10" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
