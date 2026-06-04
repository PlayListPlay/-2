import React, { useState, useEffect } from "react";
import { Utensils, Languages, Shield, Clock } from "lucide-react";

interface CanteenHeaderProps {
  lang: "ru" | "kz";
  setLang: (l: "ru" | "kz") => void;
  isAdmin: boolean;
  setIsAdmin: (a: boolean) => void;
}

export default function CanteenHeader({
  lang,
  setLang,
  isAdmin,
  setIsAdmin
}: CanteenHeaderProps) {
  const [time, setTime] = useState("");

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTime(now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }));
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const t = {
    ru: {
      subtitle: "Счетчик обеда и умный ИИ-ассистент питания",
      openHours: "Время работы: 09:00 - 18:00",
      adminBtn: "Администратор",
      userBtn: "Посетитель"
    },
    kz: {
      subtitle: "Түскі ас есептеуіші және ИИ-тағам ақылшысы",
      openHours: "Жұмыс уақыты: 09:00 - 18:00",
      adminBtn: "Әкімшілік күй",
      userBtn: "Тұтынушы күйі"
    }
  };

  return (
    <header className="bg-brand-cream border-b border-brand-sand/70 sticky top-0 z-40 transition-all">
      <div className="max-w-7xl mx-auto px-4 py-4 sm:px-6 lg:px-8 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        {/* Brand Logo & Slogan */}
        <div className="flex items-center gap-3">
          <div className="p-3 bg-brand-sage text-white rounded-2xl shadow-sm tracking-wide">
            <Utensils className="h-6 w-6" id="logo-icon" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-3xl font-serif italic text-brand-sage tracking-tight">
                Асхана <span className="text-brand-terracotta font-sans font-bold not-italic">2.0</span> Столовая
              </h1>
            </div>
            <p className="text-xs text-brand-taupe uppercase tracking-widest font-semibold mt-0.5">
              {lang === "ru" ? t.ru.subtitle : t.kz.subtitle}
            </p>
          </div>
        </div>

        {/* Dynamic Clock & Header Toolbar */}
        <div className="flex flex-wrap items-center gap-3 md:self-center">
          {/* Work status indicator */}
          <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full bg-brand-sand/40 border border-brand-sand text-brand-sage text-xs font-bold uppercase tracking-wider">
            <span className="h-2 w-2 rounded-full bg-brand-sage animate-pulse" />
            <span className="font-mono">{t[lang].openHours}</span>
          </div>

          {/* Clock widget */}
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-brand-sand/50 text-brand-charcoal text-xs font-mono font-semibold">
            <Clock className="w-3.5 h-3.5 text-brand-sage" />
            <span>{time || "07:24:50"}</span>
          </div>

          {/* Language Switcher */}
          <button
            onClick={() => setLang(lang === "ru" ? "kz" : "ru")}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-brand-sand hover:bg-brand-sand/30 text-brand-charcoal text-xs font-bold uppercase tracking-wider cursor-pointer transition-colors"
            id="lang-toggle-btn"
          >
            <Languages className="w-4 h-4 text-brand-sage" />
            <span>{lang === "ru" ? "Қазақша" : "Русский"}</span>
          </button>

          {/* Admin toggle */}
          <button
            onClick={() => setIsAdmin(!isAdmin)}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold uppercase tracking-wider border cursor-pointer transition-all ${
              isAdmin
                ? "bg-brand-terracotta text-white border-brand-terracotta shadow-xs"
                : "bg-white text-brand-charcoal border-brand-sand hover:bg-[#F9F6F0]"
            }`}
            id="admin-toggle-btn"
          >
            <Shield className="w-4 h-4" />
            <span>{isAdmin ? t[lang].userBtn : t[lang].adminBtn}</span>
          </button>
        </div>
      </div>
    </header>
  );
}
