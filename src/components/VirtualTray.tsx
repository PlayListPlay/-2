import React, { useState } from "react";
import { SelectedItem, MenuItem } from "../types";
import { ShoppingBag, HelpCircle, Sparkles, Check, Trash2, Printer, Plus, Minus, Flame, UtensilsCrossed } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface VirtualTrayProps {
  selectedItems: SelectedItem[];
  lang: "ru" | "kz";
  onAddToTray: (item: MenuItem) => void;
  onRemoveFromTray: (item: MenuItem) => void;
  onClearTray: () => void;
  studentDiscount: boolean;
  setStudentDiscount: (d: boolean) => void;
}

export default function VirtualTray({
  selectedItems,
  lang,
  onAddToTray,
  onRemoveFromTray,
  onClearTray,
  studentDiscount,
  setStudentDiscount
}: VirtualTrayProps) {
  const isKz = lang === "kz";
  const [showReceipt, setShowReceipt] = useState(false);

  const t = {
    ru: {
      trayTitle: "Мой Обед / Поднос",
      emptyTray: "Ваш поднос пуст",
      emptyTrayDesc: "Выберите блюда слева, чтобы наполнить поднос и рассчитать стоимость обеда.",
      studentsToggle: "Студент / Ученик (скидка 15%)",
      totalPrice: "Итого к оплате",
      subtotal: "Сумма блюд",
      discount: "Скидка по тарифу",
      nutritionSummary: "Пищевая ценность обеда",
      clearAll: "Очистить поднос",
      printReceipt: "Получить чековый лист",
      receiptTitle: "ОФИЦИАЛЬНЫЙ ЧЕК",
      receiptCafeteria: "Кафе-столовая «Асхана 2.0»",
      receiptAddress: "г. Астана, пр. Кабанбай Батыра, 53",
      receiptQty: "Кол-во",
      receiptTotal: "Сумма",
      receiptPaid: "ОПЛАЧЕНО",
      receiptClose: "Закрыть чек",
      receiptDate: "Дата чека",
      kcalMax: "из 2000 ккал",
      proteinMax: "из 75г белков",
      carbsMax: "из 250г угл.",
      fatsMax: "из 65г жиров",
      baursakBonus: "Қымыз/Шалап бонус"
    },
    kz: {
      trayTitle: "Менің науам / Түскі ас",
      emptyTray: "Науаңыз бос тұр",
      emptyTrayDesc: "Түскі асыңызды жинау және құнын есептеу үшін сол жақтағы тағамдарды қосыңыз.",
      studentsToggle: "Студент / Оқушы (15% жеңілдік)",
      totalPrice: "Төленетін сома",
      subtotal: "Тағамдар жиынтығы",
      discount: "Жеңілдік",
      nutritionSummary: "Құнарлылық көрсеткіштері",
      clearAll: "Науаны босату",
      printReceipt: "Түбіртек (Чек) шығару",
      receiptTitle: "ЖҰМЫС ЧЕГІ",
      receiptCafeteria: "«Асхана 2.0» дәмханасы",
      receiptAddress: "Астана қ., Қабанбай батыр д-лы, 53",
      receiptQty: "Саны",
      receiptTotal: "Бағасы",
      receiptPaid: "ТӨЛЕНДІ",
      receiptClose: "Жабу",
      receiptDate: "Түбіртек күні",
      kcalMax: "2000 ккал-дан",
      proteinMax: "75г ақуыздан",
      carbsMax: "250г көмір-тен",
      fatsMax: "65г майдан",
      baursakBonus: "Қымыз бонус"
    }
  };

  // Calculations
  const rawTotal = selectedItems.reduce((acc, curr) => acc + (curr.item.price * curr.quantity), 0);
  const discountRate = studentDiscount ? 0.15 : 0;
  const discountAmount = Math.round(rawTotal * discountRate);
  const finalTotal = rawTotal - discountAmount;

  // Nutrient Sums
  const totalKcal = selectedItems.reduce((acc, curr) => acc + (curr.item.calories * curr.quantity), 0);
  const totalProtein = selectedItems.reduce((acc, curr) => acc + (curr.item.protein * curr.quantity), 0);
  const totalCarbs = selectedItems.reduce((acc, curr) => acc + (curr.item.carbs * curr.quantity), 0);
  const totalFats = selectedItems.reduce((acc, curr) => acc + (curr.item.fats * curr.quantity), 0);

  // Daily guidelines percentage
  const kcalPercent = Math.min((totalKcal / 2000) * 100, 100);
  const proteinPercent = Math.min((totalProtein / 75) * 100, 100);
  const carbsPercent = Math.min((totalCarbs / 250) * 100, 100);
  const fatsPercent = Math.min((totalFats / 65) * 100, 100);

  // Bonus deal detection
  // Traditional bonus: If Plov/Manty + Baursaki are selected, user gets a free milk tea or 5% extra discount!
  const hasPlovOrManty = selectedItems.some(i => i.item.id === "main-plov" || i.item.id === "main-manty");
  const hasBaursak = selectedItems.some(i => i.item.id === "bakery-baursaki");
  const isEligibleForBonus = hasPlovOrManty && hasBaursak;

  return (
    <div className="flex flex-col gap-6" id="virtual-tray-section">
      {/* Visual Cafeteria Tray Graphic */}
      <div className="relative bg-brand-cream border-[14px] border-brand-sage rounded-[32px] overflow-hidden shadow-xl p-6 min-h-[300px] flex flex-col justify-between">
        {/* Subtle wood-beige grain backdrop */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-white/40 via-brand-sand/20 to-brand-sand/60 opacity-90 pointer-events-none z-0" />
        
        {/* Tray Header */}
        <div className="relative z-10 flex items-center justify-between border-b border-brand-sand pb-4 mb-4">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-brand-terracotta animate-pulse" />
            <h3 className="text-xs font-bold tracking-widest text-brand-sage uppercase font-mono">
              {t[lang].trayTitle}
            </h3>
          </div>
          {selectedItems.length > 0 && (
            <button
              onClick={onClearTray}
              className="flex items-center gap-1 text-[11px] font-mono font-bold text-brand-taupe hover:text-brand-terracotta cursor-pointer transition-colors"
              id="clear-tray-btn"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>{t[lang].clearAll}</span>
            </button>
          )}
        </div>

        {/* Empty State */}
        {selectedItems.length === 0 ? (
          <div className="relative z-10 flex-1 flex flex-col items-center justify-center text-center py-8 px-4">
            <div className="w-16 h-16 rounded-full bg-brand-sand border border-brand-sand flex items-center justify-center text-brand-sage mb-4 animate-bounce">
              <UtensilsCrossed className="w-8 h-8" />
            </div>
            <p className="text-sm font-bold text-brand-sage mt-2 font-sans">
              {t[lang].emptyTray}
            </p>
            <p className="text-xs text-brand-taupe mt-1 max-w-xs leading-relaxed font-sans font-medium">
              {t[lang].emptyTrayDesc}
            </p>
          </div>
        ) : (
          /* Actual Tray Active Discs/Plates */
          <div className="relative z-10 flex-1 flex flex-wrap justify-center gap-4 py-4 content-center">
            <AnimatePresence>
              {selectedItems.map((si) => {
                const name = isKz ? si.item.nameKz : si.item.nameRu;
                // Formulate plate colors based on category
                let plateBg = "bg-white border-brand-sand";
                if (si.item.category === "soups") plateBg = "bg-[#fbf9f4] border-brand-sage";
                if (si.item.category === "drinks") plateBg = "bg-brand-cream border-brand-terracotta";
                if (si.item.category === "mains" || si.item.category === "sides") plateBg = "bg-white border-brand-sage ring-1 ring-brand-sage/20";

                return (
                  <motion.div
                    key={si.item.id}
                    initial={{ scale: 0.4, opacity: 0, rotate: -15 }}
                    animate={{ scale: 1, opacity: 1, rotate: 0 }}
                    exit={{ scale: 0.3, opacity: 0, y: 30 }}
                    transition={{ type: "spring", stiffness: 220, damping: 18 }}
                    className={`relative w-28 h-28 sm:w-32 sm:h-32 rounded-full flex flex-col items-center justify-center text-center p-3 shadow-md border-4 ${plateBg} z-10 select-none`}
                    id={`plate-${si.item.id}`}
                  >
                    {/* Floating mini quantity indicator */}
                    <span className="absolute -top-1 -right-1 w-6 h-6 rounded-full bg-brand-terracotta text-white border-2 border-brand-cream text-xs font-black flex items-center justify-center shadow-md">
                      {si.quantity}x
                    </span>

                    <span className="text-[9px] font-bold text-brand-taupe uppercase -mt-1 mb-1 block tracking-wider">
                      {si.item.category}
                    </span>

                    <span className="text-[11px] font-sans font-bold leading-tight text-brand-charcoal line-clamp-2 px-1 max-h-[30px] overflow-hidden">
                      {name}
                    </span>

                    <span className="text-[12px] font-black text-brand-charcoal font-sans mt-1">
                      {si.item.price * si.quantity} ₸
                    </span>

                    {/* Quick minus trigger on visual plate */}
                    <button
                      onClick={() => onRemoveFromTray(si.item)}
                      className="absolute bottom-1 right-1 w-5 h-5 rounded-full bg-brand-sand text-brand-charcoal hover:bg-brand-sand/80 flex items-center justify-center font-bold text-xs shadow-xs cursor-pointer"
                      title="Убрать / Алу"
                    >
                      <Minus className="w-2.5 h-2.5" />
                    </button>
                    <button
                      onClick={() => onAddToTray(si.item)}
                      className="absolute bottom-1 left-1 w-5 h-5 rounded-full bg-brand-sage text-white hover:bg-brand-sage/90 flex items-center justify-center font-bold text-xs shadow-xs cursor-pointer"
                      title="Добавить еще / Тағы қосу"
                    >
                      <Plus className="w-2.5 h-2.5" />
                    </button>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
        )}

        {/* Tray bottom banner: Traditional bonus deal */}
        {isEligibleForBonus && selectedItems.length > 0 && (
          <div className="relative z-10 mt-4 bg-brand-terracotta/10 border border-brand-terracotta/20 text-brand-terracotta rounded-xl p-2.5 flex items-center gap-2 text-xs">
            <Sparkles className="w-4 h-4 text-brand-terracotta min-w-[16px] animate-pulse" />
            <span className="font-sans font-medium leading-snug">
              {isKz 
                ? "🎁 Мерекелік Бонус! Палау/Мәнті + Бауырсақ таңдадыңыз. Шəй тегін немесе ас дəмді болсын!"
                : "🎁 Праздничный бонус! Вы выбрали Плов/Манты + Баурсаки. Чай с молоком в подарок!"
              }
            </span>
          </div>
        )}
      </div>

      {/* Bill & Cost Breakdown Card */}
      <div className="bg-brand-sage text-brand-cream rounded-[32px] p-6 sm:p-7 shadow-xl flex flex-col gap-5">
        <h4 className="text-brand-cream font-serif italic text-xl tracking-wide border-b border-white/10 pb-3">
          {isKz ? "Сіздің түскі асыңыз" : "Ваш обед"}
        </h4>

        {/* Customer status toggle */}
        <label className="flex items-center gap-3 p-3 bg-white/10 hover:bg-white/15 border border-white/5 rounded-xl cursor-pointer transition-colors">
          <input
            type="checkbox"
            checked={studentDiscount}
            onChange={(e) => setStudentDiscount(e.target.checked)}
            className="w-4.5 h-4.5 text-brand-terracotta focus:ring-brand-terracotta rounded-lg cursor-pointer accent-brand-terracotta"
          />
          <div>
            <span className="text-xs font-bold text-brand-cream block uppercase tracking-wider">
              {t[lang].studentsToggle}
            </span>
          </div>
        </label>

        {/* Details list */}
        <div className="space-y-3 text-xs font-mono text-brand-cream/90">
          <div className="flex justify-between items-center border-b border-white/10 pb-2">
            <span>{t[lang].subtotal}</span>
            <span className="font-bold text-white text-sm">{rawTotal} ₸</span>
          </div>

          {studentDiscount && (
            <div className="flex justify-between items-center text-white/95 bg-white/10 p-2.5 rounded-lg border border-white/5">
              <span>{t[lang].discount} (15%)</span>
              <span className="font-extrabold text-sm">- {discountAmount} ₸</span>
            </div>
          )}

          <div className="flex justify-between items-end pt-2">
            <span className="text-brand-cream/70 uppercase text-[10px] tracking-widest font-bold">{t[lang].totalPrice}</span>
            <span className="text-3xl font-serif italic font-bold tracking-tight text-white">
              {finalTotal} ₸
            </span>
          </div>
        </div>

        {/* Receipt printer button (only if has elements) */}
        {selectedItems.length > 0 && (
          <button
            onClick={() => setShowReceipt(true)}
            className="w-full flex items-center justify-center gap-2.5 py-4 bg-brand-terracotta hover:brightness-110 active:scale-95 text-white rounded-2xl text-xs font-bold tracking-widest uppercase transition-all shadow-md cursor-pointer"
            id="print-receipt-trigger"
          >
            <Printer className="w-4 h-4 text-white" />
            <span>{t[lang].printReceipt}</span>
          </button>
        )}
      </div>

      {/* Nutritional metrics section */}
      <div className="bg-white rounded-2xl border border-brand-border p-5 shadow-sm text-brand-charcoal">
        <h4 className="text-brand-charcoal font-bold text-xs tracking-wider uppercase font-sans border-b border-brand-sand pb-2 mb-3">
          📊 {t[lang].nutritionSummary}
        </h4>

        {/* Nutritional counts */}
        <div className="space-y-3">
          {/* Calories bar */}
          <div>
            <div className="flex justify-between text-[11px] font-mono text-brand-taupe mb-1">
              <span>🔥 {isKz ? "Калориялар" : "Калории"}</span>
              <span className="font-bold text-brand-charcoal">
                {totalKcal} {t[lang].kcalMax}
              </span>
            </div>
            <div className="w-full h-2 bg-brand-sand rounded-full overflow-hidden">
              <div
                className="h-full bg-brand-sage rounded-full transition-all duration-500"
                style={{ width: `${kcalPercent}%` }}
              />
            </div>
          </div>

          {/* Individual macro grid */}
          <div className="grid grid-cols-3 gap-3 pt-1">
            {/* Protein bar */}
            <div>
              <div className="text-[10px] text-brand-taupe font-mono mb-1">
                🥩 {isKz ? "Ақуыз" : "Белки"}: <span className="font-bold text-brand-charcoal">{totalProtein}г</span>
              </div>
              <div className="w-full h-1.5 bg-brand-sand rounded-full overflow-hidden">
                <div
                  className="h-full bg-brand-terracotta rounded-full transition-all"
                  style={{ width: `${proteinPercent}%` }}
                />
              </div>
            </div>

            {/* Carbs bar */}
            <div>
              <div className="text-[10px] text-brand-taupe font-mono mb-1">
                🌾 {isKz ? "Көмір." : "Угл."}: <span className="font-bold text-brand-charcoal">{totalCarbs}г</span>
              </div>
              <div className="w-full h-1.5 bg-brand-sand rounded-full overflow-hidden">
                <div
                  className="h-full bg-brand-sage rounded-full transition-all"
                  style={{ width: `${carbsPercent}%` }}
                />
              </div>
            </div>

            {/* Fats bar */}
            <div>
              <div className="text-[10px] text-brand-taupe font-mono mb-1">
                🧈 {isKz ? "Майлар" : "Жиры"}: <span className="font-bold text-brand-charcoal">{totalFats}г</span>
              </div>
              <div className="w-full h-1.5 bg-brand-sand rounded-full overflow-hidden">
                <div
                  className="h-full bg-brand-taupe rounded-full transition-all"
                  style={{ width: `${fatsPercent}%` }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Itemized POS Receipt Modal Window */}
      {showReceipt && (
        <div className="fixed inset-0 bg-[#2D2A26]/60 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="bg-brand-cream rounded-3xl p-5 shadow-2xl max-w-sm w-full border border-brand-sand">
            {/* Simulated Paper strip */}
            <div className="bg-white/80 border border-brand-sand p-5 rounded-2xl shadow-inner font-mono text-xs text-brand-charcoal leading-relaxed max-y-[450px] overflow-y-auto">
              {/* Receipt Header info */}
              <div className="text-center border-b border-dashed border-brand-sand pb-3 mb-3">
                <p className="text-sm font-black tracking-widest text-brand-charcoal">{t[lang].receiptTitle}</p>
                <h5 className="font-bold text-sm text-brand-sage mt-1">{t[lang].receiptCafeteria}</h5>
                <p className="text-[10px] text-brand-taupe mt-0.5">{t[lang].receiptAddress}</p>
                <p className="text-[9px] text-brand-taupe mt-1">
                  {t[lang].receiptDate}: {new Date().toLocaleString()}
                </p>
              </div>

              {/* Grid Header */}
              <div className="grid grid-cols-12 font-bold mb-1 border-b border-brand-sand pb-1 italic text-brand-taupe">
                <div className="col-span-6">{isKz ? "Тағам атауы" : "Наименование"}</div>
                <div className="col-span-2 text-center">{t[lang].receiptQty}</div>
                <div className="col-span-4 text-right">{t[lang].receiptTotal}</div>
              </div>

              {/* Items lists */}
              <div className="space-y-1.5 mb-3">
                {selectedItems.map(si => (
                  <div key={si.item.id} className="grid grid-cols-12">
                    <div className="col-span-6 truncate font-sans text-[11px] text-brand-charcoal">
                      {isKz ? si.item.nameKz : si.item.nameRu}
                    </div>
                    <div className="col-span-2 text-center text-brand-taupe">{si.quantity}</div>
                    <div className="col-span-4 text-right font-bold text-brand-charcoal">{si.item.price * si.quantity} ₸</div>
                  </div>
                ))}
              </div>

              {/* Calculations footer */}
              <div className="border-t border-dashed border-brand-sand pt-3 space-y-1">
                <div className="flex justify-between text-brand-taupe text-[11px]">
                  <span>{isKz ? "Жалпы баға" : "Сумма по меню"}:</span>
                  <span>{rawTotal} ₸</span>
                </div>
                {studentDiscount && (
                  <div className="flex justify-between text-brand-terracotta text-[11px]">
                    <span>{isKz ? "Студент жеңілдігі (15%)" : "Скидка тарифа (15%)"}:</span>
                    <span>- {discountAmount} ₸</span>
                  </div>
                )}
                <div className="flex justify-between text-xs font-bold text-brand-charcoal pt-1.5 border-t border-brand-sand">
                  <span>{isKz ? "Қорытынды төлем" : "ИТОГ К ОПЛАТЕ"}:</span>
                  <span className="text-sm font-black">{finalTotal} ₸</span>
                </div>
              </div>

              {/* Centered code and mock verification */}
              <div className="text-center pt-5 mt-4 border-t border-brand-sand">
                <div className="inline-block px-3 py-1 bg-brand-sand rounded-lg text-[10px] tracking-widest text-brand-sage mb-2 font-bold">
                  * CANTEEN-ORDER-{Math.floor(1000 + Math.random() * 9000)}-OK *
                </div>
                <p className="text-[10px] text-brand-taupe uppercase italic font-bold">
                  {isKz ? "Асыңыз дәмді болсын!" : "Приятного аппетита!"}
                </p>
              </div>
            </div>

            {/* Receipt control footer */}
            <button
              onClick={() => setShowReceipt(false)}
              className="w-full mt-4 py-3 bg-brand-sage hover:bg-brand-sage/90 font-bold tracking-widest text-white text-xs rounded-xl shadow-xs cursor-pointer transition-colors text-center uppercase"
            >
              {t[lang].receiptClose}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
