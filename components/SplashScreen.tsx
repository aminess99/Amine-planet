import React, { useEffect, useState } from 'react';
import { Sprout } from 'lucide-react';

interface SplashScreenProps {
  isVisible: boolean;
}

const SplashScreen: React.FC<SplashScreenProps> = ({ isVisible }) => {
  const [shouldRender, setShouldRender] = useState(true);

  useEffect(() => {
    if (!isVisible) {
      // Wait for the fade-out transition to finish before removing from DOM
      const timer = setTimeout(() => setShouldRender(false), 700);
      return () => clearTimeout(timer);
    }
  }, [isVisible]);

  if (!shouldRender) return null;

  return (
    <div 
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-green-600 transition-all duration-700 ease-in-out ${
        isVisible ? 'opacity-100' : 'opacity-0 pointer-events-none scale-110'
      }`}
    >
      <div className={`bg-white p-6 rounded-[2rem] shadow-2xl shadow-green-900/20 transition-transform duration-700 ${isVisible ? 'translate-y-0' : '-translate-y-10'}`}>
        <Sprout size={64} className="text-green-600" strokeWidth={2.5} />
      </div>
      
      <div className={`mt-8 text-center transition-all duration-700 delay-100 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
          <h1 className="text-3xl font-extrabold text-white font-almarai tracking-wide mb-2">طبيب النبات</h1>
          <p className="text-green-100 text-sm font-medium opacity-90">تشخيص فوري لأمراض النباتات</p>
      </div>
      
      <div className={`absolute bottom-12 transition-opacity duration-500 ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
        <div className="w-8 h-8 border-4 border-white/30 border-t-white rounded-full animate-spin"></div>
      </div>
    </div>
  );
};

export default SplashScreen;