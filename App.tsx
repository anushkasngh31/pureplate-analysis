
import React, { useState, useEffect } from 'react';
import { Camera, Upload, History, ChevronLeft, Search, ShieldCheck, Info, RefreshCw, Star } from 'lucide-react';
import { analyzeIngredients } from './geminiService';
import { AnalysisResult, HistoryItem } from './types';
import AnalysisView from './components/AnalysisView';
import HistoryListView from './components/HistoryListView';
import FileUploader from './components/FileUploader';
import CameraScanner from './components/CameraScanner';

const App: React.FC = () => {
  const [view, setView] = useState<'home' | 'scan' | 'upload' | 'analysis' | 'history'>('home');
  const [loading, setLoading] = useState(false);
  const [currentResult, setCurrentResult] = useState<AnalysisResult | null>(null);
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const savedHistory = localStorage.getItem('pureplate_history');
    if (savedHistory) {
      setHistory(JSON.parse(savedHistory));
    }
  }, []);

  const saveToHistory = (result: AnalysisResult, thumbnail: string) => {
    const newItem: HistoryItem = {
      id: result.id,
      productName: result.productName,
      healthRating: result.healthRating,
      timestamp: result.timestamp,
      thumbnail
    };
    const updatedHistory = [newItem, ...history].slice(0, 20); // Keep last 20
    setHistory(updatedHistory);
    localStorage.setItem('pureplate_history', JSON.stringify(updatedHistory));
  };

  const handleImageInput = async (base64Image: string) => {
    setLoading(true);
    setError(null);
    setView('analysis');
    try {
      const result = await analyzeIngredients(base64Image);
      setCurrentResult(result);
      saveToHistory(result, base64Image);
    } catch (err) {
      setError('Failed to analyze the image. Please make sure the ingredient label is clear and try again.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const loadHistoryItem = (id: string) => {
    // In a real app we'd store full results, here we just show the metadata
    // For demo purposes, we'll just alert that this would load the full detail
    alert("In this demo, history items show basic stats. Full re-analysis would occur in a production app.");
  };

  return (
    <div className="min-h-screen gradient-bg text-slate-900 pb-20">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-md sticky top-0 z-50 border-b border-slate-100">
        <div className="max-w-xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2" onClick={() => setView('home')}>
            <div className="w-8 h-8 bg-green-600 rounded-lg flex items-center justify-center">
              <ShieldCheck className="text-white w-5 h-5" />
            </div>
            <span className="font-bold text-xl tracking-tight">PurePlate</span>
          </div>
          {view !== 'home' && (
            <button 
              onClick={() => setView('home')}
              className="p-2 hover:bg-slate-100 rounded-full transition-colors"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
          )}
        </div>
      </header>

      <main className="max-w-xl mx-auto px-4 py-6">
        {view === 'home' && (
          <div className="space-y-8 animate-in fade-in duration-500">
            <div className="text-center space-y-2">
              <h1 className="text-3xl font-extrabold text-slate-800">Know Your Food</h1>
              <p className="text-slate-500">Upload a photo of any ingredient label for an instant health check.</p>
            </div>

            <div className="grid grid-cols-1 gap-4">
              <button 
                onClick={() => setView('scan')}
                className="flex items-center gap-4 p-6 bg-green-600 text-white rounded-2xl shadow-lg shadow-green-100 hover:bg-green-700 transition-all group"
              >
                <div className="bg-white/20 p-3 rounded-xl group-hover:scale-110 transition-transform">
                  <Camera className="w-8 h-8" />
                </div>
                <div className="text-left">
                  <div className="font-bold text-lg">Snap & Scan</div>
                  <div className="text-green-50 text-sm">Use your camera at the store</div>
                </div>
              </button>

              <button 
                onClick={() => setView('upload')}
                className="flex items-center gap-4 p-6 bg-white border border-slate-200 rounded-2xl shadow-sm hover:border-green-300 transition-all group"
              >
                <div className="bg-green-50 p-3 rounded-xl group-hover:scale-110 transition-transform">
                  <Upload className="w-8 h-8 text-green-600" />
                </div>
                <div className="text-left">
                  <div className="font-bold text-lg text-slate-800">Upload Photo</div>
                  <div className="text-slate-500 text-sm">Choose from your gallery</div>
                </div>
              </button>
            </div>

            <div className="bg-blue-50 border border-blue-100 rounded-2xl p-4 flex gap-4 items-start">
              <Info className="w-6 h-6 text-blue-500 shrink-0 mt-0.5" />
              <div>
                <h4 className="font-bold text-blue-900">How it works</h4>
                <p className="text-blue-800 text-sm opacity-80 leading-relaxed">
                  Our AI identifies ingredients like hidden sugars, artificial colors, and harmful additives to give you a transparent view of what you're eating.
                </p>
              </div>
            </div>

            {history.length > 0 && (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="font-bold text-lg flex items-center gap-2">
                    <History className="w-5 h-5 text-slate-400" /> Recent Checks
                  </h3>
                  <button onClick={() => setView('history')} className="text-sm text-green-600 font-medium">View All</button>
                </div>
                <div className="space-y-3">
                  {history.slice(0, 3).map((item) => (
                    <div 
                      key={item.id} 
                      className="flex items-center gap-4 p-3 bg-white rounded-xl border border-slate-100 hover:border-slate-200 cursor-pointer"
                      onClick={() => setView('history')}
                    >
                      <img src={item.thumbnail} alt={item.productName} className="w-12 h-12 rounded-lg object-cover bg-slate-100" />
                      <div className="flex-1 min-w-0">
                        <div className="font-bold text-slate-800 truncate">{item.productName || 'Unknown Product'}</div>
                        <div className="text-xs text-slate-400">{new Date(item.timestamp).toLocaleDateString()}</div>
                      </div>
                      <div className={`px-2 py-1 rounded-md text-xs font-bold ${item.healthRating >= 80 ? 'bg-green-100 text-green-700' : item.healthRating >= 50 ? 'bg-amber-100 text-amber-700' : 'bg-red-100 text-red-700'}`}>
                        {item.healthRating}/100
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {view === 'scan' && (
          <CameraScanner onCapture={handleImageInput} onCancel={() => setView('home')} />
        )}

        {view === 'upload' && (
          <FileUploader onFileSelected={handleImageInput} onCancel={() => setView('home')} />
        )}

        {view === 'analysis' && (
          <AnalysisView 
            result={currentResult} 
            loading={loading} 
            error={error} 
            onRetry={() => setView('home')} 
          />
        )}

        {view === 'history' && (
          <HistoryListView history={history} onItemClick={loadHistoryItem} />
        )}
      </main>

      {/* Bottom Nav (Mobile Only) */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-slate-100 h-16 flex items-center justify-around px-4 z-50">
        <button 
          onClick={() => setView('home')}
          className={`flex flex-col items-center gap-1 ${view === 'home' ? 'text-green-600' : 'text-slate-400'}`}
        >
          <Search className="w-5 h-5" />
          <span className="text-[10px] font-medium">Scan</span>
        </button>
        <button 
          onClick={() => setView('history')}
          className={`flex flex-col items-center gap-1 ${view === 'history' ? 'text-green-600' : 'text-slate-400'}`}
        >
          <History className="w-5 h-5" />
          <span className="text-[10px] font-medium">History</span>
        </button>
      </nav>
    </div>
  );
};

export default App;
