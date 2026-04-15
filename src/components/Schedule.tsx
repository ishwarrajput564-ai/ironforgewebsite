import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Clock, User, Zap } from 'lucide-react';
import { cn } from '../lib/utils';

const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

const scheduleData: Record<string, any[]> = {
  Monday: [
    { time: '06:00 AM', class: 'Power Lifting', trainer: 'Marcus Thorne', intensity: 'High' },
    { time: '09:00 AM', class: 'HIIT Cardio', trainer: 'Elena Rodriguez', intensity: 'Extreme' },
    { time: '05:00 PM', class: 'Body Sculpt', trainer: 'David Chen', intensity: 'Medium' },
    { time: '07:00 PM', class: 'Boxing Pro', trainer: 'Marcus Thorne', intensity: 'High' },
  ],
  Tuesday: [
    { time: '07:00 AM', class: 'Yoga Flow', trainer: 'Sarah Miller', intensity: 'Low' },
    { time: '10:00 AM', class: 'Strength 101', trainer: 'David Chen', intensity: 'Medium' },
    { time: '06:00 PM', class: 'CrossFit', trainer: 'Marcus Thorne', intensity: 'Extreme' },
  ],
  Wednesday: [
    { time: '06:00 AM', class: 'Fat Burner', trainer: 'Elena Rodriguez', intensity: 'High' },
    { time: '05:00 PM', class: 'Mobility', trainer: 'David Chen', intensity: 'Low' },
    { time: '08:00 PM', class: 'Night Grind', trainer: 'Marcus Thorne', intensity: 'High' },
  ],
  Thursday: [
    { time: '09:00 AM', class: 'Core Blast', trainer: 'Elena Rodriguez', intensity: 'Medium' },
    { time: '06:00 PM', class: 'Power Lifting', trainer: 'Marcus Thorne', intensity: 'High' },
  ],
  Friday: [
    { time: '06:00 AM', class: 'Full Body', trainer: 'David Chen', intensity: 'High' },
    { time: '05:00 PM', class: 'Zumba', trainer: 'Sarah Miller', intensity: 'Medium' },
  ],
  Saturday: [
    { time: '10:00 AM', class: 'Weekend Warrior', trainer: 'Marcus Thorne', intensity: 'Extreme' },
  ],
  Sunday: [
    { time: '11:00 AM', class: 'Recovery', trainer: 'David Chen', intensity: 'Low' },
  ],
};

export default function Schedule() {
  const [activeDay, setActiveDay] = useState('Monday');

  return (
    <section id="schedule" className="py-24 bg-brand-black">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-6xl md:text-8xl mb-6">WEEKLY <span className="text-brand-red">SCHEDULE</span></h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Plan your transformation. We offer a wide range of classes designed for all levels, from beginners to elite athletes.
          </p>
        </div>

        {/* Day Selector */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {days.map((day) => (
            <button
              key={day}
              onClick={() => setActiveDay(day)}
              className={cn(
                "px-6 py-3 font-display text-lg tracking-widest transition-all border",
                activeDay === day 
                  ? "bg-brand-red border-brand-red text-white" 
                  : "bg-brand-gray border-white/5 text-gray-500 hover:text-white hover:border-white/20"
              )}
            >
              {day.toUpperCase()}
            </button>
          ))}
        </div>

        {/* Schedule Grid */}
        <div className="relative min-h-[400px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeDay}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-1 gap-4"
            >
              {scheduleData[activeDay].map((item, index) => (
                <div 
                  key={`${item.class}-${index}`}
                  className="group bg-brand-gray p-6 md:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6 border-l-4 border-transparent hover:border-brand-red transition-all hover:bg-brand-gray/80"
                >
                  <div className="flex items-center gap-6">
                    <div className="w-24 shrink-0">
                      <div className="flex items-center gap-2 text-brand-red mb-1">
                        <Clock className="w-4 h-4" />
                        <span className="text-xs font-bold uppercase tracking-widest">Time</span>
                      </div>
                      <div className="text-xl font-display">{item.time}</div>
                    </div>
                    
                    <div className="h-12 w-px bg-white/10 hidden md:block" />
                    
                    <div>
                      <h4 className="text-2xl md:text-3xl font-display group-hover:text-brand-red transition-colors">{item.class}</h4>
                      <div className="flex items-center gap-2 text-gray-500">
                        <User className="w-3 h-3" />
                        <span className="text-xs uppercase tracking-widest">{item.trainer}</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-8">
                    <div className="text-right">
                      <div className="flex items-center gap-2 text-gray-500 mb-1 justify-end">
                        <Zap className="w-3 h-3" />
                        <span className="text-xs font-bold uppercase tracking-widest">Intensity</span>
                      </div>
                      <div className={cn(
                        "text-xs font-bold uppercase tracking-widest px-3 py-1 inline-block",
                        item.intensity === 'Extreme' ? 'bg-brand-red text-white' : 
                        item.intensity === 'High' ? 'bg-white text-black' : 'bg-gray-700 text-gray-300'
                      )}>
                        {item.intensity}
                      </div>
                    </div>
                    
                    <a 
                      href="#contact"
                      className="bg-white/5 hover:bg-brand-red text-white px-6 py-3 font-display tracking-widest transition-all"
                    >
                      BOOK CLASS
                    </a>
                  </div>
                </div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
