'use client';

import { useApp } from '@/contexts/AppContext';
import { useAuth } from '@/contexts/AuthContext';
import { Sun, Moon, Globe, User, Shield } from 'lucide-react';

export default function SettingsPage() {
  const { t, theme, toggleTheme, language, setLanguage, isRTL } = useApp();
  const { user } = useAuth();

  return (
    <div className="space-y-6 max-w-2xl">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">{t('settings') as string}</h1>
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">{isRTL ? 'تخصيص إعدادات النظام' : 'Customize system settings'}</p>
      </div>

      {/* Profile */}
      <div className="card p-5">
        <div className="flex items-center gap-3 mb-5">
          <User size={18} className="text-primary-600" />
          <h2 className="font-semibold text-gray-900 dark:text-white">{t('profile') as string}</h2>
        </div>
        <div className="flex items-center gap-4 p-4 bg-gray-50 dark:bg-gray-800 rounded-xl">
          <div className="w-14 h-14 bg-primary-600 rounded-full flex items-center justify-center text-white text-xl font-bold">
            {user?.name?.[0]?.toUpperCase()}
          </div>
          <div>
            <p className="font-semibold text-gray-900 dark:text-white">{user?.name}</p>
            <p className="text-sm text-gray-500 dark:text-gray-400">{user?.email}</p>
            <span className="badge bg-primary-100 text-primary-700 dark:bg-primary-900/30 dark:text-primary-400 mt-1">{user?.role?.replace('_', ' ')}</span>
          </div>
        </div>
      </div>

      {/* Appearance */}
      <div className="card p-5">
        <div className="flex items-center gap-3 mb-5">
          <Sun size={18} className="text-primary-600" />
          <h2 className="font-semibold text-gray-900 dark:text-white">{isRTL ? 'المظهر' : 'Appearance'}</h2>
        </div>
        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800 rounded-xl">
            <div>
              <p className="font-medium text-gray-900 dark:text-white">{isRTL ? 'الوضع الليلي' : 'Dark Mode'}</p>
              <p className="text-sm text-gray-500 dark:text-gray-400">{isRTL ? 'تفعيل الوضع الداكن' : 'Enable dark theme'}</p>
            </div>
            <button
              onClick={toggleTheme}
              className={`relative w-12 h-6 rounded-full transition-colors duration-200 ${theme === 'dark' ? 'bg-primary-600' : 'bg-gray-200 dark:bg-gray-600'}`}
            >
              <span className={`absolute top-1 w-4 h-4 bg-white rounded-full shadow transition-all duration-200 ${theme === 'dark' ? (isRTL ? 'right-1' : 'left-7') : (isRTL ? 'right-7' : 'left-1')}`} />
            </button>
          </div>
        </div>
      </div>

      {/* Language */}
      <div className="card p-5">
        <div className="flex items-center gap-3 mb-5">
          <Globe size={18} className="text-primary-600" />
          <h2 className="font-semibold text-gray-900 dark:text-white">{isRTL ? 'اللغة' : 'Language'}</h2>
        </div>
        <div className="grid grid-cols-2 gap-3">
          {(['ar', 'en'] as const).map(lang => (
            <button
              key={lang}
              onClick={() => setLanguage(lang)}
              className={`p-4 rounded-xl border-2 transition-all text-center ${language === lang ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20 text-primary-700 dark:text-primary-400' : 'border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600'}`}
            >
              <p className="font-bold text-lg">{lang === 'ar' ? 'ع' : 'A'}</p>
              <p className="text-sm font-medium mt-1">{lang === 'ar' ? 'العربية' : 'English'}</p>
            </button>
          ))}
        </div>
      </div>

      {/* System info */}
      <div className="card p-5">
        <div className="flex items-center gap-3 mb-4">
          <Shield size={18} className="text-primary-600" />
          <h2 className="font-semibold text-gray-900 dark:text-white">{isRTL ? 'معلومات النظام' : 'System Info'}</h2>
        </div>
        <div className="space-y-2 text-sm">
          {[
            { label: isRTL ? 'النظام' : 'System', value: isRTL ? 'نظام إدارة الموارد البشرية' : 'HR Management System' },
            { label: isRTL ? 'الإصدار' : 'Version', value: '1.0.0' },
            { label: isRTL ? 'الواجهة الأمامية' : 'Frontend', value: 'Next.js 14 + TypeScript + Tailwind CSS' },
            { label: isRTL ? 'الخادم الخلفي' : 'Backend', value: 'NestJS + MongoDB' },
          ].map(item => (
            <div key={item.label} className="flex justify-between py-2 border-b border-gray-100 dark:border-gray-800 last:border-0">
              <span className="text-gray-500 dark:text-gray-400">{item.label}</span>
              <span className="text-gray-900 dark:text-white font-medium">{item.value}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
