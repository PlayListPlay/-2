import React from "react";
import { MenuItem } from "../types";
import { Sparkles, Flame, Check, Plus, Minus } from "lucide-react";

interface DishCardProps {
  key?: string | number;
  dish: MenuItem;
  lang: "ru" | "kz";
  quantityInTray: number;
  onAddToTray: (item: MenuItem) => void;
  onRemoveFromTray: (item: MenuItem) => void;
  isAdmin: boolean;
  onToggleAvailable?: (id: string) => void;
  onToggleSpecial?: (id: string) => void;
}

export default function DishCard({
  dish,
  lang,
  quantityInTray,
  onAddToTray,
  onRemoveFromTray,
  isAdmin,
  onToggleAvailable,
  onToggleSpecial
}: DishCardProps) {
  const isKz = lang === "kz";

  const t = {
    ru: {
      kcal: "ккал",
      protein: "Белки",
      carbs: "Угл.",
      fats: "Жиры",
      dishOfTheDay: "Блюдо дня",
      notAvailable: "Закончилось",
      available: "В наличии",
      addBtn: "Добавить",
      adminTitle: "Управление блюдом:"
    },
    kz: {
      kcal: "ккал",
      protein: "Ақуыздар",
      carbs: "Көмір.",
      fats: "Майлар",
      dishOfTheDay: "Күн тағамы",
      notAvailable: "Таусылды",
      available: "Қоймада бар",
      addBtn: "Қосу",
      adminTitle: "Реттеу құралдары:"
    }
  };

  const name = isKz ? dish.nameKz : dish.nameRu;
  const description = isKz ? dish.descriptionKz : dish.descriptionRu;

  return (
    <div
      className={`relative flex flex-col justify-between rounded-2xl border transition-all duration-300 ${
        !dish.isAvailable
          ? "bg-brand-cream/60 border-brand-sand opacity-65"
          : quantityInTray > 0
          ? "bg-white border-brand-terracotta ring-1 ring-brand-terracotta shadow-xs"
          : dish.isDishOfTheDay
          ? "bg-white border-brand-sage/60 shadow-xs hover:border-brand-sage"
          : "bg-white border-brand-border hover:border-brand-terracotta"
      }`}
      id={`dish-card-${dish.id}`}
    >
      {/* Absolute Badges */}
      <div className="absolute top-3 left-3 flex flex-col gap-1.5 z-10">
        {dish.isDishOfTheDay && (
          <span className="flex items-center gap-1.5 px-3 py-1 rounded-lg bg-brand-terracotta text-white text-[10px] font-extrabold tracking-wider uppercase shadow-xs animate-pulse">
            <Sparkles className="w-3 h-3" />
            {t[lang].dishOfTheDay}
          </span>
        )}
        {!dish.isAvailable && (
          <span className="flex items-center gap-1.5 px-3 py-1 rounded-lg bg-brand-taupe text-white text-[10px] font-extrabold tracking-wider uppercase">
            {t[lang].notAvailable}
          </span>
        )}
      </div>

      {/* Main Body */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col">
        {/* Category & Calories */}
        <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-brand-taupe mb-2 mt-4">
          <span className="border-l-2 border-brand-terracotta pl-1.5">
            {dish.category}
          </span>
          <span className="flex items-center gap-1 text-brand-sage font-bold font-mono">
            <Flame className="w-3.5 h-3.5" />
            {dish.calories} {t[lang].kcal}
          </span>
        </div>

        {/* Title and description */}
        <h3 className="font-sans font-bold text-brand-charcoal text-base leading-snug tracking-tight mb-1.5">
          {name}
        </h3>
        {description && (
          <p className="text-brand-taupe text-xs line-clamp-2 md:line-clamp-3 leading-relaxed mb-4 flex-1">
            {description}
          </p>
        )}

        {/* Nutrient Grid Widget */}
        <div className="grid grid-cols-3 gap-1 px-2.5 py-1.5 rounded-xl bg-brand-cream border border-brand-border text-[10px] font-mono text-brand-taupe mb-4">
          <div className="text-center">
            <span className="block text-brand-taupe/70 text-[9px] uppercase">{t[lang].protein}</span>
            <span className="font-bold text-brand-charcoal">{dish.protein}г</span>
          </div>
          <div className="text-center border-x border-brand-border">
            <span className="block text-brand-taupe/70 text-[9px] uppercase">{t[lang].carbs}</span>
            <span className="font-bold text-brand-charcoal">{dish.carbs}г</span>
          </div>
          <div className="text-center">
            <span className="block text-brand-taupe/70 text-[9px] uppercase">{t[lang].fats}</span>
            <span className="font-bold text-brand-charcoal">{dish.fats}г</span>
          </div>
        </div>
      </div>

      {/* Footer Actions */}
      <div className="px-4 pb-4 pt-1 border-t border-brand-border bg-brand-cream/40 rounded-b-2xl">
        {/* Pricing vs Cart Control */}
        <div className="flex items-center justify-between mt-1">
          <div>
            <span className="text-[10px] text-brand-taupe block font-mono uppercase tracking-wider">Цена/Бағасы</span>
            <span className="text-lg font-black text-brand-charcoal tracking-tight font-sans">
              {dish.price} <span className="text-brand-sage text-sm font-bold">₸</span>
            </span>
          </div>

          <div>
            {!dish.isAvailable ? (
              <button
                disabled
                className="px-4 py-2 bg-brand-sand text-brand-taupe text-xs font-bold rounded-xl cursor-not-allowed"
              >
                {t[lang].notAvailable}
              </button>
            ) : quantityInTray > 0 ? (
              <div className="flex items-center gap-2.5 bg-brand-terracotta text-white p-1 rounded-xl shadow-xs">
                <button
                  onClick={() => onRemoveFromTray(dish)}
                  className="w-7 h-7 flex items-center justify-center rounded-lg hover:bg-brand-terracotta/80 text-white font-bold cursor-pointer transition-colors"
                  id={`remove-btn-${dish.id}`}
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <span className="font-bold text-sm min-w-4 text-center">
                  {quantityInTray}
                </span>
                <button
                  onClick={() => onAddToTray(dish)}
                  className="w-7 h-7 flex items-center justify-center rounded-lg hover:bg-brand-terracotta/80 text-white font-bold cursor-pointer transition-colors"
                  id={`add-more-btn-${dish.id}`}
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>
            ) : (
              <button
                onClick={() => onAddToTray(dish)}
                className="flex items-center gap-1.5 px-4 py-2 bg-brand-sage hover:bg-brand-sage/90 text-white text-xs font-bold uppercase tracking-wider rounded-xl shadow-xs transition-colors cursor-pointer"
                id={`add-tray-btn-${dish.id}`}
              >
                <Plus className="w-3.5 h-3.5" id={`plus-icon-${dish.id}`} />
                <span>{t[lang].addBtn}</span>
              </button>
            )}
          </div>
        </div>

        {/* Quick Admin Toggles (visible only to Admins) */}
        {isAdmin && (
          <div className="mt-3 pt-3 border-t border-dashed border-brand-sand text-xs text-brand-charcoal">
            <span className="font-mono text-[9px] block text-brand-taupe uppercase font-bold tracking-wider">
              {t[lang].adminTitle}
            </span>
            <div className="flex items-center gap-2 mt-1.5">
              <button
                onClick={() => onToggleAvailable?.(dish.id)}
                className={`px-2 py-1 rounded text-[10px] font-semibold tracking-wide cursor-pointer uppercase transition-all ${
                  dish.isAvailable
                    ? "bg-emerald-100 text-emerald-800 border-emerald-200"
                    : "bg-red-150 text-red-800 border-red-200"
                }`}
              >
                {dish.isAvailable ? "В наличии" : "Нет на складе"}
              </button>
              <button
                onClick={() => onToggleSpecial?.(dish.id)}
                className={`px-2 py-1 rounded text-[10px] font-semibold tracking-wide cursor-pointer uppercase transition-all ${
                  dish.isDishOfTheDay
                    ? "bg-brand-terracotta text-white"
                    : "bg-brand-sand/70 text-brand-charcoal hover:bg-brand-sand"
                }`}
              >
                {dish.isDishOfTheDay ? "Блюдо дня" : "Сделать особое"}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
