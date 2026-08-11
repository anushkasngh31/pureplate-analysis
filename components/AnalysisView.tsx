
import React from 'react';
import { AnalysisResult, IngredientSafety } from '../types';
import { AlertTriangle, CheckCircle2, XCircle, Info, RefreshCw, Star, ArrowRight, ShieldCheck } from 'lucide-react';

interface AnalysisViewProps {
  result: AnalysisResult | null;
  loading: boolean;
  error: string | null;
  onRetry: () => void;
}

const AnalysisView: React.FC<AnalysisViewProps> = ({ result, loading, error, onRetry }) => {
  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-20 space-y-6">
        <div className="relative">
          <div className="w-20 h-20 border-4 border-green-100 border-t-green-600 rounded-full animate-spin"></div>
          {/* Fix: Added ShieldCheck to the imports above */}
          <ShieldCheck className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-green-600 w-8 h-8" />
        </div>
        <div className="text-center space-y-2">
          <h2 className="text-xl font-bold animate-pulse">Analyzing Ingredients...</h2>
          <p className="text-slate-500">Comparing with nutritional standards</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-20 space-y-6">
        <div className="bg-red-50 w-20 h-20 rounded-full flex items-center justify-center mx-auto">
          <AlertTriangle className="text-red-600 w-10 h-10" />
        </div>
        <div className="space-y-2">
          <h2 className="text-xl font-bold text-slate-800">Oops! Analysis Failed</h2>
          <p className="text-slate-500 max-w-xs mx-auto">{error}</p>
        </div>
        <button 
          onClick={onRetry}
          className="bg-green-600 text-white px-8 py-3 rounded-full font-bold shadow-lg hover:bg-green-700 transition-all flex items-center gap-2 mx-auto"
        >
          <RefreshCw className="w-5 h-5" /> Try Again
        </button>
      </div>
    );
  }

  if (!result) return null;

  const getSafetyIcon = (safety: IngredientSafety) => {
    switch (safety) {
      case IngredientSafety.SAFE: return <CheckCircle2 className="w-5 h-5 text-green-500" />;
      case IngredientSafety.CAUTION: return <AlertTriangle className="w-5 h-5 text-amber-500" />;
      case IngredientSafety.AVOID: return <XCircle className="w-5 h-5 text-red-500" />;
    }
  };

  const getRatingColor = (score: number) => {
    if (score >= 80) return 'text-green-600';
    if (score >= 50) return 'text-amber-600';
    return 'text-red-600';
  };

  return (
    <div className="space-y-8 animate-in slide-in-from-bottom-4 duration-700">
      {/* Score Header */}
      <div className="bg-white rounded-3xl p-8 text-center shadow-xl shadow-slate-100 border border-slate-50 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-green-50 rounded-bl-full -z-0 opacity-50"></div>
        <div className="relative z-10">
          <h2 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-2">Health Rating</h2>
          <div className="flex items-center justify-center gap-2 mb-2">
            <span className={`text-7xl font-black ${getRatingColor(result.healthRating)}`}>
              {result.healthRating}
            </span>
            <span className="text-2xl font-bold text-slate-300">/100</span>
          </div>
          <div className={`inline-block px-4 py-1.5 rounded-full font-bold text-sm bg-slate-50 ${getRatingColor(result.healthRating)}`}>
            {result.ratingLabel}
          </div>
          <h3 className="mt-6 text-xl font-bold text-slate-800">{result.productName}</h3>
          <p className="mt-3 text-slate-600 leading-relaxed text-sm">{result.summary}</p>
        </div>
      </div>

      {/* Pros & Cons */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-green-50/50 p-6 rounded-2xl border border-green-100/50">
          <h4 className="flex items-center gap-2 font-bold text-green-800 mb-4">
            <CheckCircle2 className="w-5 h-5" /> Benefits
          </h4>
          <ul className="space-y-3">
            {result.pros.map((pro, i) => (
              <li key={i} className="flex gap-2 text-sm text-green-700">
                <span className="w-1.5 h-1.5 bg-green-500 rounded-full mt-1.5 shrink-0"></span>
                {pro}
              </li>
            ))}
          </ul>
        </div>
        <div className="bg-red-50/50 p-6 rounded-2xl border border-red-100/50">
          <h4 className="flex items-center gap-2 font-bold text-red-800 mb-4">
            <AlertTriangle className="w-5 h-5" /> Concerns
          </h4>
          <ul className="space-y-3">
            {result.cons.map((con, i) => (
              <li key={i} className="flex gap-2 text-sm text-red-700">
                <span className="w-1.5 h-1.5 bg-red-500 rounded-full mt-1.5 shrink-0"></span>
                {con}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Ingredient Breakdown */}
      <div className="space-y-4">
        <h3 className="font-bold text-lg px-2">Ingredient Analysis</h3>
        <div className="space-y-3">
          {result.ingredients.map((ing, i) => (
            <div key={i} className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm flex gap-4">
              <div className="shrink-0 mt-0.5">
                {getSafetyIcon(ing.safety as IngredientSafety)}
              </div>
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="font-bold text-slate-800">{ing.name}</span>
                  <span className="text-[10px] px-1.5 py-0.5 bg-slate-100 text-slate-500 rounded uppercase font-bold tracking-tight">
                    {ing.category}
                  </span>
                </div>
                <p className="text-sm text-slate-500 leading-snug">{ing.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Alternatives */}
      <div className="bg-slate-900 rounded-3xl p-6 text-white overflow-hidden relative">
        <Star className="absolute top-4 right-4 text-amber-400 w-12 h-12 opacity-20" />
        <h4 className="font-bold text-xl mb-4">Healthier Choices</h4>
        <div className="space-y-3">
          {result.alternatives.map((alt, i) => (
            <div key={i} className="flex items-center gap-3 bg-white/10 p-3 rounded-xl border border-white/10">
              <ArrowRight className="text-green-400 w-5 h-5 shrink-0" />
              <span className="text-slate-200">{alt}</span>
            </div>
          ))}
        </div>
      </div>

      <button 
        onClick={onRetry}
        className="w-full py-4 rounded-2xl border-2 border-dashed border-slate-200 text-slate-400 font-bold hover:bg-white transition-colors"
      >
        Scan Another Item
      </button>
    </div>
  );
};

export default AnalysisView;
