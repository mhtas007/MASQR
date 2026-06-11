import { motion } from 'motion/react';
import { Section, GlassCard } from './Common';
import { Phone, Mail, Building2, ExternalLink } from 'lucide-react';

export function Footer() {
  return (
    <section className="min-h-full flex items-center justify-center py-12 md:py-20 px-6 bg-white overflow-visible relative">
      <div className="absolute inset-0 bg-slate-50 opacity-30 -z-10 pointer-events-none" />
      <div className="max-w-7xl mx-auto w-full space-y-16 md:space-y-24">
        <div className="text-center space-y-8 md:space-y-12">
          <motion.div 
            initial={{ scale: 0.8, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            className="flex justify-center mb-6 md:mb-10"
          >
             <img src="https://zoophagous-red-iaz14a7ary.edgeone.app/logo3331.png" alt="MAS TECH" className="h-16 md:h-24 lg:h-32 object-contain" />
          </motion.div>
          <h2 className="text-4xl md:text-6xl lg:text-8xl font-black text-blue-900 leading-[1.05] tracking-tighter">بۆ واژۆکردنی گرێبەست و دەستپێکردنی کارەکە</h2>
          <p className="text-xl md:text-2xl lg:text-3xl text-slate-500 font-black max-w-4xl mx-auto leading-relaxed">ئێمە ئامادەین بۆ گۆڕینی خەیاڵەکانتان بۆ واقیعێکی دیجیتاڵی ئاست بەرز</p>
          <a 
            href="https://wa.me/9647508134034?text=سڵاو، دەمەوێت گرێبەستی پرۆژەی قوتابخانەی دەروازە واژۆ بکەم." 
            target="_blank" 
            rel="noopener noreferrer" 
            className="w-fit mt-10 md:mt-16 px-12 md:px-20 py-6 md:py-8 rounded-full md:rounded-[2.5rem] bg-blue-600 text-blue-50 font-black text-xl md:text-3xl hover:bg-blue-700 hover:scale-110 active:scale-95 transition-all shadow-[0_20px_40px_-10px_rgba(37,99,235,0.4)] flex items-center gap-4 md:gap-8 mx-auto group cursor-pointer"
          >
            دەستپێبکە
            <ExternalLink size={32} className="w-6 h-6 md:w-10 md:h-10 group-hover:translate-x-[-10px] transition-transform" />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-10">
          <div className="group flex items-center gap-6 md:gap-8 p-8 md:p-10 rounded-[2.5rem] md:rounded-[3rem] bg-white border border-slate-100 shadow-xl md:shadow-2xl hover:border-blue-200 transition-all">
            <div className="w-16 h-16 md:w-20 md:h-20 rounded-[1rem] md:rounded-[1.5rem] bg-slate-50 flex items-center justify-center text-blue-600 shadow-inner group-hover:bg-blue-600 group-hover:text-blue-50 transition-all shrink-0">
              <Building2 size={32} className="md:w-10 md:h-10" />
            </div>
            <div>
              <p className="text-slate-400 text-[10px] md:text-xs font-black uppercase tracking-[0.2em] mb-1.5 md:mb-2">DEVELOPER</p>
              <p className="text-xl md:text-2xl lg:text-3xl font-black text-blue-900">MAS TECH</p>
            </div>
          </div>
          <div className="group flex items-center gap-6 md:gap-8 p-8 md:p-10 rounded-[2.5rem] md:rounded-[3rem] bg-white border border-slate-100 shadow-xl md:shadow-2xl hover:border-blue-200 transition-all">
            <div className="w-16 h-16 md:w-20 md:h-20 rounded-[1rem] md:rounded-[1.5rem] bg-slate-50 flex items-center justify-center text-blue-600 shadow-inner group-hover:bg-blue-600 group-hover:text-blue-50 transition-all shrink-0">
              <Phone size={32} className="md:w-10 md:h-10" />
            </div>
            <div>
              <p className="text-slate-400 text-[10px] md:text-xs font-black uppercase tracking-[0.2em] mb-1.5 md:mb-2">DIRECT CALL</p>
              <p className="text-xl md:text-2xl lg:text-3xl font-black text-blue-900 font-mono" dir="ltr">+964 750 813 4034</p>
            </div>
          </div>
          <div className="group flex items-center gap-6 md:gap-8 p-8 md:p-10 rounded-[2.5rem] md:rounded-[3rem] bg-white border border-slate-100 shadow-xl md:shadow-2xl hover:border-blue-200 transition-all">
            <div className="w-16 h-16 md:w-20 md:h-20 rounded-[1rem] md:rounded-[1.5rem] bg-slate-50 flex items-center justify-center text-blue-600 shadow-inner group-hover:bg-blue-600 group-hover:text-blue-50 transition-all shrink-0">
              <Mail size={32} className="md:w-10 md:h-10" />
            </div>
            <div>
              <p className="text-slate-400 text-[10px] md:text-xs font-black uppercase tracking-[0.2em] mb-1.5 md:mb-2">EMAIL OFFICIAL</p>
              <p className="text-xl md:text-2xl lg:text-3xl font-black text-blue-900 truncate max-w-[180px] md:max-w-none">info@mas-tech.com</p>
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center gap-6 md:gap-10 pt-10 md:pt-16 border-t border-slate-100 text-slate-400 text-xs md:text-sm font-black uppercase tracking-[0.2em] md:tracking-[0.3em]">
          <div className="flex items-center gap-4 md:gap-8">
            <img src="https://zoophagous-red-iaz14a7ary.edgeone.app/logo3331.png" alt="MAS TECH" className="h-8 md:h-10 opacity-30 grayscale" />
            <span className="text-center md:text-left">MAS TECH • ELITE PROPOSAL 2026</span>
          </div>
          <p className="text-center md:text-right text-slate-400/50 max-w-sm text-[10px] md:text-sm">تێبینی: ئەم پێشنیارنامەیە بۆ ماوەی ٣٠ ڕۆژ لە ڕێکەوتی دەرچوونیەوە فەرمی و کاری پێدەکرێت.</p>
        </div>
      </div>
    </section>
  );
}
