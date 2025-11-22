import React from 'react';
import { Home, History, Sprout, Info } from 'lucide-react';
import { Tab } from '../types';
import { useNavigate, useLocation } from 'react-router-dom';

const BottomNav: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  
  const getActiveTab = (): Tab => {
    const path = location.pathname;
    if (path === '/') return Tab.Home;
    if (path === '/history') return Tab.History;
    if (path === '/about') return Tab.About;
    return Tab.Home;
  };

  const activeTab = getActiveTab();

  const navItemClass = (isActive: boolean) => 
    `flex flex-col items-center justify-center space-y-1 ${isActive ? 'text-primary' : 'text-gray-400 dark:text-gray-500'}`;

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700 shadow-lg pb-safe pt-2 px-6 h-[80px] z-50 rounded-t-2xl transition-colors duration-200">
      <div className="flex justify-between items-center max-w-md mx-auto">
        <button onClick={() => navigate('/')} className={navItemClass(activeTab === Tab.Home)}>
          <Home size={24} strokeWidth={activeTab === Tab.Home ? 2.5 : 2} />
          <span className="text-xs font-medium">الرئيسية</span>
        </button>
        
        <button onClick={() => navigate('/history')} className={navItemClass(activeTab === Tab.History)}>
          <History size={24} strokeWidth={activeTab === Tab.History ? 2.5 : 2} />
          <span className="text-xs font-medium">سجلي</span>
        </button>

        <button className={navItemClass(false)}>
          <Sprout size={24} strokeWidth={2} />
          <span className="text-xs font-medium">نصائح</span>
        </button>

        <button onClick={() => navigate('/about')} className={navItemClass(activeTab === Tab.About)}>
          <Info size={24} strokeWidth={activeTab === Tab.About ? 2.5 : 2} />
          <span className="text-xs font-medium">عني</span>
        </button>
      </div>
    </div>
  );
};

export default BottomNav;