export enum Category {
  SOUPS = "soups",
  MAINS = "mains",
  SIDES = "sides",
  SALADS = "salads",
  BAKERY = "bakery",
  DRINKS = "drinks"
}

export interface MenuItem {
  id: string;
  nameRu: string;
  nameKz: string;
  price: number;
  category: Category;
  calories: number;
  protein: number; // grams
  carbs: number;   // grams
  fats: number;    // grams
  isAvailable: boolean;
  isDishOfTheDay: boolean;
  descriptionRu?: string;
  descriptionKz?: string;
}

export interface SelectedItem {
  item: MenuItem;
  quantity: number;
}

export interface UserPreferences {
  maxBudget: number;
  dietType: "any" | "vegetarian" | "high-protein" | "low-calorie";
  lang: "ru" | "kz";
}

export interface AIRecommendationRequest {
  preferences: UserPreferences;
  menu: MenuItem[];
  customMessage?: string;
}

export interface AIRecommendationResponse {
  advice: string;
  suggestedItemIds: string[];
}
