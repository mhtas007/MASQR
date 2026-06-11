import { Section, GlassCard } from './Common';
import { motion } from 'motion/react';
import { Target, Zap, QrCode, LayoutDashboard, Languages, ShieldCheck, FileSpreadsheet } from 'lucide-react';

export function StrategicVision() {
  return (
    <section className="min-h-full flex items-center justify-center py-12 md:py-20 px-6">
      <div className="max-w-7xl mx-auto w-full grid lg:grid-cols-2 gap-10 lg:gap-20 items-center">
        <div className="space-y-8 md:space-y-10 text-right">
          <div className="inline-flex p-5 md:p-6 rounded-[2.5rem] bg-blue-600 text-blue-50 shadow-2xl shadow-blue-100">
            <Target size={40} className="md:w-12 md:h-12" strokeWidth={2.5} />
          </div>
          <h2 className="text-4xl md:text-6xl lg:text-7xl font-black text-blue-900 leading-[1.05] tracking-tight">تێڕوانینی ستراتیژی</h2>
          <p className="text-xl md:text-2xl text-slate-500 leading-relaxed font-black tracking-tight">
            لە کەرتی پەروەردەی ناحکومی و پێشەنگدا، دامەزراوە سەرکەوتووەکان بەوە دەناسرێنەوە کە چۆن تەکنەلۆژیا بۆ ڕێکخستنی کات و وردی بەکاردەهێنن.
          </p>
          <div className="p-8 md:p-10 rounded-[3rem] bg-slate-50 border border-slate-100 space-y-6">
             <p className="text-slate-800 text-lg md:text-xl leading-relaxed font-bold">
               پڕۆژەی MAS QR سیستەمێکی ئەلیکترۆنی ئاستی جیهانییە کە تایبەت بۆ قوتابخانەی دەروازە پەرەی پێدراوە بۆ ئۆتۆماتیککردنی تەواوی پڕۆسە کارگێڕییەکان.
             </p>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4 md:gap-8 lg:gap-10">
           {[
             { label: 'بەڕێوەبردن', icon: '💎', sub: 'Elite Management' },
             { label: 'ئۆتۆماتیککردن', icon: '⚡', sub: 'Automation First' },
             { label: 'پرێستیژی بەرز', icon: '👑', sub: 'Institutional Prestige' },
             { label: 'داتای ورد', icon: '🛡️', sub: 'Millisecond Accuracy' }
           ].map((item, index) => (
             <div key={index} className="flex flex-col items-center justify-center p-8 md:p-12 text-center space-y-4 md:space-y-6 aspect-square bg-white border border-slate-100 rounded-[2.5rem] md:rounded-[3rem] elite-shadow hover:-translate-y-2 md:hover:-translate-y-4 transition-all duration-700 group">
                <div className="w-16 h-16 md:w-24 md:h-24 flex items-center justify-center rounded-[1.5rem] md:rounded-[2rem] bg-slate-50 text-4xl md:text-5xl mb-1 md:mb-2 group-hover:scale-110 transition-transform">
                  {item.icon}
                </div>
                <div>
                  <span className="block text-lg md:text-2xl lg:text-3xl font-black text-blue-900 tracking-tight leading-none mb-2">{item.label}</span>
                  <span className="text-[9px] md:text-xs font-black text-blue-500 uppercase tracking-[0.2em] md:tracking-[0.3em]">{item.sub}</span>
                </div>
             </div>
           ))}
        </div>
      </div>
    </section>
  );
}

export function EcosystemGrid() {
  const cards = [
    {
      title: "ڕووکاری سڕینەوەی لۆکس",
      icon: <LayoutDashboard size={56} strokeWidth={2.5} />,
      gradient: "from-blue-600 to-indigo-600",
      features: [
        { label: "Glassmorphic UI", desc: "گرافیکی ناوازە بەپێی ڕەنگەکانی قوتابخانەی دەروازە" },
        { label: "Zero-Lag Scan", desc: "خوێندنەوەی QR تەنها لە ٠.٣ چرکەدا بۆ بنبڕکردنی قەرەباڵغی" },
        { label: "سێ زمانە", desc: "پشتیوانی فۆنتی کوردی مۆدێرنی RTL، ئینگلیزی و عەرەبی" }
      ]
    },
    {
      title: "بزوێنەری دروستکردنی QR",
      icon: <QrCode size={56} strokeWidth={2.5} />,
      gradient: "from-slate-800 to-slate-950",
      features: [
        { label: "دروستکردنی کارت", desc: "دیزاینکردن و چاپکردنی کارتی فەرمی QR بۆ هەر فەرمانبەرێک" },
        { label: "پشکنینی GPS", desc: "وەستاندنی سکان ئەگەر بەکارهێنەر لە دەرەوەی قوتابخانە بێت" },
        { label: "بەستنەوەی نایاب", desc: "بەستنەوەی کۆدەکە بە ناسنامەی فیزیکی مۆبایل (Hardware ID)" }
      ]
    },
    {
      title: "پانێڵی ناوەندی بەڕێوەبردن",
      icon: <FileSpreadsheet size={56} strokeWidth={2.5} />,
      gradient: "from-indigo-900 to-blue-900",
      features: [
        { label: "مۆڵەتی ئەلیکترۆنی", desc: "تۆمارکردن، گەڕان و پەسەندکردنی مۆڵەتەکان بە بێ کاغەز" },
        { label: "ڕاپۆرتی یەک کلیک", desc: "دەرهێنانی لیستی مانگانە بە فۆرماتەکانی Excel و PDF" },
        { label: "ئەرشیفی زیرەک", desc: "پاراستنی تەواوی مێژووی هاتن و چوون بۆ ماوەی دە ساڵ" }
      ]
    }
  ];

  return (
    <section className="min-h-full flex items-center justify-center py-12 md:py-20 px-6 bg-slate-50/50">
      <div className="max-w-7xl mx-auto w-full grid md:grid-cols-3 gap-8 md:gap-12">
        {cards.map((card, i) => (
          <div key={i} className="group flex flex-col bg-white border border-slate-100 shadow-2xl rounded-[3rem] p-8 md:p-12 hover:shadow-blue-100/50 transition-all duration-700">
             <div className={`mb-8 md:mb-12 inline-flex p-6 md:p-8 rounded-[2rem] bg-gradient-to-br ${card.gradient} text-blue-50 shadow-xl shadow-slate-200 group-hover:scale-110 md:group-hover:rotate-3 transition-all duration-700`}>
              {card.icon}
            </div>
            <h3 className="text-2xl md:text-4xl font-black mb-8 md:mb-12 text-blue-900 tracking-tight leading-tight">{card.title}</h3>
            <div className="space-y-6 md:space-y-10 flex-grow">
              {card.features.map((f, j) => (
                <div key={j} className="space-y-2 md:space-y-4">
                  <div className="flex items-center gap-3 md:gap-4 text-blue-900 font-black text-lg md:text-xl">
                    <Zap size={20} className="text-blue-600 fill-blue-600 shrink-0" />
                    <span>{f.label}</span>
                  </div>
                  <p className="text-slate-500 text-base md:text-lg font-medium leading-relaxed pr-6 md:pr-8 border-r-4 border-blue-50">
                    {f.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
