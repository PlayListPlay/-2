import React, { useState, useEffect } from "react";
import { Category, MenuItem, SelectedItem } from "./types";
import { INITIAL_MENU, CATEGORY_LABELS } from "./data";

// Custom local components
import CanteenHeader from "./components/CanteenHeader";
import DishCard from "./components/DishCard";
import VirtualTray from "./components/VirtualTray";
import AIAdvisor from "./components/AIAdvisor";
import AdminPanel from "./components/AdminPanel";

// Motion & Icons
import { motion, AnimatePresence } from "motion/react";
import { ChefHat, Sparkles, Filter, CheckCircle, Flame, ArrowRight, BookOpen } from "lucide-react";

export default function App() {
  // Lang state
  const [lang, setLang] = useState<"ru" | "kz">("ru");
  
  // Simulated admin panel visibility
  const [isAdmin, setIsAdmin] = useState(false);

  // Active category filter
  const [activeCategory, setActiveCategory] = useState<Category | "all">("all");

  // Load menu state (with localStorage persistence)
  const [menu, setMenu] = useState<MenuItem[]>(() => {
    try {
      const persisted = localStorage.getItem("canteen_menu_online");
      if (persisted) {
        return JSON.parse(persisted);
      }
    } catch (e) {
      console.error("Could not parse persisted menu:", e);
    }
    return INITIAL_MENU;
  });

  // Keep selected tray items state
  const [selectedItems, setSelectedItems] = useState<SelectedItem[]>(() => {
    try {
      const persistedTray = localStorage.getItem("canteen_selected_tray");
      if (persistedTray) {
        return JSON.parse(persistedTray);
      }
    } catch (e) {
      console.error("Could not parse persisted tray:", e);
    }
    return [];
  });

  // Student discount state
  const [studentDiscount, setStudentDiscount] = useState(false);

  // Synchronize menu state to localStorage
  useEffect(() => {
    localStorage.setItem("canteen_menu_online", JSON.stringify(menu));
  }, [menu]);

  // Synchronize tray state to localStorage
  useEffect(() => {
    localStorage.setItem("canteen_selected_tray", JSON.stringify(selectedItems));
  }, [selectedItems]);

  // Handlers
  const handleAddToTray = (item: MenuItem) => {
    if (!item.isAvailable) return;
    setSelectedItems((prev) => {
      const existing = prev.find((si) => si.item.id === item.id);
      if (existing) {
        return prev.map((si) =>
          si.item.id === item.id ? { ...si, quantity: si.quantity + 1 } : si
        );
      } else {
        return [...prev, { item, quantity: 1 }];
      }
    });
  };

  const handleRemoveFromTray = (item: MenuItem) => {
    setSelectedItems((prev) => {
      const existing = prev.find((si) => si.item.id === item.id);
      if (existing) {
        if (existing.quantity <= 1) {
          return prev.filter((si) => si.item.id !== item.id);
        } else {
          return prev.map((si) =>
            si.item.id === item.id ? { ...si, quantity: si.quantity - 1 } : si
          );
        }
      }
      return prev;
    });
  };

  const handleClearTray = () => {
    setSelectedItems([]);
  };

  // Add new items (Admin Mode)
  const handleAddDish = (newDish: MenuItem) => {
    setMenu((prev) => [newDish, ...prev]);
  };

  // Reset menu back to default canteen menu
  const handleResetMenu = () => {
    localStorage.removeItem("canteen_menu_online");
    setMenu(INITIAL_MENU);
    setSelectedItems([]);
  };

  // Switch availability of items (Admin Mode)
  const handleToggleAvailable = (id: string) => {
    setMenu((prev) =>
      prev.map((m) => (m.id === id ? { ...m, isAvailable: !m.isAvailable } : m))
    );
    // If turning unavailable, remove out of cart
    setSelectedItems((p) => p.filter((si) => !(si.item.id === id && !si.item.isAvailable)));
  };

  // Toggle "Dish of the day" (Admin Mode)
  const handleToggleSpecial = (id: string) => {
    setMenu((prev) =>
      prev.map((m) =>
        m.id === id ? { ...m, isDishOfTheDay: !m.isDishOfTheDay } : m
      )
    );
  };

  // Load Gemini suggestions helper
  const handleApplyRecommendedIds = (ids: string[]) => {
    // Clear first as requested/offered
    const newSelections: SelectedItem[] = [];
    ids.forEach((id) => {
      const found = menu.find((item) => item.id === id && item.isAvailable);
      if (found) {
        newSelections.push({ item: found, quantity: 1 });
      }
    });
    if (newSelections.length > 0) {
      setSelectedItems(newSelections);
    }
  };

  // Filter criteria logic
  const filteredMenu = menu.filter((item) => {
    if (activeCategory === "all") return true;
    return item.category === activeCategory;
  });

  // Extract Special dishes of the day
  const dishesOfTheDay = menu.filter((item) => item.isDishOfTheDay && item.isAvailable);

  const isKz = lang === "kz";

  const t = {
    ru: {
      allCategory: "Все блюда",
      specialTitle: "Горячие Рекомендации Дня",
      specialDesc: "Попробуйте фирменные блюда нашей кухни – свежие, сытные и приготовленные с душой.",
      menuHeader: "Меню столовой",
      menuDesc: "Выберите категорию ниже. Все цены честные, порции полноценные.",
      noItemsCategory: "В этой категории временно нет доступных блюд.",
      quickAddTips: "Нажмите кнопку «Добавить», чтобы перенести блюдо на поднос."
    },
    kz: {
      allCategory: "Барлығы",
      specialTitle: "Бүгінгі Күннің Ерекше Тойымды Тағамдары",
      specialDesc: "Аспазымыздың арнайы ұсыныстары – балғын, ыстық жəне дəстүрлі өнімдерден әзірленген.",
      menuHeader: "Асхана мәзірі",
      menuDesc: "Төмендегі санатты таңдаңыз. Бағалары қолжетімді, порциялары қанағаттанарлық.",
      noItemsCategory: "Бұл санатта уақытша қолжетімді тағамдар жоқ.",
      quickAddTips: "Тағамды науаға салып, бағасын есептеу үшін «Қосу» түймесін басыңыз."
    }
  };

  return (
    <div className="min-h-screen bg-brand-cream text-brand-charcoal font-sans flex flex-col selection:bg-brand-sand selection:text-brand-charcoal">
      {/* Canteen Header Toolbar */}
      <CanteenHeader
        lang={lang}
        setLang={setLang}
        isAdmin={isAdmin}
        setIsAdmin={setIsAdmin}
      />

      {/* Main Container Wrapper */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 py-8 sm:px-6 lg:px-8">
        
        {/* Admin Panel (If Active) */}
        {isAdmin && (
          <AdminPanel
            lang={lang}
            menu={menu}
            onAddDish={handleAddDish}
            onResetMenu={handleResetMenu}
          />
        )}

        {/* 1. Hot Recommendations (Dishes of the Day / Күн тағамдары) Section */}
        {dishesOfTheDay.length > 0 && (
          <section className="bg-brand-sage/10 border border-brand-sage/25 rounded-[32px] p-6 sm:p-7 mb-8 relative overflow-hidden shadow-sm">
            <div className="absolute -right-12 -top-12 opacity-10 pointer-events-none transform rotate-12">
              <ChefHat size={160} className="text-brand-sage" />
            </div>

            <div className="relative z-10">
              <div className="flex items-center gap-2 mb-2">
                <span className="p-1.5 bg-brand-sage text-white rounded-lg">
                  <Sparkles className="w-4 h-4 text-brand-sand" />
                </span>
                <h2 className="text-lg font-serif italic text-brand-charcoal tracking-wide">
                  {t[lang].specialTitle}
                </h2>
              </div>
              <p className="text-xs text-brand-taupe font-semibold mb-5 max-w-2xl leading-relaxed">
                {t[lang].specialDesc}
              </p>

              {/* Grid of Dishes of the Day */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {dishesOfTheDay.slice(0, 3).map((dish) => {
                  const qty = selectedItems.find((si) => si.item.id === dish.id)?.quantity || 0;
                  return (
                    <DishCard
                      key={dish.id}
                      dish={dish}
                      lang={lang}
                      quantityInTray={qty}
                      onAddToTray={handleAddToTray}
                      onRemoveFromTray={handleRemoveFromTray}
                      isAdmin={isAdmin}
                      onToggleAvailable={handleToggleAvailable}
                      onToggleSpecial={handleToggleSpecial}
                    />
                  );
                })}
              </div>
            </div>
          </section>
        )}

        {/* 2. Unified Dual Grid Layout (Menu List vs Virtual Tray wood calculator) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* LEFT PANEL: Categories Filter & Dish Catalog Grid (7 Columns) */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            
            {/* Catalog Info header */}
            <div>
              <h2 className="text-3xl font-serif italic text-brand-charcoal tracking-tight">
                {t[lang].menuHeader}
              </h2>
              <p className="text-xs text-brand-taupe font-semibold mt-1 font-sans">
                {t[lang].menuDesc}
              </p>
            </div>

            {/* Scrollable Categories Navigation Row */}
            <div className="flex flex-wrap items-center gap-2 border-b border-brand-sand pb-4" id="category-navigation-row">
              {/* Reset Category Button (ALL) */}
              <button
                onClick={() => setActiveCategory("all")}
                className={`flex items-center gap-1.5 px-4.5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                  activeCategory === "all"
                    ? "bg-brand-sage text-white shadow-md border border-brand-sage"
                    : "bg-white text-brand-charcoal border border-brand-sand hover:bg-brand-cream"
                }`}
              >
                <BookOpen className="w-3.5 h-3.5" />
                <span>{t[lang].allCategory} ({menu.length})</span>
              </button>

              {/* Categoric Iteration Buttons */}
              {Object.values(Category).map((cat) => {
                const count = menu.filter((dish) => dish.category === cat).length;
                const label = CATEGORY_LABELS[lang][cat];
                return (
                  <button
                    key={cat}
                    onClick={() => setActiveCategory(cat)}
                    className={`px-4.5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                      activeCategory === cat
                        ? "bg-brand-sage text-white shadow-md border border-brand-sage"
                        : "bg-white text-brand-charcoal border border-brand-sand hover:bg-brand-cream"
                    }`}
                  >
                    <span>{label} ({count})</span>
                  </button>
                );
              })}
            </div>

            {/* Grid of items match Category & Filters */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6" id="dishes-grid">
              {filteredMenu.length > 0 ? (
                filteredMenu.map((dish) => {
                  const qty = selectedItems.find((si) => si.item.id === dish.id)?.quantity || 0;
                  return (
                    <DishCard
                      key={dish.id}
                      dish={dish}
                      lang={lang}
                      quantityInTray={qty}
                      onAddToTray={handleAddToTray}
                      onRemoveFromTray={handleRemoveFromTray}
                      isAdmin={isAdmin}
                      onToggleAvailable={handleToggleAvailable}
                      onToggleSpecial={handleToggleSpecial}
                    />
                  );
                })
              ) : (
                <div className="col-span-full py-12 text-center bg-white border border-brand-sand rounded-3xl">
                  <p className="text-sm font-semibold text-brand-taupe font-sans">
                    {t[lang].noItemsCategory}
                  </p>
                </div>
              )}
            </div>

            {/* Quick explanatory footer tip */}
            <div className="p-4 bg-white/60 rounded-2xl border border-brand-sand text-brand-taupe text-[11px] font-semibold leading-relaxed font-sans">
              ℹ️ {t[lang].quickAddTips}
            </div>
          </div>

          {/* RIGHT PANEL: Wood Tray POS Simulator & Smart AI Assistant (5 Columns) */}
          <div className="lg:col-span-5 flex flex-col gap-8 sticky top-28 z-10">
            
            {/* Visual Timber Tray & Receipt Bill Component */}
            <VirtualTray
              selectedItems={selectedItems}
              lang={lang}
              onAddToTray={handleAddToTray}
              onRemoveFromTray={handleRemoveFromTray}
              onClearTray={handleClearTray}
              studentDiscount={studentDiscount}
              setStudentDiscount={setStudentDiscount}
            />

            {/* Smart Gemini Nutrient Advisor Widget */}
            <AIAdvisor
              lang={lang}
              menu={menu}
              onApplyRecommendedIds={handleApplyRecommendedIds}
            />

          </div>

        </div>

      </main>

      {/* App structural footer */}
      <footer className="bg-white border-t border-brand-sand mt-20 py-8 text-center text-xs text-brand-taupe font-mono">
        <div className="max-w-7xl mx-auto px-4">
          <p>© 2026 Асхана 2.0 Онлайн-Мәзір. Все права зарезервированы / Барлық құқықтар қорғалған</p>
          <p className="mt-1 text-[10px] text-brand-taupe font-sans font-bold">
            Дизайн концепты: Сбалансированное питание в учебных заведениях Республики Казахстан
          </p>
        </div>
      </footer>
    </div>
  );
}
