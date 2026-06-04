import React, { useState } from "react";
import { MenuItem, Category } from "../types";
import { Shield, Plus, RotateCcw, AlertCircle, Sparkles, Check } from "lucide-react";

interface AdminPanelProps {
  lang: "ru" | "kz";
  menu: MenuItem[];
  onAddDish: (newDish: MenuItem) => void;
  onResetMenu: () => void;
}

export default function AdminPanel({
  lang,
  menu,
  onAddDish,
  onResetMenu
}: AdminPanelProps) {
  const isKz = lang === "kz";

  // Create form state
  const [nameRu, setNameRu] = useState("");
  const [nameKz, setNameKz] = useState("");
  const [price, setPrice] = useState<number>(300);
  const [category, setCategory] = useState<Category>(Category.MAINS);
  const [calories, setCalories] = useState<number>(300);
  const [protein, setProtein] = useState<number>(10);
  const [carbs, setCarbs] = useState<number>(40);
  const [fats, setFats] = useState<number>(10);
  const [descRu, setDescRu] = useState("");
  const [descKz, setDescKz] = useState("");
  
  const [isDishOfTheDay, setIsDishOfTheDay] = useState(false);
  const [success, setSuccess] = useState(false);

  const t = {
    ru: {
      panelTitle: "Панель администратора столовой (Управление контентом)",
      titleDesc: "Добавляйте новые блюда дня, управляйте позициями и стоимостью в режиме реального времени.",
      addNewDish: "Новая позиция в меню",
      resetMenu: "Сбросить к исходным настройкам",
      statsTitle: "Метрики меню:",
      totalItems: "Всего блюд",
      availItems: "Доступно",
      avgPrice: "Средняя цена",
      inputs: {
        nameRu: "Название на русском",
        nameKz: "Название на казахском",
        priceRu: "Цена (₸)",
        category: "Категория",
        calories: "Калории (ккал)",
        protein: "Белки (г)",
        carbs: "Углеводы (г)",
        fats: "Жиры (г)",
        descRu: "Описание на русском",
        descKz: "Описание на казахском",
        isSpecial: "Блюдо дня (особый статус)",
        submitBtn: "Сохранить и опубликовать"
      },
      successAlert: "Блюдо успешно добавлено в меню столовой!"
    },
    kz: {
      panelTitle: "Асхана әкімшісінің жұмыс орны (Басқару панелі)",
      titleDesc: "Жаңа тағамдарды қосыңыз, бағаларды реттеңіз және бар-жоғын анықтаңыз.",
      addNewDish: "Жаңа тағамды тіркеу",
      resetMenu: "Бастапқы мәзірді қалпына келтіру",
      statsTitle: "Көрсеткіштер:",
      totalItems: "Барлық тағамдар",
      availItems: "Қазір барлары",
      avgPrice: "Орташа бағасы",
      inputs: {
        nameRu: "Атауы (орыс тілінде)",
        nameKz: "Атауы (қазақ тілінде)",
        priceRu: "Бағасы (₸)",
        category: "Санаттар",
        calories: "Калориялар (ккал)",
        protein: "Ақуыздар (г)",
        carbs: "Көмірсулар (г)",
        fats: "Майлар (г)",
        descRu: "Сипаттамасы (орысша)",
        descKz: "Сипаттамасы (қазақша)",
        isSpecial: "Күн тағамы статусы",
        submitBtn: "Сақтау және ұсыну"
      },
      successAlert: "Тағам асхана мәзіріне сәтті енгізілді!"
    }
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!nameRu || !nameKz || !price) return;

    const newDish: MenuItem = {
      id: `custom-${Date.now()}`,
      nameRu,
      nameKz,
      price,
      category,
      calories,
      protein,
      carbs,
      fats,
      isAvailable: true,
      isDishOfTheDay,
      descriptionRu: descRu || undefined,
      descriptionKz: descKz || undefined
    };

    onAddDish(newDish);

    // Reset fields
    setNameRu("");
    setNameKz("");
    setPrice(300);
    setCalories(300);
    setProtein(10);
    setCarbs(40);
    setFats(10);
    setDescRu("");
    setDescKz("");
    setIsDishOfTheDay(false);

    setSuccess(true);
    setTimeout(() => setSuccess(false), 3000);
  };

  // Calculations stats
  const total = menu.length;
  const avail = menu.filter(m => m.isAvailable).length;
  const avg = Math.round(menu.reduce((acc, curr) => acc + curr.price, 0) / (total || 1));

  return (
    <div className="bg-white border border-brand-sand rounded-3xl p-5 sm:p-6 shadow-sm animate-fade-in mb-8" id="admin-panel-container">
      {/* Title block */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between border-b border-brand-sand pb-4 mb-5 gap-4">
        <div className="flex items-center gap-2.5">
          <div className="p-2 bg-brand-sage text-white rounded-xl">
            <Shield className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-sm font-bold text-brand-charcoal uppercase tracking-wider font-sans">
              {t[lang].panelTitle}
            </h4>
            <p className="text-[11px] text-brand-taupe font-sans mt-0.5 font-semibold">
              {t[lang].titleDesc}
            </p>
          </div>
        </div>

        {/* Restore defaults */}
        <button
          onClick={onResetMenu}
          className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-brand-terracotta bg-brand-terracotta/10 hover:bg-brand-terracotta/15 border border-brand-terracotta/20 px-3 py-2 rounded-xl cursor-pointer transition-all self-start sm:self-center"
          title="Сбросит все изменения к дефолтным казахским блюдам"
          id="restore-defaults-btn"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>{t[lang].resetMenu}</span>
        </button>
      </div>

      {/* Metrics Dashboard Row */}
      <div className="grid grid-cols-3 gap-3 mb-6">
        <div className="p-3 bg-brand-cream rounded-2xl border border-brand-sand">
          <span className="block text-[9px] text-brand-taupe font-sans tracking-widest uppercase font-bold">{t[lang].totalItems}</span>
          <span className="text-base font-black text-brand-charcoal font-sans">{total}</span>
        </div>
        <div className="p-3 bg-brand-cream rounded-2xl border border-brand-sand">
          <span className="block text-[9px] text-brand-taupe font-sans tracking-widest uppercase font-bold">{t[lang].availItems}</span>
          <span className="text-base font-black text-brand-sage font-sans">{avail}</span>
        </div>
        <div className="p-3 bg-brand-cream rounded-2xl border border-brand-sand">
          <span className="block text-[9px] text-brand-taupe font-sans tracking-widest uppercase font-bold">{t[lang].avgPrice}</span>
          <span className="text-base font-black text-brand-terracotta font-sans">{avg} ₸</span>
        </div>
      </div>

      {/* Main Adding Form */}
      <form onSubmit={handleFormSubmit} className="space-y-4">
        <h5 className="text-xs font-bold text-brand-charcoal uppercase tracking-widest font-sans border-b border-brand-sand pb-1.5 mb-2 flex items-center gap-1">
          <Plus className="w-4 h-4 text-brand-sage" />
          {t[lang].addNewDish}
        </h5>

        {success && (
          <div className="p-3.5 bg-emerald-50 border border-emerald-100 text-emerald-800 text-xs rounded-xl flex items-center gap-2 font-medium">
            <Check className="w-4 h-4 text-emerald-600" />
            <span>{t[lang].successAlert}</span>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Russian Name */}
          <div>
            <label className="block text-[11px] font-bold text-brand-taupe uppercase tracking-wider mb-1 font-sans">{t[lang].inputs.nameRu} *</label>
            <input
              type="text"
              required
              value={nameRu}
              onChange={(e) => setNameRu(e.target.value)}
              placeholder="Напр: Вареники с картофелем"
              className="w-full bg-white border border-brand-sand rounded-xl px-3 py-2.5 text-xs text-brand-charcoal focus:border-brand-sage focus:outline-hidden"
            />
          </div>

          {/* Kazakh Name */}
          <div>
            <label className="block text-[11px] font-bold text-brand-taupe uppercase tracking-wider mb-1 font-sans">{t[lang].inputs.nameKz} *</label>
            <input
              type="text"
              required
              value={nameKz}
              onChange={(e) => setNameKz(e.target.value)}
              placeholder="Мысалы: Картоп қосылған Вареники"
              className="w-full bg-white border border-brand-sand rounded-xl px-3 py-2.5 text-xs text-brand-charcoal focus:border-brand-sage focus:outline-hidden"
            />
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {/* Price */}
          <div>
            <label className="block text-[11px] font-bold text-brand-taupe uppercase tracking-wider mb-1 font-sans">{t[lang].inputs.priceRu} *</label>
            <input
              type="number"
              required
              min="0"
              value={price}
              onChange={(e) => setPrice(Number(e.target.value))}
              className="w-full bg-white border border-brand-sand rounded-xl px-3 py-2.5 text-xs text-brand-charcoal focus:border-brand-sage focus:outline-hidden"
            />
          </div>

          {/* Category */}
          <div>
            <label className="block text-[11px] font-bold text-brand-taupe uppercase tracking-wider mb-1 font-sans">{t[lang].inputs.category}</label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value as Category)}
              className="w-full bg-white border border-brand-sand rounded-xl px-3 py-2.5 text-xs text-brand-charcoal focus:border-brand-sage focus:outline-hidden"
            >
              <option value={Category.SOUPS}>{isKz ? "Первые тағам" : "Супы/Первое"}</option>
              <option value={Category.MAINS}>{isKz ? "Екінші тағам" : "Второе"}</option>
              <option value={Category.SIDES}>{isKz ? "Гарнирлер" : "Гарниры"}</option>
              <option value={Category.SALADS}>{isKz ? "Салаттар" : "Салаты"}</option>
              <option value={Category.BAKERY}>{isKz ? "Нан, тоқаштар" : "Выпечка"}</option>
              <option value={Category.DRINKS}>{isKz ? "Сусындар" : "Напитки"}</option>
            </select>
          </div>

          {/* Calories */}
          <div>
            <label className="block text-[11px] font-bold text-brand-taupe uppercase tracking-wider mb-1 font-sans">{t[lang].inputs.calories}</label>
            <input
              type="number"
              min="0"
              value={calories}
              onChange={(e) => setCalories(Number(e.target.value))}
              className="w-full bg-white border border-brand-sand rounded-xl px-3 py-2.5 text-xs text-brand-charcoal focus:border-brand-sage focus:outline-hidden"
            />
          </div>

          {/* Nutrition sliders/inputs (Protein) */}
          <div>
            <label className="block text-[11px] font-bold text-brand-taupe uppercase tracking-wider mb-1 font-sans">{t[lang].inputs.protein}</label>
            <input
              type="number"
              min="0"
              value={protein}
              onChange={(e) => setProtein(Number(e.target.value))}
              className="w-full bg-white border border-brand-sand rounded-xl px-3 py-2.5 text-xs text-brand-charcoal focus:border-brand-sage focus:outline-hidden"
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          {/* Carbs */}
          <div>
            <label className="block text-[11px] font-bold text-brand-taupe uppercase tracking-wider mb-1 font-sans">{t[lang].inputs.carbs}</label>
            <input
              type="number"
              min="0"
              value={carbs}
              onChange={(e) => setCarbs(Number(e.target.value))}
              className="w-full bg-white border border-brand-sand rounded-xl px-3 py-2.5 text-xs text-brand-charcoal focus:border-brand-sage focus:outline-hidden"
            />
          </div>

          {/* Fats */}
          <div>
            <label className="block text-[11px] font-bold text-brand-taupe uppercase tracking-wider mb-1 font-sans">{t[lang].inputs.fats}</label>
            <input
              type="number"
              min="0"
              value={fats}
              onChange={(e) => setFats(Number(e.target.value))}
              className="w-full bg-white border border-brand-sand rounded-xl px-3 py-2.5 text-xs text-brand-charcoal focus:border-brand-sage focus:outline-hidden"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Description RU */}
          <div>
            <label className="block text-[11px] font-bold text-brand-taupe uppercase tracking-wider mb-1 font-sans">{t[lang].inputs.descRu}</label>
            <textarea
              value={descRu}
              onChange={(e) => setDescRu(e.target.value)}
              placeholder="Описание состава или способа подачи на русском..."
              className="w-full bg-white border border-brand-sand rounded-xl px-3 py-2.5 text-xs text-brand-charcoal focus:border-brand-sage focus:outline-hidden resize-none h-14"
            />
          </div>

          {/* Description KZ */}
          <div>
            <label className="block text-[11px] font-bold text-brand-taupe uppercase tracking-wider mb-1 font-sans">{t[lang].inputs.descKz}</label>
            <textarea
              value={descKz}
              onChange={(e) => setDescKz(e.target.value)}
              placeholder="Қазақ тіліндегі сипаттамасы мен ерекшеліктері..."
              className="w-full bg-white border border-brand-sand rounded-xl px-3 py-2.5 text-xs text-brand-charcoal focus:border-brand-sage focus:outline-hidden resize-none h-14"
            />
          </div>
        </div>

        {/* Checkbox status & Submit */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between pt-2 gap-4">
          <label className="flex items-center gap-2 cursor-pointer text-brand-charcoal text-xs font-bold leading-none">
            <input
              type="checkbox"
              checked={isDishOfTheDay}
              onChange={(e) => setIsDishOfTheDay(e.target.checked)}
              className="w-4.5 h-4.5 text-brand-terracotta focus:ring-brand-terracotta accent-brand-terracotta cursor-pointer rounded-lg"
            />
            <span>🌟 {t[lang].inputs.isSpecial}</span>
          </label>

          <button
            type="submit"
            className="px-6 py-3 bg-brand-sage hover:bg-[#4d553a] text-white font-bold tracking-wider uppercase text-xs rounded-xl shadow-xs cursor-pointer self-stretch sm:self-auto text-center"
            id="save-new-dish-btn"
          >
            {t[lang].inputs.submitBtn}
          </button>
        </div>
      </form>
    </div>
  );
}
