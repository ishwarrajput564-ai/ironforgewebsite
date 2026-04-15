/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import SocialProof from './components/SocialProof';
import Programs from './components/Programs';
import Trainers from './components/Trainers';
import Pricing from './components/Pricing';
import Features from './components/Features';
import Contact from './components/Contact';
import Footer from './components/Footer';
import FreeTrialPopup from './components/FreeTrialPopup';
import BMICalculator from './components/BMICalculator';
import Schedule from './components/Schedule';
import WorkoutGenerator from './components/WorkoutGenerator';

export default function App() {
  return (
    <div className="min-h-screen bg-brand-black selection:bg-brand-red selection:text-white">
      <Navbar />
      <main>
        <Hero />
        <SocialProof />
        <Programs />
        <WorkoutGenerator />
        <Features />
        <Schedule />
        <BMICalculator />
        <Trainers />
        <Pricing />
        <Contact />
      </main>
      <Footer />
      <FreeTrialPopup />
    </div>
  );
}


