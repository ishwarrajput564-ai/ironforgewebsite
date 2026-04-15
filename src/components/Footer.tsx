import { Dumbbell, Instagram, Twitter, Facebook, Youtube } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-brand-black border-t border-white/10 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
          <div className="lg:col-span-1">
            <a href="/" className="flex items-center gap-2 mb-6">
              <Dumbbell className="w-8 h-8 text-brand-red" />
              <span className="text-2xl font-display tracking-tighter">IRON FORGE</span>
            </a>
            <p className="text-gray-500 text-sm leading-relaxed mb-8">
              The premier destination for body transformation and elite fitness. We don't just build muscles; we build character and confidence.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 bg-brand-gray flex items-center justify-center hover:bg-brand-red transition-colors"><Instagram className="w-5 h-5" /></a>
              <a href="#" className="w-10 h-10 bg-brand-gray flex items-center justify-center hover:bg-brand-red transition-colors"><Twitter className="w-5 h-5" /></a>
              <a href="#" className="w-10 h-10 bg-brand-gray flex items-center justify-center hover:bg-brand-red transition-colors"><Facebook className="w-5 h-5" /></a>
              <a href="#" className="w-10 h-10 bg-brand-gray flex items-center justify-center hover:bg-brand-red transition-colors"><Youtube className="w-5 h-5" /></a>
            </div>
          </div>

          <div>
            <h4 className="text-xl font-display mb-6 tracking-widest">Quick Links</h4>
            <ul className="space-y-4">
              <li><a href="#programs" className="text-gray-500 hover:text-brand-red transition-colors text-sm uppercase tracking-widest">Programs</a></li>
              <li><a href="#trainers" className="text-gray-500 hover:text-brand-red transition-colors text-sm uppercase tracking-widest">Our Trainers</a></li>
              <li><a href="#pricing" className="text-gray-500 hover:text-brand-red transition-colors text-sm uppercase tracking-widest">Membership</a></li>
              <li><a href="#contact" className="text-gray-500 hover:text-brand-red transition-colors text-sm uppercase tracking-widest">Free Trial</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xl font-display mb-6 tracking-widest">Hours</h4>
            <ul className="space-y-4">
              <li className="flex justify-between text-sm">
                <span className="text-gray-500 uppercase tracking-widest">Mon - Fri</span>
                <span className="text-white font-bold">24 HOURS</span>
              </li>
              <li className="flex justify-between text-sm">
                <span className="text-gray-500 uppercase tracking-widest">Saturday</span>
                <span className="text-white font-bold">06:00 - 22:00</span>
              </li>
              <li className="flex justify-between text-sm">
                <span className="text-gray-500 uppercase tracking-widest">Sunday</span>
                <span className="text-white font-bold">08:00 - 20:00</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-xl font-display mb-6 tracking-widest">Newsletter</h4>
            <p className="text-gray-500 text-sm mb-6">Get fitness tips and exclusive offers delivered to your inbox.</p>
            <form className="flex" onSubmit={(e) => e.preventDefault()}>
              <input
                type="email"
                placeholder="Email Address"
                className="bg-brand-gray border border-white/10 px-4 py-3 text-sm outline-none focus:border-brand-red flex-grow"
              />
              <button className="bg-brand-red px-4 py-3 hover:bg-red-700 transition-colors">
                <Dumbbell className="w-5 h-5" />
              </button>
            </form>
          </div>
        </div>

        <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-gray-600 text-[10px] uppercase tracking-[0.2em]">
            © 2026 IRON FORGE FITNESS CENTER. ALL RIGHTS RESERVED.
          </p>
          <div className="flex gap-8 text-[10px] uppercase tracking-[0.2em] text-gray-600">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-white transition-colors">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
