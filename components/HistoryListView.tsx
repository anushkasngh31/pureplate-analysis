
import React from 'react';
import { HistoryItem } from '../types';
import { History as HistoryIcon, Clock, ChevronRight, LayoutGrid } from 'lucide-react';

interface HistoryListViewProps {
  history: HistoryItem[];
  onItemClick: (id: string) => void;
}

const HistoryListView: React.FC<HistoryListViewProps> = ({ history, onItemClick }) => {
  if (history.length === 0) {
    return (
      <div className="text-center py-20 space-y-6">
        <div className="bg-slate-50 w-20 h-20 rounded-full flex items-center justify-center mx-auto">
          <HistoryIcon className="text-slate-300 w-10 h-10" />
        </div>
        <div className="space-y-2">
          <h2 className="text-xl font-bold text-slate-800">No History Yet</h2>
          <p className="text-slate-500 max-w-xs mx-auto">Your scanned food items will appear here for easy reference.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-in slide-in-from-right-4 duration-500">
      <div className="flex items-center justify-between px-2">
        <h2 className="text-2xl font-extrabold text-slate-800">Scan History</h2>
        <span className="text-sm font-medium text-slate-400">{history.length} items</span>
      </div>

      <div className="space-y-3">
        {history.map((item) => (
          <div 
            key={item.id} 
            onClick={() => onItemClick(item.id)}
            className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm hover:border-green-200 transition-all cursor-pointer flex items-center gap-4 group"
          >
            <div className="w-16 h-16 rounded-xl overflow-hidden bg-slate-100 shrink-0">
              <img src={item.thumbnail} alt={item.productName} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
            </div>
            
            <div className="flex-1 min-w-0">
              <h3 className="font-bold text-slate-800 truncate">{item.productName || 'Unknown Product'}</h3>
              <div className="flex items-center gap-2 mt-1">
                <div className={`text-xs font-bold px-2 py-0.5 rounded ${
                  item.healthRating >= 80 ? 'bg-green-100 text-green-700' : 
                  item.healthRating >= 50 ? 'bg-amber-100 text-amber-700' : 
                  'bg-red-100 text-red-700'
                }`}>
                  {item.healthRating}/100
                </div>
                <div className="flex items-center gap-1 text-[10px] text-slate-400 font-medium">
                  <Clock className="w-3 h-3" />
                  {new Date(item.timestamp).toLocaleDateString()}
                </div>
              </div>
            </div>

            <ChevronRight className="w-5 h-5 text-slate-300 group-hover:text-green-500 transition-colors" />
          </div>
        ))}
      </div>
    </div>
  );
};

export default HistoryListView;
