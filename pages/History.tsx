import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Search, ChevronLeft, Leaf } from 'lucide-react';
import { DiagnosisHistoryItem } from '../types';

const History: React.FC = () => {
  const navigate = useNavigate();
  const [history, setHistory] = useState<DiagnosisHistoryItem[]>([]);

  useEffect(() => {
    const stored = localStorage.getItem('plantHistory');
    if (stored) {
        try {
            setHistory(JSON.parse(stored));
        } catch(e) {
            console.error(e);
        }
    }
  }, []);

  const handleItemClick = (item: DiagnosisHistoryItem) => {
     navigate('/result', { state: { diagnosis: item } });
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 pb-24 transition-colors duration-200">
       {/* Header */}
       <div className="px-6 pt-8 pb-4 flex items-center justify-between bg-white dark:bg-gray-800 sticky top-0 z-10 transition-colors">
            <button onClick={() => navigate('/')} className="p-2 -mr-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full transition-colors">
                 <Search size={24} className="text-gray-800 dark:text-white" />
            </button>
            <h1 className="text-xl font-bold text-gray-900 dark:text-white">سجل الفحص</h1>
            <button onClick={() => navigate('/')} className="p-2 -ml-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full transition-colors">
                <ArrowRight size={24} className="text-gray-800 dark:text-white" />
            </button>
        </div>

        <div className="px-4 mt-4 space-y-4">
            {history.length === 0 ? (
                <div className="flex flex-col items-center justify-center mt-20 text-gray-400 dark:text-gray-600">
                    <Leaf size={48} className="mb-4 opacity-20" />
                    <p>لا يوجد سجلات سابقة</p>
                </div>
            ) : (
                history.map((item) => (
                    <div 
                        key={item.id} 
                        onClick={() => handleItemClick(item)}
                        className="bg-white dark:bg-gray-800 p-4 rounded-3xl shadow-sm border border-gray-100 dark:border-gray-700 flex items-center justify-between active:scale-[0.98] transition-all hover:bg-gray-50 dark:hover:bg-gray-750"
                    >
                        <div className="p-2">
                             <ChevronLeft size={20} className="text-gray-400" />
                        </div>
                        
                        <div className="flex items-center gap-4 flex-1 justify-end">
                            <div className="text-right">
                                <h3 className="font-bold text-gray-800 dark:text-white">{item.diseaseName}</h3>
                                <p className="text-xs text-green-600 dark:text-green-400 mt-1">تم الفحص في {item.date}</p>
                            </div>
                            <div className="h-16 w-16 rounded-2xl overflow-hidden flex-shrink-0 bg-gray-100 dark:bg-gray-700 border border-gray-100 dark:border-gray-600">
                                {item.imageUrl ? (
                                    <img src={item.imageUrl} alt="" className="w-full h-full object-cover" />
                                ) : (
                                    <div className="w-full h-full flex items-center justify-center bg-green-50 dark:bg-gray-700 text-green-200">
                                        <Leaf />
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                ))
            )}
        </div>
    </div>
  );
};

export default History;