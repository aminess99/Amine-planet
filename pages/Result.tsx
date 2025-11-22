import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { PlantDiagnosis } from '../types';
import { ArrowRight, ShieldCheck, AlertTriangle, Sprout, CheckCircle2, ChevronDown, ChevronUp, Save, FlaskConical } from 'lucide-react';

interface ResultState {
  diagnosis: PlantDiagnosis;
}

const Result: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const state = location.state as ResultState;
  const [diagnosis, setDiagnosis] = useState<PlantDiagnosis | null>(null);
  
  // Accordion states
  const [openSection, setOpenSection] = useState<string>('treatment');

  useEffect(() => {
    if (state?.diagnosis) {
      setDiagnosis(state.diagnosis);
      // Save to history in localStorage
      const historyItem = {
        ...state.diagnosis,
        id: Date.now().toString(),
        date: new Date().toLocaleDateString('ar-EG', { day: 'numeric', month: 'long', year: 'numeric' })
      };
      
      const existing = localStorage.getItem('plantHistory');
      const history = existing ? JSON.parse(existing) : [];
      localStorage.setItem('plantHistory', JSON.stringify([historyItem, ...history]));
    } else {
        navigate('/');
    }
  }, [state, navigate]);

  if (!diagnosis) return null;

  const toggleSection = (section: string) => {
      setOpenSection(openSection === section ? '' : section);
  };

  const getRiskColor = (level: string) => {
      switch(level) {
          case 'خطر مرتفع': return 'bg-red-100 text-red-600 border-red-200 dark:bg-red-900/30 dark:text-red-400 dark:border-red-900/50';
          case 'متوسط': return 'bg-yellow-100 text-yellow-600 border-yellow-200 dark:bg-yellow-900/30 dark:text-yellow-400 dark:border-yellow-900/50';
          default: return 'bg-green-100 text-green-600 border-green-200 dark:bg-green-900/30 dark:text-green-400 dark:border-green-900/50';
      }
  };

  const getRiskIcon = (level: string) => {
      switch(level) {
          case 'خطر مرتفع': return <AlertTriangle size={14} />;
          default: return <CheckCircle2 size={14} />;
      }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 pb-32 transition-colors duration-200">
        {/* Top Navigation */}
        <div className="px-6 py-6 flex items-center justify-between bg-white dark:bg-gray-800 sticky top-0 z-20 shadow-sm dark:shadow-gray-900/50 transition-colors">
            <button onClick={() => navigate('/')} className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full transition-colors">
                <ArrowRight size={24} className="text-gray-800 dark:text-white" />
            </button>
            <h1 className="text-xl font-bold text-gray-900 dark:text-white">نتائج التحليل</h1>
            <div className="w-10"></div> {/* Spacer for center alignment */}
        </div>

        {/* Image Hero */}
        <div className="w-full h-64 md:h-80 relative overflow-hidden px-4 mt-4">
            <img 
                src={diagnosis.imageUrl} 
                alt="Plant" 
                className="w-full h-full object-cover rounded-3xl shadow-md"
            />
             <div className="absolute bottom-4 right-8">
             </div>
        </div>

        {/* Diagnosis Header */}
        <div className="px-6 -mt-8 relative z-10">
            <div className="bg-white dark:bg-gray-800 rounded-3xl p-6 shadow-lg shadow-gray-100 dark:shadow-gray-900/50 border border-gray-50 dark:border-gray-700 transition-colors">
                <div className="flex justify-between items-start mb-2">
                    <div>
                        <h2 className="text-2xl font-extrabold text-gray-900 dark:text-white">{diagnosis.diseaseName}</h2>
                        <p className="text-gray-500 dark:text-gray-400 text-sm font-medium">{diagnosis.plantName}</p>
                    </div>
                </div>
                
                <div className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold border ${getRiskColor(diagnosis.riskLevel)}`}>
                    {getRiskIcon(diagnosis.riskLevel)}
                    <span>{diagnosis.riskLevel}</span>
                </div>
            </div>
        </div>

        {/* Accordion Sections */}
        <div className="px-6 mt-6 space-y-4">
            {/* About Disease */}
            <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 overflow-hidden shadow-sm transition-colors">
                <button 
                    onClick={() => toggleSection('about')}
                    className="w-full flex items-center justify-between p-5 text-right hover:bg-gray-50 dark:hover:bg-gray-750 transition-colors"
                >
                    <div className="flex items-center gap-3">
                        <AlertTriangle size={20} className="text-orange-500" />
                        <span className="font-bold text-gray-800 dark:text-gray-200">عن المرض</span>
                    </div>
                    {openSection === 'about' ? <ChevronUp size={20} className="text-gray-400"/> : <ChevronDown size={20} className="text-gray-400"/>}
                </button>
                {openSection === 'about' && (
                    <div className="px-5 pb-5 pt-0">
                        <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed">
                            {diagnosis.description}
                        </p>
                    </div>
                )}
            </div>

            {/* Recommended Medicines (New Section) */}
            {diagnosis.recommendedMedicine && diagnosis.recommendedMedicine.length > 0 && (
                <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 overflow-hidden shadow-sm transition-colors">
                    <button 
                        onClick={() => toggleSection('medicine')}
                        className="w-full flex items-center justify-between p-5 text-right hover:bg-gray-50 dark:hover:bg-gray-750 transition-colors"
                    >
                        <div className="flex items-center gap-3">
                            <FlaskConical size={20} className="text-purple-500" />
                            <span className="font-bold text-gray-800 dark:text-gray-200">الأدوية المقترحة</span>
                        </div>
                        {openSection === 'medicine' ? <ChevronUp size={20} className="text-gray-400"/> : <ChevronDown size={20} className="text-gray-400"/>}
                    </button>
                    {openSection === 'medicine' && (
                        <div className="px-5 pb-5 pt-0">
                            <ul className="space-y-2">
                                {diagnosis.recommendedMedicine.map((med, idx) => (
                                    <li key={idx} className="flex items-center gap-3 bg-purple-50 dark:bg-purple-900/20 p-3 rounded-xl">
                                        <div className="bg-white dark:bg-gray-800 p-2 rounded-lg shadow-sm text-purple-600 dark:text-purple-400">
                                             <FlaskConical size={16} />
                                        </div>
                                        <span className="text-sm font-medium text-gray-700 dark:text-gray-200">{med}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    )}
                </div>
            )}

            {/* Treatment */}
            <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 overflow-hidden shadow-sm transition-colors">
                <button 
                    onClick={() => toggleSection('treatment')}
                    className="w-full flex items-center justify-between p-5 text-right hover:bg-gray-50 dark:hover:bg-gray-750 transition-colors"
                >
                    <div className="flex items-center gap-3">
                        <Sprout size={20} className="text-green-500" />
                        <span className="font-bold text-gray-800 dark:text-gray-200">العلاج الموصى به</span>
                    </div>
                    {openSection === 'treatment' ? <ChevronUp size={20} className="text-gray-400"/> : <ChevronDown size={20} className="text-gray-400"/>}
                </button>
                {openSection === 'treatment' && (
                    <div className="px-5 pb-5 pt-0">
                         <ul className="space-y-2">
                            {diagnosis.treatment.map((tip, idx) => (
                                <li key={idx} className="flex items-start gap-2 text-sm text-gray-600 dark:text-gray-300">
                                    <div className="min-w-[6px] h-[6px] rounded-full bg-green-500 mt-2"></div>
                                    {tip}
                                </li>
                            ))}
                        </ul>
                    </div>
                )}
            </div>

            {/* Prevention */}
            <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 overflow-hidden shadow-sm transition-colors">
                <button 
                    onClick={() => toggleSection('prevention')}
                    className="w-full flex items-center justify-between p-5 text-right hover:bg-gray-50 dark:hover:bg-gray-750 transition-colors"
                >
                    <div className="flex items-center gap-3">
                        <ShieldCheck size={20} className="text-blue-500" />
                        <span className="font-bold text-gray-800 dark:text-gray-200">نصائح للوقاية</span>
                    </div>
                    {openSection === 'prevention' ? <ChevronUp size={20} className="text-gray-400"/> : <ChevronDown size={20} className="text-gray-400"/>}
                </button>
                {openSection === 'prevention' && (
                    <div className="px-5 pb-5 pt-0">
                        <ul className="space-y-2">
                            {diagnosis.prevention.map((tip, idx) => (
                                <li key={idx} className="flex items-start gap-2 text-sm text-gray-600 dark:text-gray-300">
                                    <div className="min-w-[6px] h-[6px] rounded-full bg-blue-500 mt-2"></div>
                                    {tip}
                                </li>
                            ))}
                        </ul>
                    </div>
                )}
            </div>
        </div>

        {/* Save Button */}
        <div className="px-6 mt-8">
            <button className="w-full bg-primary hover:bg-green-600 text-white font-bold py-4 rounded-2xl shadow-lg shadow-green-100 dark:shadow-green-900/30 flex items-center justify-center gap-2 transition-colors">
                <Save size={20} />
                <span>تم حفظ النتيجة</span>
            </button>
        </div>
    </div>
  );
};

export default Result;