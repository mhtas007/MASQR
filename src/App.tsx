import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Header, Hero } from './components/Hero';
import { StrategicVision, EcosystemGrid } from './components/VisionGrid';
import { SecurityFramework, SummerSleepMode, PricingTable } from './components/SecurityPricing';
import { WorkingHoursManagement, EmployeeManagement, KioskSecurity } from './components/AdminModules';
import { Footer } from './components/Footer';
import { ChevronRight, ChevronLeft } from 'lucide-react';

export default function App() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [touchStart, setTouchStart] = useState(0);
  const [touchEnd, setTouchEnd] = useState(0);

  const slides = [
    <Hero key="hero" />,
    <StrategicVision key="vision" />,
    <WorkingHoursManagement key="working-hours" />,
    <EmployeeManagement key="employee-mgmt" />,
    <EcosystemGrid key="ecosystem" />,
    <SecurityFramework key="security" />,
    <KioskSecurity key="kiosk" />,
    <SummerSleepMode key="summer" />,
    <PricingTable key="pricing" />,
    <Footer key="footer" />
  ];

  const nextSlide = () => setActiveSlide((prev) => (prev + 1) % slides.length);
  const prevSlide = () => setActiveSlide((prev) => (prev - 1 + slides.length) % slides.length);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // In RTL, left arrow goes forward conceptually, but let's map both
      if (e.key === 'ArrowDown' || e.key === 'ArrowLeft') nextSlide();
      if (e.key === 'ArrowUp' || e.key === 'ArrowRight') prevSlide();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleTouchStart = (e: React.TouchEvent) => setTouchStart(e.targetTouches[0].clientX);
  const handleTouchMove = (e: React.TouchEvent) => setTouchEnd(e.targetTouches[0].clientX);
  const handleTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    const distance = touchStart - touchEnd;
    // RTL layout: swipe left (distance > 50) = next slide, swipe right (distance < -50) = prev slide
    if (distance > 50) nextSlide();
    if (distance < -50) prevSlide();
    setTouchStart(0);
    setTouchEnd(0);
  };

  return (
    <div className="h-screen w-full bg-slate-50 selection:bg-blue-600 selection:text-blue-50 flex flex-col font-sans overflow-hidden">
      <Header />
      
      <div 
        className="relative flex-grow outline-none mt-[80px] md:mt-[90px]"
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      >
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.div
            key={activeSlide}
            initial={{ opacity: 0, scale: 0.95, filter: "blur(10px)" }}
            animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
            exit={{ opacity: 0, scale: 1.05, filter: "blur(10px)" }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0 w-full h-full overflow-y-auto scrollbar-hide pb-10"
          >
            {slides[activeSlide]}
          </motion.div>
        </AnimatePresence>

        {/* Global Navigation Controls (Hidden visually, functionality remains via swipe/keys) */}
        <div className="hidden">
           <button onClick={nextSlide} className="p-3 md:p-4 bg-slate-50 hover:bg-blue-50 text-slate-900 hover:text-blue-600 rounded-2xl active:scale-95 transition-all outline-none">
             <ChevronRight size={28} strokeWidth={2.5} />
           </button>
           
           <div className="flex flex-col items-center gap-1">
             <span className="text-sm md:text-base font-black text-slate-900 tracking-widest">{activeSlide + 1} / {slides.length}</span>
             <div className="flex gap-1.5">
               {slides.map((_, i) => (
                 <div key={i} className={`h-1.5 rounded-full transition-all duration-500 ${activeSlide === i ? 'w-6 bg-blue-600' : 'w-1.5 bg-slate-200'}`} />
               ))}
             </div>
           </div>

           <button onClick={prevSlide} className="p-3 md:p-4 bg-slate-50 hover:bg-blue-50 text-slate-900 hover:text-blue-600 rounded-2xl active:scale-95 transition-all outline-none">
             <ChevronLeft size={28} strokeWidth={2.5} />
           </button>
        </div>
      </div>
    </div>
  );
}

