import { Section, GlassCard } from './Common';
import { ShieldCheck, Cloud, CheckCircle2 } from 'lucide-react';

export function SecurityFramework() {
  const securityFeatures = [
    {
      title: "پاراستن بە شوێن (GPS Geofencing)",
      icon: "📍",
      desc: "سیستەمەکە بە وردی پشکنین بۆ شوێنی مۆبایلەکە دەکات؛ سکان تەنها ئەو کاتە کار دەکات کە فەرمانبەر لە ناو سنووری قوتابخانە بێت."
    },
    {
      title: "ناسانەوەی بایۆمەتری (Biometric Check)",
      icon: "👤",
      desc: "پێش دەرکەوتنی کۆدی سکان، پێویستە فەرمانبەر لە رێگەی دەموچاو (FaceID) یان پەنجەمۆر ناسنامەی خۆی لە ناو ئەپەکەدا پشتڕاست بکاتەوە."
    },
    {
      title: "بەستنەوەی فیزیکی (Device Binding)",
      icon: "🔒",
      desc: "ئەپی کارمەند تەنها لەسەر یەک مۆبایل کار دەکات و دەبەسرێتەوە بە ناسنامەی فیزیکی (IMEI) ئامێرەکەیەوە؛ گۆڕینەوەی ئەژمار مەحاڵە."
    }
  ];

  return (
    <section className="min-h-full flex items-center justify-center py-12 md:py-20 px-6">
      <div className="w-full max-w-7xl mx-auto rounded-[3rem] md:rounded-[4rem] bg-slate-950 p-8 md:p-16 lg:p-24 text-blue-50 shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 p-12 opacity-[0.03] pointer-events-none">
           <ShieldCheck size={400} />
        </div>
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-20 relative z-10">
          <div className="lg:w-2/5 space-y-8 md:space-y-10">
            <div className="inline-flex items-center gap-4 px-5 md:px-6 py-3 rounded-full bg-red-500/10 border border-red-500/20 text-red-500">
               <div className="live-pulse"><span></span><span></span></div>
               <span className="font-black tracking-[0.2em] text-[10px] md:text-xs uppercase">SECURITY LIVE ENGINE</span>
            </div>
            <h2 className="text-4xl md:text-6xl lg:text-7xl font-black leading-[1.1] text-blue-500">سیستەمی پاراستنی پێشکەوتووی QR</h2>
            <p className="text-lg md:text-2xl text-slate-400 leading-relaxed font-medium">
              ئێمە پاراستنی داتاکانی ئێوە بە ئەولەویەتی یەکەم دادەنێین. ئەم سیستەمە بە نوێترین جۆری ئینکریپشن بەرگراوە کراوە بۆ بنبڕکردنی ساختەکاری.
            </p>
          </div>
          <div className="lg:w-3/5 grid gap-6 md:gap-8">
            {securityFeatures.map((f, i) => (
              <div key={i} className="flex gap-6 md:gap-8 p-6 md:p-10 rounded-[2rem] md:rounded-[2.5rem] bg-white/[0.03] border border-white/5 hover:bg-white/10 hover:border-white/20 transition-all duration-500 group">
                <span className="text-5xl md:text-6xl font-black text-blue-500/30 group-hover:text-blue-500/80 transition-colors">0{i+1}</span>
                <div className="space-y-2 md:space-y-4">
                  <div className="flex items-center gap-3 md:gap-4">
                    <span className="text-2xl md:text-3xl">{f.icon}</span>
                    <h4 className="text-xl md:text-2xl lg:text-3xl font-black text-blue-500">{f.title}</h4>
                  </div>
                  <p className="text-slate-400 text-base md:text-xl leading-relaxed font-medium">{f.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function SummerSleepMode() {
  return (
    <section className="min-h-full flex items-center justify-center py-12 md:py-20 px-6">
      <div className="relative overflow-hidden bg-white border border-slate-100 rounded-[3rem] md:rounded-[4rem] p-10 md:p-24 text-center shadow-2xl max-w-7xl mx-auto w-full">
        <div className="relative z-10 max-w-5xl mx-auto space-y-8 md:space-y-12">
           <div className="flex justify-center">
              <div className="p-6 md:p-8 rounded-[2rem] md:rounded-[2.5rem] bg-blue-50 text-blue-600 shadow-inner">
                <Cloud size={64} strokeWidth={2.5} className="md:w-20 md:h-20" />
              </div>
           </div>
           <h2 className="text-3xl md:text-6xl lg:text-7xl font-black text-blue-900 leading-tight">☁️ ژێرخانی هەوری و ڕێکخستنی پشووی هاوین</h2>
           <p className="text-lg md:text-3xl text-blue-600 leading-relaxed font-black tracking-tight">
             پشتبەستن بە مۆدێرنترین سێرڤەرە جیهانییەکان (Pay-as-you-go Architecture) واتا لە ماوەی پشووی هاویندا تێچووی سێرڤەر بۆ کەمترین ئاست دادەبەزێت.
           </p>
           <p className="text-slate-600 text-base md:text-xl font-bold max-w-3xl mx-auto">
             تەواوی داتاکان و کۆپی یەدەگ (Daily Backups) بە پارێزراوی دەمێننەوە و پڕۆسەی ئەرشیفکردن و چاکسازی گشتی بێبەرامبەر ئەنجام دەدرێت.
           </p>
        </div>
      </div>
    </section>
  );
}

export function PricingTable() {
  const rows = [
    {
      item: "ماس کیو ئاڕ و پانێڵی بەڕێوەبردن",
      sub: "Core System & Admin Panel",
      price: "$3,000",
      desc: "پەرەپێدانی سیستمەکە، دیزاینی کارتەکان، پانێڵی بەڕێوەبردن و ڕێکخستنی سۆفتوێری سکانەر (تەنها یەکجار)"
    },
    {
      item: "پشتیوانی و سێرڤەری ساڵانە",
      sub: "Cloud Infrastructure",
      price: "$750 / ساڵانە",
      desc: "تێچووی سێرڤەرە جیهانییەکان، پاراستنی داتا لە هاویندا و پشتگیری VIP (لە ساڵی دووەمەوە)"
    }
  ];

  return (
    <section className="min-h-full flex items-center justify-center py-12 md:py-20 px-6">
      <div className="max-w-7xl mx-auto w-full space-y-12 md:space-y-16">
        <div className="text-center space-y-4 md:space-y-6">
          <h2 className="text-4xl md:text-6xl lg:text-8xl font-black text-blue-900 tracking-tighter">تێچووی پڕۆژە</h2>
          <p className="text-slate-500 text-lg md:text-2xl font-black">پلانێکی دارایی ڕوون و شەفاف بۆ قوتابخانەی دەروازە</p>
        </div>
        
        <div className="grid lg:grid-cols-2 gap-8 md:gap-12">
          {rows.map((row, i) => (
            <div key={i} className="flex flex-col p-8 md:p-12 rounded-[2.5rem] md:rounded-[3.5rem] bg-white border border-slate-100 shadow-[0_32px_64px_-16px_rgba(0,0,0,0.1)] hover:-translate-y-2 hover:shadow-blue-100/50 transition-all duration-500 group">
              <div className="mb-8 md:mb-10 text-right">
                <span className="text-3xl md:text-4xl font-black text-blue-900 block mb-2">{row.item}</span>
                <span className="text-blue-600 font-black text-xs md:text-sm uppercase tracking-widest bg-blue-50 px-4 py-2 rounded-full inline-block mt-3">{row.sub}</span>
              </div>
              <div className="mb-8 md:mb-10 block text-right">
                <p className="text-slate-500 text-base md:text-xl font-bold leading-relaxed max-w-sm">{row.desc}</p>
              </div>
              <div className="mt-auto pt-8 border-t border-slate-100 text-right flex flex-col md:flex-row md:items-center justify-between gap-4">
                <span className="text-sm font-black text-slate-400 uppercase tracking-widest">تێچووی کۆتایی</span>
                <span className="text-4xl md:text-5xl font-black text-blue-900 transition-transform group-hover:scale-105">{row.price}</span>
              </div>
            </div>
          ))}
        </div>

        <div className="grid md:grid-cols-2 gap-6 md:gap-8 border-t border-slate-100 pt-12 md:pt-16 mt-12">
            <div className="flex gap-4 md:gap-8 p-8 md:p-12 rounded-[2rem] md:rounded-[3rem] bg-white border border-slate-100 shadow-xl items-start group hover:border-blue-200 transition-colors">
              <div className="w-12 h-12 md:w-16 md:h-16 rounded-2xl md:rounded-3xl bg-blue-50 flex items-center justify-center text-blue-600 shrink-0 group-hover:bg-blue-600 group-hover:text-blue-50 transition-all">
                <CheckCircle2 size={32} className="w-6 h-6 md:w-8 md:h-8" />
              </div>
              <p className="text-slate-600 text-lg md:text-xl leading-relaxed font-bold"><span className="text-blue-900 font-black block mb-1 md:mb-2 text-xl md:text-2xl">شێوازی پێدان</span> ٥٠٪ وەک پێشەکی لە کاتی گرێبەست، ٥٠٪ لە کاتی ڕادەستکردنی کۆتایی پڕۆژەکە.</p>
           </div>
           <div className="flex gap-4 md:gap-8 p-8 md:p-12 rounded-[2rem] md:rounded-[3rem] bg-white border border-slate-100 shadow-xl items-start group hover:border-blue-200 transition-colors">
              <div className="w-12 h-12 md:w-16 md:h-16 rounded-2xl md:rounded-3xl bg-blue-50 flex items-center justify-center text-blue-600 shrink-0 group-hover:bg-blue-600 group-hover:text-blue-50 transition-all">
                <CheckCircle2 size={32} className="w-6 h-6 md:w-8 md:h-8" />
              </div>
              <p className="text-slate-600 text-lg md:text-xl leading-relaxed font-bold"><span className="text-blue-900 font-black block mb-1 md:mb-2 text-xl md:text-2xl">گەرەنتی تەواو</span> یەک ساڵ گەرەنتی تەواو بۆ تەواوی کۆد و سیستەمەکە بە بێ هیچ تێچوویەک.</p>
           </div>
        </div>
      </div>
    </section>
  );
}
