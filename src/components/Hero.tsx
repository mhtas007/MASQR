import { motion } from 'motion/react';

export function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-6 py-5 backdrop-blur-xl bg-white/80 border-b border-slate-100">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <motion.img 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          src="https://zoophagous-red-iaz14a7ary.edgeone.app/logo3331.png" 
          alt="MAS TECH" 
          className="h-12 md:h-14 object-contain"
        />
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="hidden md:flex items-center gap-3 px-5 py-2 rounded-full bg-blue-50 border border-blue-100 text-xs font-bold tracking-widest text-blue-600 uppercase"
        >
          <div className="live-pulse">
            <span></span>
            <span></span>
          </div>
          PREMIUM ENTERPRISE PROPOSAL 2026
        </motion.div>
      </div>
    </header>
  );
}

export function Hero() {
  return (
    <section className="relative min-h-full flex flex-col items-center justify-center px-6 py-12 md:py-20 overflow-visible bg-white">
      <div className="absolute inset-0 bg-[radial-gradient(#f1f5f9_1.5px,transparent_1.5px)] [background-size:48px_48px] opacity-60 -z-10 pointer-events-none" />
      
      <div className="max-w-7xl mx-auto text-center space-y-10 md:space-y-16 flex flex-col items-center">
        <motion.div
           initial={{ y: -20, opacity: 0 }}
           animate={{ y: 0, opacity: 1 }}
           transition={{ duration: 0.8, ease: "easeOut" }}
           className="inline-flex items-center gap-6 px-10 py-5 rounded-3xl bg-white border border-slate-100 elite-shadow"
        >
          <img src="https://darwazaschool.com/logo.png" alt="Darwaza School" className="h-12 md:h-16 object-contain" />
          <div className="w-px h-12 bg-slate-100" />
          <div className="flex flex-col items-start leading-none text-right">
            <span className="text-blue-500 text-[10px] font-black mb-1.5 uppercase tracking-[0.2em]">P R O P O S A L  -  2 0 2 6</span>
            <span className="text-blue-900 font-black text-xl md:text-2xl tracking-tight leading-none">قوتابخانەی دەروازە</span>
          </div>
        </motion.div>

        <div className="space-y-4 md:space-y-6">
          <motion.h1 
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="text-6xl md:text-[8rem] lg:text-[10rem] font-black text-blue-900 tracking-tighter leading-[0.95] md:leading-[0.85] flex flex-col items-center drop-shadow-sm"
          >
            <span className="text-blue-600 mb-2 md:mb-4">MAS QR</span>
            <span className="text-lg md:text-3xl tracking-[0.25em] md:tracking-[0.4em] font-black text-blue-500 uppercase mt-4">Elite Digital Architecture</span>
          </motion.h1>

          <motion.p 
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="text-lg md:text-3xl text-slate-500 max-w-4xl mx-auto leading-normal font-black tracking-tight"
          >
            سیستەمی دیجیتاڵی هاوچەرخ بۆ بەڕێوەبردن، ئۆتۆماتیککردن، و تۆماری ئامادەبوونی زیرەک
          </motion.p>
        </div>

        <motion.div 
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 max-w-4xl mx-auto w-full pt-4 md:pt-6"
        >
          <div className="flex items-center justify-start gap-4 md:gap-6 p-6 md:p-8 rounded-[2.5rem] bg-slate-50/50 border border-slate-100 hover:bg-slate-50 transition-colors">
            <div className="w-14 h-14 md:w-16 md:h-16 rounded-2xl bg-white shadow-sm flex items-center justify-center text-blue-600 text-xl md:text-2xl font-black shrink-0">MT</div>
            <div className="text-right">
              <p className="text-blue-500 text-[10px] font-black uppercase tracking-widest mb-1.5">FOUNDER & CEO</p>
              <p className="text-blue-900 font-black text-lg md:text-xl">محتەس ئەحمەد — MAS TECH</p>
            </div>
          </div>
          <div className="flex items-center justify-start gap-4 md:gap-6 p-6 md:p-8 rounded-[2.5rem] bg-slate-50/50 border border-slate-100 hover:bg-slate-50 transition-colors">
            <div className="w-14 h-14 md:w-16 md:h-16 rounded-2xl bg-white shadow-sm flex items-center justify-center text-blue-600 text-xl md:text-2xl shrink-0">📅</div>
            <div className="text-right">
              <p className="text-blue-500 text-[10px] font-black uppercase tracking-widest mb-1.5">PROPOSAL DATE</p>
              <p className="text-blue-900 font-black text-lg md:text-xl">حوزەیرانی ٢٠٢٦</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
