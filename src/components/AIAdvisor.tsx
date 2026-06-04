import React, { useState } from "react";
import { MenuItem, UserPreferences } from "../types";
import { Sparkles, Loader2, Coins, Leaf, Dumbbell, Flame, Check, HelpCircle } from "lucide-react";

interface AIAdvisorProps {
  lang: "ru" | "kz";
  menu: MenuItem[];
  onApplyRecommendedIds: (ids: string[]) => void;
}

export default function AIAdvisor({
  lang,
  menu,
  onApplyRecommendedIds
}: AIAdvisorProps) {
  const isKz = lang === "kz";

  const [budget, setBudget] = useState(1500);
  const [diet, setDiet] = useState<"any" | "vegetarian" | "high-protein" | "low-calorie">("any");
  const [customMsg, setCustomMsg] = useState("");
  const [loading, setLoading] = useState(false);
  const [advice, setAdvice] = useState<string | null>(null);
  const [suggestedIds, setSuggestedIds] = useState<string[]>([]);
  const [error, setError] = useState<string | null>(null);

  const t = {
    ru: {
      advisorTitle: "ИИ Ассистент «Ақылды Аспаз»",
      advisorDesc: "Наш умный нутрициолог подберет сбалансированное меню под ваши цели и бюджет в тенге.",
      targetBudget: "Ваш бюджет на обед:",
      dietaryGoal: "Диетическая цель:",
      dietAny: "Любое блюдо",
      dietVeg: "Вегетарианское",
      dietHighProt: "Высокобелковое",
      dietLowCal: "Малокалорийное",
      customPlaceholder: "Напишите пожелание... (например: хочу горячий острый суп с чаем или что-то национальное)",
      askBtn: "Подобрать лучший обед",
      applyBtn: "🛒 Положить весь обед на поднос",
      errorMsg: "Не удалось получить рекомендации. Пожалуйста, попробуйте еще раз.",
      adviceHeader: "ИИ Рекомендация:",
      predefinedPrompts: [
        "Хочу казахские национальные блюда",
        "Легкий обед без майонеза",
        "Максимально сытно за небольшие деньги"
      ],
      copiedSuccess: "Рецепт применен!"
    },
    kz: {
      advisorTitle: "ИИ Кеңесші «Ақылды Аспаз»",
      advisorDesc: "Үздік тағамтанушы сіздің бюджетіңіз бен калория талаптарыңызға сай жиынтықты таңдайды.",
      targetBudget: "Түскі ас бюджетіңіз:",
      dietaryGoal: "Тағам талғамы немесе мақсаты:",
      dietAny: "Кез келген",
      dietVeg: "Етсіз (Вегетариандық)",
      dietHighProt: "Ақуызы көп (Тойымды)",
      dietLowCal: "Калориясы аз (Диета)",
      customPlaceholder: "Арнайы сұраныс... (мысалы: ұлттық тағамдар, ыстық сорпа және бауырсақ болса)",
      askBtn: "Оңтайлы тамақты жинақтау",
      applyBtn: "🛒 Мәзірді науаға орналастыру",
      errorMsg: "Ұсыныстарды алу мүмкін болмады. Қайта байқап көріңіз.",
      adviceHeader: "ИИ Кеңесі және Мәзір:",
      predefinedPrompts: [
        "Қазақтың ұлттық тағамдары болсын",
        "Майонезсіз, жеңіл салат пен сорпа",
        "Бюджетті барынша үнемдеуші мәзір"
      ],
      copiedSuccess: "Тағамдар науаға салынды!"
    }
  };

  const handleAskAI = async () => {
    setLoading(true);
    setError(null);
    setAdvice(null);
    setSuggestedIds([]);

    const preferences: UserPreferences = {
      maxBudget: budget,
      dietType: diet,
      lang: lang
    };

    try {
      const response = await fetch("/api/recommend", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          preferences,
          menu,
          customMessage: customMsg
        })
      });

      if (!response.ok) {
        throw new Error("API call failed.");
      }

      const data = await response.json();
      setAdvice(data.advice);
      setSuggestedIds(data.suggestedItemIds || []);
    } catch (err) {
      console.error(err);
      setError(t[lang].errorMsg);
    } finally {
      setLoading(false);
    }
  };

  const handleApply = () => {
    if (suggestedIds.length > 0) {
      onApplyRecommendedIds(suggestedIds);
    }
  };

  return (
    <div className="bg-white rounded-2xl border border-brand-sand/80 shadow-xs p-5" id="ai-advisor-panel">
      {/* Title Section */}
      <div className="flex items-center gap-2 mb-2">
        <div className="p-1.5 bg-brand-sage text-white rounded-lg">
          <Sparkles className="w-4 h-4 animate-pulse" />
        </div>
        <h4 className="text-sm font-bold text-brand-charcoal tracking-tight font-sans uppercase">
          {t[lang].advisorTitle}
        </h4>
      </div>
      <p className="text-xs text-brand-taupe leading-relaxed mb-4 font-sans font-medium">
        {t[lang].advisorDesc}
      </p>

      {/* Sliders and fields */}
      <div className="space-y-4">
        {/* Budget */}
        <div>
          <div className="flex justify-between items-center text-xs font-mono mb-1.5 text-brand-charcoal">
            <span className="flex items-center gap-1 font-bold uppercase tracking-wider">
              <Coins className="w-4 h-4 text-brand-sage" />
              {t[lang].targetBudget}
            </span>
            <span className="font-bold text-brand-terracotta text-sm">{budget} ₸</span>
          </div>
          <input
            type="range"
            min="400"
            max="4000"
            step="100"
            value={budget}
            onChange={(e) => setBudget(Number(e.target.value))}
            className="w-full h-1.5 bg-brand-sand accent-brand-terracotta rounded-lg cursor-pointer"
          />
          <div className="flex justify-between text-[10px] font-mono text-brand-taupe mt-1">
            <span>400 ₸</span>
            <span>2200 ₸</span>
            <span>4000 ₸</span>
          </div>
        </div>

        {/* Dietary goal tabs */}
        <div>
          <span className="block text-xs font-bold text-brand-charcoal uppercase tracking-wider mb-2 font-sans">
            {t[lang].dietaryGoal}
          </span>
          <div className="grid grid-cols-2 gap-2">
            {[
              { id: "any", label: t[lang].dietAny, icon: Coins },
              { id: "vegetarian", label: t[lang].dietVeg, icon: Leaf },
              { id: "high-protein", label: t[lang].dietHighProt, icon: Dumbbell },
              { id: "low-calorie", label: t[lang].dietLowCal, icon: Flame }
            ].map((d) => {
              const Icon = d.icon;
              return (
                <button
                  key={d.id}
                  onClick={() => setDiet(d.id as any)}
                  className={`flex items-center gap-1.5 justify-center p-2.5 rounded-xl border text-xs font-sans font-bold cursor-pointer transition-all ${
                    diet === d.id
                      ? "bg-brand-sage text-white border-brand-sage"
                      : "bg-white text-brand-charcoal border-brand-sand hover:bg-brand-cream"
                  }`}
                  type="button"
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{d.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Custom text query */}
        <div>
          <textarea
            value={customMsg}
            onChange={(e) => setCustomMsg(e.target.value)}
            placeholder={t[lang].customPlaceholder}
            className="w-full p-3 bg-white border border-brand-sand rounded-xl text-xs font-sans text-brand-charcoal placeholder-brand-taupe/70 focus:border-brand-sage focus:outline-hidden leading-relaxed resize-none h-18"
          />

          {/* Prompt chips suggestions */}
          <div className="flex flex-wrap gap-1.5 mt-2">
            {t[lang].predefinedPrompts.map((p, idx) => (
              <button
                key={idx}
                onClick={() => setCustomMsg(p)}
                className="text-[10px] bg-brand-sand/40 hover:bg-brand-sand hover:text-brand-charcoal text-brand-taupe rounded-lg px-2.5 py-1 font-sans transition-colors cursor-pointer"
                type="button"
              >
                {p}
              </button>
            ))}
          </div>
        </div>

        {/* Action Ask Button */}
        <button
          onClick={handleAskAI}
          disabled={loading}
          className="w-full flex items-center justify-center gap-2 py-3.5 bg-brand-sage hover:bg-[#4d553a] disabled:bg-brand-sage/40 text-white font-bold tracking-wider uppercase text-xs rounded-xl shadow-xs cursor-pointer transition-colors"
          type="button"
          id="ask-ai-button"
        >
          {loading ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin text-white" />
              <span>{isKz ? "ЖҮЙЕ ЕСЕПТЕП ЖАТЫР..." : "ИИ АНАЛИЗИРУЕТ МЕНЮ..."}</span>
            </>
          ) : (
            <>
              <Sparkles className="w-4 h-4 text-brand-sand" />
              <span>{t[lang].askBtn}</span>
            </>
          )}
        </button>

        {/* Errors section */}
        {error && (
          <div className="p-3 bg-red-50 border border-red-100 text-red-700 text-xs rounded-lg">
            {error}
          </div>
        )}

        {/* Advice Outputs section */}
        {advice && (
          <div className="p-4 bg-brand-cream border border-brand-sand shadow-inner rounded-xl animate-fade-in text-xs">
            <span className="block font-black text-brand-terracotta uppercase tracking-widest text-[10px] mb-2 font-sans">
              ✨ {t[lang].adviceHeader}
            </span>
            <p className="text-brand-charcoal leading-relaxed font-sans font-medium whitespace-pre-line bg-white/80 p-3 rounded-lg border border-brand-sand">
              {advice}
            </p>

            {/* List matched recommended item names */}
            {suggestedIds.length > 0 && (
              <div className="mt-3 pt-3 border-t border-dashed border-brand-sand">
                <span className="block text-brand-taupe font-bold uppercase tracking-wider text-[9px] mb-2 font-mono">
                  {isKz ? "Ұсынылатын тағамдар тізімі:" : "Рекомендуемые блюда:"}
                </span>
                <div className="flex flex-wrap gap-1.5 mb-3">
                  {suggestedIds.map((id) => {
                    const dish = menu.find((m) => m.id === id);
                    if (!dish) return null;
                    return (
                      <span
                        key={id}
                        className="inline-flex items-center gap-1 bg-white border border-brand-sand text-brand-charcoal text-[10px] font-sans font-bold px-2.5 py-1 rounded-full shadow-2xs"
                      >
                        <Check className="w-3.5 h-3.5 text-brand-terracotta" />
                        {isKz ? dish.nameKz : dish.nameRu} ({dish.price} ₸)
                      </span>
                    );
                  })}
                </div>

                {/* Apply match trigger */}
                <button
                  onClick={handleApply}
                  className="w-full py-2.5 bg-brand-terracotta hover:brightness-110 text-white font-bold tracking-widest text-[11px] uppercase rounded-xl hover:shadow-xs transition-all cursor-pointer flex items-center justify-center gap-1"
                  type="button"
                >
                  <span>{t[lang].applyBtn}</span>
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
