import { GlassCard } from './Common';
import { Clock, Users, UserPlus, ShieldAlert, FileText, QrCode, Lock, Timer } from 'lucide-react';

export function WorkingHoursManagement() {
  const rules = [
    { title: "دیاریکردنی پرۆفایلی شیفت", desc: "ڕێکخستنی کاتژمێرەکانی هاتن و چوون بەپێی بەشە جیاوازەکان (مامۆستا، کارگێڕی، خزمەتگوزاری).", icon: <Timer size={28} /> },
    { title: "سنوری درەنگکەوتوویی", desc: "دیاریکردنی ماوەی ڕێپێدراو (Grace Period) و هەژمارکردنی درەنگکەوتوویی بە وردی چرکە.", icon: <Clock size={28} /> },
    { title: "ڕێکخستنی پشوو", desc: "دیاریکردنی ڕۆژانی پشووی فەرمی و هەفتانە لە ناو ساڵنامەی سیستەمدا.", icon: <Timer size={28} /> }
  ];

  return (
    <section className="min-h-full flex items-center justify-center py-12 md:py-20 px-6 bg-white">
      <div className="max-w-7xl mx-auto w-full grid lg:grid-cols-2 gap-10 md:gap-20 items-center">
        <div className="space-y-8 md:space-y-10 text-right">
          <div className="inline-flex p-5 md:p-6 rounded-[2rem] md:rounded-[2.5rem] bg-blue-600 text-blue-50 shadow-2xl shadow-blue-100">
            <Clock size={40} className="md:w-14 md:h-14" strokeWidth={2.5} />
          </div>
          <h2 className="text-4xl md:text-6xl lg:text-7xl font-black text-blue-900 leading-tight tracking-tight">ڕێکخستنی یاساکانی دەوام</h2>
          <p className="text-xl md:text-2xl lg:text-3xl text-slate-500 font-black leading-relaxed tracking-tight">
            سیستەمێکی داینامیکی بۆ بەڕێوەبردنی کات کە ڕێگەت پێدەدات یاسای جیاواز بۆ هەر گروپێک دابنێیت.
          </p>
        </div>
        <div className="grid gap-6 md:gap-8">
          {rules.map((rule, i) => (
            <div key={i} className="flex gap-6 md:gap-10 p-8 md:p-12 rounded-[2.5rem] md:rounded-[3.5rem] bg-slate-50 border border-slate-100 items-center hover:bg-white hover:border-blue-100 hover:shadow-2xl hover:-translate-y-2 transition-all duration-700 group">
              <div className="p-5 md:p-6 rounded-[1.5rem] md:rounded-[2rem] bg-white text-blue-600 shadow-sm group-hover:bg-blue-600 group-hover:text-blue-50 transition-all duration-700 shrink-0">
                {rule.icon}
              </div>
              <div className="text-right">
                <h3 className="text-xl md:text-2xl lg:text-3xl font-black text-blue-900 mb-2 md:mb-3 tracking-tight">{rule.title}</h3>
                <p className="text-base md:text-xl text-slate-500 font-bold leading-relaxed">{rule.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function EmployeeManagement() {
  const features = [
    { title: "لیستی فەرمانبەران", desc: "بینینی دۆخی ڕاستەوخۆ و تراککردنی هاتن و چوون لە یەک پەنجەرەدا.", icon: <Users size={32} /> },
    { title: "تۆمارکردنی کارمەند", desc: "فۆڕمی پێشکەوتوو بۆ وەرگرتنی زانیاری و بەڵگەنامەکان.", icon: <UserPlus size={32} /> },
    { title: "دروستکردنی کارت", desc: "دروستکردنی کارتی فەرمی QR تەنها بە یەک کلیک.", icon: <QrCode size={32} /> },
    { title: "ئەرشیفی فەرمی", desc: "لکاندنی فۆڕمی وەرگرتن و ئەرشیفکردنی دیجیتاڵیی بەڵگەکان.", icon: <FileText size={32} /> }
  ];

  return (
    <section className="min-h-full flex items-center justify-center py-12 md:py-20 px-6">
      <div className="max-w-7xl mx-auto w-full space-y-12 md:space-y-20">
        <div className="text-center space-y-4 md:space-y-6">
          <h2 className="text-4xl md:text-6xl lg:text-8xl font-black text-blue-900 tracking-tighter">بەڕێوەبردنی ستاف</h2>
          <p className="text-lg md:text-2xl lg:text-3xl text-slate-500 font-black tracking-tight">کۆنتڕۆڵی تەواو بەسەر زانیاری و پڕۆفایلی کارمەندان</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-10">
          {features.map((f, i) => (
            <div key={i} className="bg-white border border-slate-100 p-8 md:p-12 flex flex-col items-center text-center space-y-6 md:space-y-8 elite-shadow rounded-[2.5rem] md:rounded-[3.5rem] hover:-translate-y-4 transition-all duration-700 group">
              <div className="p-6 md:p-8 rounded-[2rem] md:rounded-[2.5rem] bg-slate-50 text-blue-600 group-hover:bg-blue-600 group-hover:text-blue-50 transition-all duration-700">
                {f.icon}
              </div>
              <div className="space-y-3 md:space-y-4">
                <h3 className="text-xl md:text-2xl lg:text-3xl font-black text-blue-900 tracking-tight">{f.title}</h3>
                <p className="text-slate-500 text-base md:text-lg font-bold leading-relaxed">{f.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function KioskSecurity() {
  return (
    <section className="min-h-full flex items-center justify-center py-12 md:py-20 px-6 bg-slate-950 text-blue-50 overflow-hidden relative">
      <div className="absolute inset-0 bg-[radial-gradient(#1e293b_1.5px,transparent_1.5px)] [background-size:48px_48px] opacity-20 -z-10 pointer-events-none" />
      
      <div className="max-w-7xl mx-auto w-full grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
        <div className="space-y-8 md:space-y-10 text-right z-10">
          <div className="inline-flex p-5 md:p-6 rounded-[2rem] md:rounded-[2.5rem] bg-blue-600 text-blue-50 shadow-2xl">
            <Lock size={40} className="md:w-14 md:h-14" strokeWidth={2.5} />
          </div>
          <h2 className="text-4xl md:text-6xl lg:text-[6rem] font-black leading-[1.05] tracking-tighter text-blue-500">Kiosk Mode Security</h2>
          <p className="text-xl md:text-2xl lg:text-3xl text-slate-400 font-black leading-relaxed">
            پاراستنی شاشەی سکانەرەکە لە دەستکاریکردن لە ڕێگەی لۆکی فەرمی سیستەم و پاسکۆدی تایبەت.
          </p>
          
          <div className="p-6 md:p-10 rounded-[2.5rem] md:rounded-[3rem] bg-white/5 border border-white/10 space-y-8">
            <div className="flex items-center gap-4 md:gap-6">
              <div className="w-14 h-14 md:w-16 md:h-16 rounded-2xl bg-blue-600 flex items-center justify-center shrink-0">
                <ShieldAlert size={28} className="md:w-8 md:h-8" />
              </div>
              <div className="text-right">
                <h4 className="text-xl md:text-2xl font-black text-blue-500">Kiosk Passcode</h4>
                <p className="text-slate-400 font-bold text-sm md:text-base">داخستنی تەواوی ڕێگاکان بۆ چوونە دەرەوە لە ئەپی سکانەر.</p>
              </div>
            </div>
          </div>
        </div>

        <div className="flex justify-center z-10">
          <div className="w-full max-w-xs md:max-w-sm aspect-[9/18] md:aspect-[9/19] bg-slate-900 rounded-[3rem] md:rounded-[4rem] border-[8px] md:border-[12px] border-slate-800 shadow-[0_0_80px_rgba(37,99,235,0.2)] flex flex-col items-center p-8 md:p-12 space-y-10 md:space-y-16">
            <div className="w-20 h-20 md:w-24 md:h-24 rounded-full border-4 border-blue-500/30 flex items-center justify-center bg-blue-500/10">
              <Lock size={32} className="md:w-10 md:h-10 text-blue-500" />
            </div>
            <div className="grid grid-cols-3 gap-4 md:gap-8 w-full">
              {[1, 2, 3, 4, 5, 6, 7, 8, 9, "", 0, "#"].map((n, i) => (
                <div key={i} className="aspect-square flex items-center justify-center text-2xl md:text-3xl font-black text-blue-500 bg-white/5 rounded-2xl md:rounded-[1.5rem] hover:bg-blue-600 hover:text-blue-50 transition-all cursor-pointer">
                  {n}
                </div>
              ))}
            </div>
            <div className="text-center space-y-2 mt-auto">
              <p className="text-[10px] font-black uppercase tracking-[0.4em] text-slate-500">Security Interface</p>
              <div className="flex gap-2 justify-center">
                {[1, 2, 3, 4].map(i => <div key={i} className="w-1.5 h-1.5 md:w-2 md:h-2 rounded-full bg-slate-700" />)}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
