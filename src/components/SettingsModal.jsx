import React from 'react';
import { X, Globe, DollarSign, Moon, Bell, Check, Zap } from 'lucide-react';
import { useTheme } from '../hooks/useTheme';
import { useCurrency } from '../context/CurrencyContext';

export function SettingsModal({ isOpen, onClose }) {
  const { theme, toggleTheme } = useTheme();
  const { currency, setCurrency } = useCurrency();
  
  const [notifications, setNotifications] = React.useState(() => localStorage.getItem('pref_notif') !== 'false');

  const handleSave = () => {
    localStorage.setItem('pref_notif', notifications);
    onClose();
  };

  if (!isOpen) return null;

  const SettingRow = ({ icon: Icon, title, subtitle, colorClass, children }) => (
    <div className="flex items-center justify-between p-5 rounded-3xl hover:bg-gray-50 dark:hover:bg-gray-800/40 transition-all duration-300 group">
      <div className="flex items-center gap-4">
        <div className={`p-3.5 rounded-2xl ${colorClass} shadow-sm group-hover:scale-110 transition-transform`}>
          <Icon className="w-6 h-6" />
        </div>
        <div>
          <p className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 mb-0.5">{title}</p>
          <p className="font-black text-gray-900 dark:text-white tracking-tight">{subtitle}</p>
        </div>
      </div>
      {children}
    </div>
  );

  return (
    <>
      <div className="fixed inset-0 bg-black/80 backdrop-blur-xl z-[9999] transition-opacity" onClick={onClose} />
      <div className="fixed inset-0 z-[10000] flex items-center justify-center p-4">
        <div className="bg-white dark:bg-[#0B0E14] rounded-[3rem] shadow-2xl w-full max-w-lg overflow-hidden transform transition-all animate-in zoom-in-95 duration-300 border-2 border-gray-100 dark:border-gray-800">
          
          <div className="p-8 pb-4 flex justify-between items-center">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-blue-600 rounded-2xl flex items-center justify-center shadow-lg shadow-blue-600/20">
                <Zap className="text-white w-6 h-6 fill-white" />
              </div>
              <h2 className="text-3xl font-black tracking-tighter text-gray-900 dark:text-white uppercase">Preferences</h2>
            </div>
            <button onClick={onClose} className="p-3 text-gray-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10 rounded-2xl transition-all">
              <X className="w-7 h-7" />
            </button>
          </div>

          <div className="p-8 pt-4 space-y-2">
            <SettingRow 
              icon={DollarSign} 
              title="Currency" 
              subtitle="Market Values" 
              colorClass="bg-green-50 dark:bg-green-900/20 text-green-600 dark:text-green-400"
            >
              <select 
                value={currency} 
                onChange={(e) => setCurrency(e.target.value)}
                className="bg-gray-100 dark:bg-gray-800 text-xs font-black text-blue-600 dark:text-blue-400 px-6 py-3 rounded-2xl focus:outline-none cursor-pointer appearance-none border-none ring-0 uppercase tracking-widest shadow-inner"
              >
                <option value="USD">USD ($)</option>
                <option value="INR">INR (₹)</option>
              </select>
            </SettingRow>

            <SettingRow 
              icon={Globe} 
              title="Language" 
              subtitle="English" 
              colorClass="bg-purple-50 dark:bg-purple-900/20 text-purple-600 dark:text-purple-400"
            >
              <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest bg-gray-50 dark:bg-gray-800/50 px-4 py-2 rounded-xl">Primary</span>
            </SettingRow>

            <SettingRow 
              icon={Moon} 
              title="Appearance" 
              subtitle="Dark Mode" 
              colorClass="bg-orange-50 dark:bg-orange-900/20 text-orange-600 dark:text-orange-400"
            >
              <button 
                onClick={toggleTheme}
                className={`w-16 h-8 rounded-full transition-all relative ${theme === 'dark' ? 'bg-blue-600 shadow-lg shadow-blue-500/40' : 'bg-gray-200 shadow-inner'}`}
              >
                <div className={`absolute top-1.5 w-5 h-5 rounded-full bg-white shadow-md transition-all duration-300 ${theme === 'dark' ? 'left-9 rotate-0' : 'left-2 rotate-180'}`} />
              </button>
            </SettingRow>

            <SettingRow 
              icon={Bell} 
              title="Alerts" 
              subtitle="Live Updates" 
              colorClass="bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400"
            >
              <button 
                onClick={() => setNotifications(!notifications)}
                className={`w-16 h-8 rounded-full transition-all relative ${notifications ? 'bg-green-600 shadow-lg shadow-green-500/40' : 'bg-gray-200 shadow-inner'}`}
              >
                <div className={`absolute top-1.5 w-5 h-5 rounded-full bg-white shadow-md transition-all duration-300 ${notifications ? 'left-9' : 'left-2'}`} />
              </button>
            </SettingRow>

            <button 
              onClick={handleSave}
              className="w-full mt-10 bg-blue-600 hover:bg-blue-700 text-white font-black py-5 rounded-[2rem] transition-all hover:scale-[1.02] active:scale-95 shadow-2xl shadow-blue-600/30 flex items-center justify-center gap-3 uppercase tracking-[0.1em] text-sm"
            >
              <Check className="w-6 h-6" /> Apply Changes
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
