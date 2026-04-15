import { motion } from 'motion/react';
import { useInView } from 'react-intersection-observer';
import { Phone, MessageCircle, MapPin, Mail, ArrowRight } from 'lucide-react';

export default function Contact() {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <section id="contact" ref={ref} className="py-24 bg-brand-black">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          {/* Contact Info */}
          <div>
            <h2 className="text-6xl md:text-8xl mb-8">GET IN <span className="text-brand-red">TOUCH</span></h2>
            <p className="text-gray-400 text-lg mb-12">
              Ready to start your transformation? Visit us, call us, or send a message. Our team is ready to help you take the first step.
            </p>
            
            <div className="space-y-8">
              <div className="flex items-center gap-6 group">
                <div className="w-16 h-16 bg-brand-gray flex items-center justify-center border border-white/10 group-hover:border-brand-red transition-colors">
                  <Phone className="w-8 h-8 text-brand-red" />
                </div>
                <div>
                  <div className="text-xs uppercase tracking-widest text-gray-500 mb-1">Call Us</div>
                  <div className="text-2xl font-display">+1 (555) 123-4567</div>
                </div>
              </div>
              
              <a href="https://wa.me/15551234567" className="flex items-center gap-6 group">
                <div className="w-16 h-16 bg-brand-gray flex items-center justify-center border border-white/10 group-hover:border-green-500 transition-colors">
                  <MessageCircle className="w-8 h-8 text-green-500" />
                </div>
                <div>
                  <div className="text-xs uppercase tracking-widest text-gray-500 mb-1">WhatsApp</div>
                  <div className="text-2xl font-display">Chat with a Coach</div>
                </div>
              </a>
              
              <div className="flex items-center gap-6 group">
                <div className="w-16 h-16 bg-brand-gray flex items-center justify-center border border-white/10 group-hover:border-brand-red transition-colors">
                  <MapPin className="w-8 h-8 text-brand-red" />
                </div>
                <div>
                  <div className="text-xs uppercase tracking-widest text-gray-500 mb-1">Location</div>
                  <div className="text-2xl font-display">123 Muscle Street, Fitness City</div>
                </div>
              </div>
            </div>

            {/* Google Maps Placeholder */}
            <div className="mt-12 aspect-video bg-brand-gray border border-white/10 relative overflow-hidden group">
              <img
                src="https://images.unsplash.com/photo-1526772662000-3f88f10405ff?q=80&w=1000&auto=format&fit=crop"
                alt="Map"
                className="w-full h-full object-cover opacity-30 group-hover:opacity-50 transition-opacity duration-500"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="bg-brand-red text-white px-6 py-2 font-display text-lg tracking-wide">VIEW ON GOOGLE MAPS</div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="bg-brand-gray p-10 border border-white/10"
          >
            <h3 className="text-4xl mb-8">BOOK YOUR <span className="text-brand-red">FREE TRIAL</span></h3>
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs uppercase tracking-widest text-gray-500">Full Name</label>
                  <input
                    type="text"
                    className="w-full bg-brand-black border border-white/10 px-4 py-4 focus:border-brand-red outline-none transition-colors"
                    placeholder="John Doe"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs uppercase tracking-widest text-gray-500">Phone Number</label>
                  <input
                    type="tel"
                    className="w-full bg-brand-black border border-white/10 px-4 py-4 focus:border-brand-red outline-none transition-colors"
                    placeholder="+1 (555) 000-0000"
                  />
                </div>
              </div>
              
              <div className="space-y-2">
                <label className="text-xs uppercase tracking-widest text-gray-500">Email Address</label>
                <input
                  type="email"
                  className="w-full bg-brand-black border border-white/10 px-4 py-4 focus:border-brand-red outline-none transition-colors"
                  placeholder="john@example.com"
                />
              </div>
              
              <div className="space-y-2">
                <label className="text-xs uppercase tracking-widest text-gray-500">Goal</label>
                <select className="w-full bg-brand-black border border-white/10 px-4 py-4 focus:border-brand-red outline-none transition-colors appearance-none">
                  <option>Weight Loss</option>
                  <option>Muscle Building</option>
                  <option>General Fitness</option>
                  <option>Personal Training</option>
                </select>
              </div>
              
              <div className="space-y-2">
                <label className="text-xs uppercase tracking-widest text-gray-500">Message (Optional)</label>
                <textarea
                  rows={4}
                  className="w-full bg-brand-black border border-white/10 px-4 py-4 focus:border-brand-red outline-none transition-colors resize-none"
                  placeholder="Tell us about your fitness journey..."
                />
              </div>
              
              <button
                type="submit"
                className="w-full bg-brand-red hover:bg-red-700 text-white py-5 font-display text-2xl tracking-wide flex items-center justify-center gap-2 transition-all hover:scale-[1.02] active:scale-98"
              >
                SECURE MY FREE TRIAL
                <ArrowRight className="w-6 h-6" />
              </button>
              
              <p className="text-[10px] text-gray-500 text-center uppercase tracking-widest">
                By clicking, you agree to our terms and privacy policy.
              </p>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
