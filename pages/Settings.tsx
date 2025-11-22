import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Trash2, Info, Bell, ChevronLeft, Moon, Sun } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';

const Settings: React.FC = () => {
  const navigate = useNavigate();
  const { theme, setTheme } = useTheme();

  const handleClearHistory = () => {
    if (window.confirm('هل أنت متأكد من رغبتك في مسح جميع السجلات؟ هذا الإجراء لا يمكن التراجع عنه.')) {
      localStorage.removeItem('plantHistory');
      alert('تم مسح السجل بنجاح');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 pb-24 transition-colors duration-200">
      {/* Header */}
      <div className="px-6 py-6 flex items-center justify-between bg-white dark:bg-gray-800 sticky top-0 z-10 shadow-sm dark:shadow-gray-900/50 transition-colors">
         <button onClick={() => navigate('/')} className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full transition-colors">
            <ArrowRight size={24} className="text-gray-800 dark:text-white" />
        </button>
        <h1 className="text-xl font-bold text-gray-900 dark:text-white">الإعدادات</h1>
        <div className="w-10"></div>
      </div>

      <div className="px-6 mt-6 space-y-6">
        
        {/* Section: Appearance */}
        <div>
            <h3 className="text-gray-500 dark:text-gray-400 text-sm font-bold mb-3 pr-2">المظهر</h3>
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 overflow-hidden p-2 flex gap-2">
                <button 
                  onClick={() => setTheme('light')}
                  className={`flex-1 py-3 px-4 rounded-xl flex items-center justify-center gap-2 transition-all ${
                    theme === 'light' 
                      ? 'bg-gray-100 text-gray-900 font-bold shadow-inner' 
                      : 'text-gray-500 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-700'
                  }`}
                >
                   <Sun size={20} className={theme === 'light' ? 'text-orange-500' : ''} />
                   <span>فاتح</span>
                </button>
                <button 
                  onClick={() => setTheme('dark')}
                  className={`flex-1 py-3 px-4 rounded-xl flex items-center justify-center gap-2 transition-all ${
                    theme === 'dark' 
                      ? 'bg-gray-700 text-white font-bold shadow-inner' 
                      : 'text-gray-500 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-700'
                  }`}
                >
                   <Moon size={20} className={theme === 'dark' ? 'text-blue-400' : ''} />
                   <span>داكن</span>
                </button>
            </div>
        </div>

        {/* Section: General */}
        <div>
            <h3 className="text-gray-500 dark:text-gray-400 text-sm font-bold mb-3 pr-2">عام</h3>
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 overflow-hidden">
                {/* Notifications (Dummy) */}
                <div className="p-4 border-b border-gray-50 dark:border-gray-700 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="bg-blue-50 dark:bg-blue-900/30 p-2 rounded-lg text-blue-600 dark:text-blue-400">
                            <Bell size={20} />
                        </div>
                        <span className="font-medium text-gray-700 dark:text-gray-200">الإشعارات</span>
                    </div>
                    <div className="w-11 h-6 bg-gray-200 dark:bg-gray-600 rounded-full relative cursor-pointer transition-colors hover:bg-gray-300 dark:hover:bg-gray-500">
                        <div className="w-5 h-5 bg-white rounded-full absolute top-0.5 left-0.5 shadow-sm transform transition-transform"></div>
                    </div>
                </div>

                 {/* About Link */}
                <button onClick={() => navigate('/about')} className="w-full p-4 flex items-center justify-between hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors text-right">
                    <div className="flex items-center gap-3">
                        <div className="bg-purple-50 dark:bg-purple-900/30 p-2 rounded-lg text-purple-600 dark:text-purple-400">
                            <Info size={20} />
                        </div>
                        <span className="font-medium text-gray-700 dark:text-gray-200">حول التطبيق</span>
                    </div>
                    <ChevronLeft size={20} className="text-gray-400" />
                </button>
            </div>
        </div>

        {/* Section: Data */}
        <div>
            <h3 className="text-gray-500 dark:text-gray-400 text-sm font-bold mb-3 pr-2">البيانات والخصوصية</h3>
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 overflow-hidden">
                <button onClick={handleClearHistory} className="w-full p-4 flex items-center justify-between hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors text-right group">
                    <div className="flex items-center gap-3">
                        <div className="bg-red-50 dark:bg-red-900/20 p-2 rounded-lg text-red-500 group-hover:bg-red-100 dark:group-hover:bg-red-900/40 group-hover:text-red-600 transition-colors">
                            <Trash2 size={20} />
                        </div>
                        <span className="font-medium text-red-600 dark:text-red-400">مسح سجل الفحص</span>
                    </div>
                </button>
            </div>
        </div>
        
        <div className="mt-10 text-center">
            <p className="text-xs text-gray-400 font-medium">طبيب النبات v1.0.0</p>
            <p className="text-[10px] text-gray-300 dark:text-gray-600 mt-1">© 2024 جميع الحقوق محفوظة</p>
        </div>

      </div>
    </div>
  );
};

export default Settings;