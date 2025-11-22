import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Camera, Sparkles, ShieldCheck, Zap, Database, Activity, Clock } from 'lucide-react';

const About: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 pb-24 transition-colors duration-200">
        <div className="bg-primary/10 dark:bg-primary/5 pb-8 rounded-b-[3rem] overflow-hidden transition-colors">
            <div className="px-6 pt-8 pb-4 flex items-center justify-between">
                 <button onClick={() => navigate('/')} className="p-2 bg-white/50 dark:bg-black/20 rounded-full backdrop-blur-sm hover:bg-white/70 transition-colors">
                    <ArrowRight size={24} className="text-gray-800 dark:text-white" />
                </button>
                <h1 className="text-xl font-bold text-gray-800 dark:text-white">حول التطبيق</h1>
                <div className="w-10"></div>
            </div>
            
            <div className="flex flex-col items-center justify-center mt-4">
                <div className="w-32 h-32 bg-white dark:bg-gray-800 rounded-full flex items-center justify-center shadow-xl shadow-green-100 dark:shadow-none border-4 border-white dark:border-gray-700 relative overflow-hidden transition-colors">
                    <img 
                        src="https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?q=80&w=200&auto=format&fit=crop" 
                        alt="Logo" 
                        className="w-full h-full object-cover opacity-90"
                    />
                    <div className="absolute inset-0 flex items-center justify-center">
                        <div className="border-2 border-green-500 w-20 h-20 rounded-full"></div>
                    </div>
                </div>
            </div>
        </div>

        <div className="px-6 mt-8">
            <h2 className="text-2xl font-extrabold text-right text-gray-800 dark:text-white mb-4">ما هو طبيب النبات؟</h2>
            <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed text-right mb-8">
                تطبيق طبيب النبات هو مساعدك الذكي للعناية بصحة نباتاتك. مهمتنا هي مساعدتك في التعرف على أمراض النباتات وإدارتها بسهولة للحفاظ على حديقتك مزدهرة وصحية.
            </p>

            <h2 className="text-2xl font-extrabold text-right text-gray-800 dark:text-white mb-6">كيف يعمل؟</h2>
            
            <div className="space-y-6">
                <div className="flex items-start justify-end gap-4">
                    <div className="text-right">
                        <h3 className="font-bold text-gray-800 dark:text-gray-100 mb-1">1. التقط صورة</h3>
                        <p className="text-xs text-gray-500 dark:text-gray-400">صوّر ورقة النبات المصابة بوضوح.</p>
                    </div>
                    <div className="bg-green-100 dark:bg-green-900/20 p-3 rounded-xl text-primary">
                        <Camera size={20} />
                    </div>
                </div>

                <div className="flex items-start justify-end gap-4">
                    <div className="text-right">
                        <h3 className="font-bold text-gray-800 dark:text-gray-100 mb-1">2. تحليل الذكاء الاصطناعي</h3>
                        <p className="text-xs text-gray-500 dark:text-gray-400">يقوم الذكاء الاصطناعي لدينا بتحليل الصورة فوراً.</p>
                    </div>
                    <div className="bg-green-100 dark:bg-green-900/20 p-3 rounded-xl text-primary">
                        <Sparkles size={20} />
                    </div>
                </div>

                <div className="flex items-start justify-end gap-4">
                    <div className="text-right">
                        <h3 className="font-bold text-gray-800 dark:text-gray-100 mb-1">3. احصل على التشخيص</h3>
                        <p className="text-xs text-gray-500 dark:text-gray-400">استلم تشخيصاً دقيقاً ونصائح للعلاج.</p>
                    </div>
                    <div className="bg-green-100 dark:bg-green-900/20 p-3 rounded-xl text-primary">
                        <ShieldCheck size={20} />
                    </div>
                </div>
            </div>

            {/* Gemini Badge */}
            <div className="mt-10 bg-gray-100 dark:bg-gray-800 rounded-2xl p-6 flex flex-col items-center text-center border border-gray-200 dark:border-gray-700 transition-colors">
                <div className="bg-white dark:bg-gray-700 p-2 rounded-lg shadow-sm mb-3">
                    <Sparkles className="text-blue-500 dark:text-blue-400" size={24} />
                </div>
                <h3 className="font-bold text-gray-800 dark:text-white">مدعوم بتقنية Google Gemini</h3>
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-2 leading-relaxed">
                    نستخدم واجهة برمجة تطبيقات Gemini Vision المتقدمة من Google لنوفر لك تحليلاً دقيقاً وموثوقاً لأمراض النباتات، مما يضمن أفضل النتائج لحديقتك.
                </p>
            </div>

            <div className="mt-10 mb-4">
                <h2 className="text-xl font-bold text-right text-gray-800 dark:text-white mb-6">الميزات الرئيسية</h2>
                <ul className="space-y-4">
                    <li className="flex items-center justify-end gap-3 text-sm text-gray-600 dark:text-gray-300">
                        <span>تشخيص فوري وسريع</span>
                        <Zap size={18} className="text-green-500" />
                    </li>
                    <li className="flex items-center justify-end gap-3 text-sm text-gray-600 dark:text-gray-300">
                        <span>قاعدة بيانات واسعة للأمراض</span>
                        <Database size={18} className="text-green-500" />
                    </li>
                    <li className="flex items-center justify-end gap-3 text-sm text-gray-600 dark:text-gray-300">
                        <span>اقتراحات علاج فعّالة</span>
                        <Activity size={18} className="text-green-500" />
                    </li>
                    <li className="flex items-center justify-end gap-3 text-sm text-gray-600 dark:text-gray-300">
                        <span>سجل لتتبع صحة نباتاتك</span>
                        <Clock size={18} className="text-green-500" />
                    </li>
                </ul>
            </div>

             <div className="mt-12 text-center">
                <p className="text-xs text-gray-400 dark:text-gray-600">إصدار التطبيق 1.0.0</p>
                <div className="flex justify-center gap-4 mt-2">
                    <a href="#" className="text-xs text-green-600 dark:text-green-400 underline">سياسة الخصوصية</a>
                    <span className="text-gray-300 dark:text-gray-600">.</span>
                    <a href="#" className="text-xs text-green-600 dark:text-green-400 underline">شروط الخدمة</a>
                </div>
            </div>
        </div>
    </div>
  );
};

export default About;