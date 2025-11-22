import React, { useRef, useState } from 'react';
import { Camera, Image as ImageIcon, ScanLine, Lightbulb, Settings } from 'lucide-react';
import { analyzePlantImage } from '../services/geminiService';
import { useNavigate } from 'react-router-dom';
import { PlantDiagnosis } from '../types';

const Home: React.FC = () => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsLoading(true);
    try {
      const reader = new FileReader();
      reader.onloadend = async () => {
        const base64String = reader.result as string;
        
        // Analyze via Gemini
        const diagnosis = await analyzePlantImage(base64String);
        
        // Navigate to results with state
        navigate('/result', { 
          state: { 
            diagnosis: { ...diagnosis, imageUrl: base64String } 
          } 
        });
      };
      reader.readAsDataURL(file);
    } catch (error) {
      console.error("Analysis failed", error);
      alert("حدث خطأ أثناء تحليل الصورة. يرجى المحاولة مرة أخرى.");
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 pb-24 relative overflow-hidden transition-colors duration-200">
      {/* Header */}
      <div className="flex justify-between items-center p-6 pt-8">
        <div className="flex flex-col">
            <h1 className="text-2xl font-bold text-gray-800 dark:text-white">تشخيص النبات</h1>
            <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">افحص نباتاتك بسهولة</p>
        </div>
        <button 
            onClick={() => navigate('/settings')}
            className="p-2 bg-white dark:bg-gray-800 rounded-full shadow-sm text-gray-600 dark:text-gray-300 hover:text-green-600 dark:hover:text-green-400 transition-colors"
        >
            <Settings size={24} />
        </button>
      </div>

      {/* Main Content */}
      <div className="flex flex-col items-center justify-center mt-8 px-4">
        <h2 className="text-3xl font-extrabold text-gray-900 dark:text-white mb-2">أهلاً بك!</h2>
        <p className="text-gray-500 dark:text-gray-400 mb-10">لنبداً بفحص نبتتك واكتشاف ما بها.</p>

        {/* Scanner Circle Animation */}
        <div className="relative w-64 h-64 flex items-center justify-center mb-12">
          <div className={`absolute w-full h-full bg-green-500 opacity-10 rounded-full ${isLoading ? 'animate-ping' : ''}`}></div>
          <div className={`absolute w-48 h-48 bg-green-500 opacity-20 rounded-full ${isLoading ? 'animate-pulse' : ''}`}></div>
          <div className="relative w-32 h-32 bg-primary rounded-full flex items-center justify-center shadow-xl shadow-green-200 dark:shadow-green-900/20 z-10 overflow-hidden">
             {isLoading ? (
                 <div className="flex flex-col items-center animate-pulse">
                     <ScanLine size={48} className="text-white mb-2" />
                     <span className="text-white text-xs">جاري التحليل...</span>
                 </div>
             ) : (
                <Camera size={56} className="text-white" />
             )}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="w-full max-w-xs space-y-4">
          <button 
            onClick={() => fileInputRef.current?.click()}
            className="w-full bg-primary hover:bg-green-600 text-white font-bold py-4 rounded-2xl shadow-lg shadow-green-200 dark:shadow-green-900/30 flex items-center justify-center gap-3 transition-transform transform active:scale-95"
            disabled={isLoading}
          >
            <ScanLine size={24} />
            <span>امسح النبتة الآن</span>
          </button>

          <div className="grid grid-cols-2 gap-4">
            <button 
                onClick={() => fileInputRef.current?.click()}
                className="bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-200 font-semibold py-3 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 flex items-center justify-center gap-2 hover:bg-gray-50 dark:hover:bg-gray-750 transition-colors"
                disabled={isLoading}
            >
                <Camera size={20} className="text-primary" />
                <span>التقط صورة</span>
            </button>
            <button 
                onClick={() => fileInputRef.current?.click()}
                className="bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-200 font-semibold py-3 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 flex items-center justify-center gap-2 hover:bg-gray-50 dark:hover:bg-gray-750 transition-colors"
                disabled={isLoading}
            >
                <ImageIcon size={20} className="text-primary" />
                <span>رفع صورة</span>
            </button>
          </div>
        </div>

        <input 
            type="file" 
            accept="image/*"
            className="hidden"
            ref={fileInputRef}
            onChange={handleFileSelect}
        />

        {/* Tip Card */}
        <div className="mt-10 w-full max-w-xs bg-white dark:bg-gray-800 p-4 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 flex items-center gap-4 transition-colors">
            <div className="w-12 h-12 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center flex-shrink-0">
                <Lightbulb className="text-primary" size={24} />
            </div>
            <div>
                <h4 className="font-bold text-sm text-gray-800 dark:text-gray-200 mb-1">نصيحة اليوم</h4>
                <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed">
                    تأكد من سقي نباتاتك بانتظام ولكن تجنب الإفراط في الماء لتفادي تعفن الجذور.
                </p>
            </div>
        </div>
      </div>
    </div>
  );
};

export default Home;