'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import { useApp } from '@/contexts/AppContext';
import { Eye, EyeOff, Moon, Sun, Globe } from 'lucide-react';
import toast from 'react-hot-toast';

export default function LoginPage() {
  const { login } = useAuth();
  const { t, theme, toggleTheme, language, setLanguage, isRTL } = useApp();
  const router = useRouter();
  const [email, setEmail] = useState('admin@hr.com');
  const [password, setPassword] = useState('Admin@123');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await login(email, password);
      toast.success(isRTL ? 'تم تسجيل الدخول بنجاح' : 'Login successful');
      router.push('/dashboard');
    } catch (err: any) {
      toast.error(isRTL ? 'بيانات غير صحيحة' : 'Invalid credentials');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 via-white to-blue-50 dark:from-gray-950 dark:via-gray-900 dark:to-gray-950 flex items-center justify-center p-4">
      {/* Top controls */}
      <div className="absolute top-4 end-4 flex items-center gap-2">
        <button onClick={() => setLanguage(language === 'ar' ? 'en' : 'ar')} className="btn-secondary text-sm px-3 py-2">
          <Globe size={16} />
          {language === 'ar' ? 'English' : 'عربي'}
        </button>
        <button onClick={toggleTheme} className="btn-secondary px-3 py-2">
          {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
        </button>
      </div>

      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-600 rounded-2xl shadow-lg mb-4">
            <span className="text-white text-2xl font-bold">HR</span>
          </div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">{t('loginTitle') as string}</h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1">{t('loginSubtitle') as string}</p>
        </div>

        {/* Form */}
        <div className="card p-8">
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="label">{t('email') as string}</label>
              <input
                type="email"
                className="input"
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="admin@hr.com"
                required
              />
            </div>

            <div>
              <label className="label">{t('password') as string}</label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  className="input pe-12"
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 end-3 flex items-center text-gray-400 hover:text-gray-600"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <button type="submit" className="btn-primary w-full justify-center py-3" disabled={loading}>
              {loading ? (
                <span className="flex items-center gap-2">
                  <svg className="animate-spin h-4 w-4" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                  </svg>
                  {t('loading') as string}
                </span>
              ) : t('login') as string}
            </button>
          </form>

          <div className="mt-6 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-xl space-y-2">
            <p className="text-xs font-semibold text-blue-700 dark:text-blue-300 mb-2">
              {isRTL ? '🔑 بيانات الدخول التجريبية (تعمل بدون Backend):' : '🔑 Demo accounts (work without Backend):'}
            </p>
            {[
              { role: isRTL ? 'مدير النظام'          : 'Admin',      email: 'admin@hr.com', pw: 'Admin@123' },
              { role: isRTL ? 'مديرة الموارد البشرية' : 'HR Manager', email: 'hr@hr.com',    pw: 'Admin@123' },
              { role: isRTL ? 'مستخدم تجريبي'        : 'Demo User',  email: 'demo@hr.com',  pw: 'Demo@123'  },
            ].map(u => (
              <button
                key={u.email}
                type="button"
                onClick={() => { setEmail(u.email); setPassword(u.pw); }}
                className="w-full flex items-center justify-between px-3 py-2 bg-white dark:bg-gray-800 rounded-lg border border-blue-200 dark:border-blue-700 hover:border-blue-400 dark:hover:border-blue-500 transition-colors text-start group"
              >
                <span className="text-xs font-medium text-blue-800 dark:text-blue-300">{u.role}</span>
                <code className="text-xs text-blue-600 dark:text-blue-400 group-hover:text-blue-700">{u.email}</code>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
