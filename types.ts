
export enum IngredientSafety {
  SAFE = 'SAFE',
  CAUTION = 'CAUTION',
  AVOID = 'AVOID'
}

export interface IngredientDetail {
  name: string;
  category: string;
  safety: IngredientSafety;
  description: string;
}

export interface AnalysisResult {
  productName: string;
  healthRating: number; // 0 to 100
  ratingLabel: string; // e.g., "Excellent", "Fair", "Poor"
  summary: string;
  ingredients: IngredientDetail[];
  pros: string[];
  cons: string[];
  alternatives: string[];
  timestamp: number;
  id: string;
}

export interface HistoryItem {
  id: string;
  productName: string;
  healthRating: number;
  timestamp: number;
  thumbnail: string;
}
