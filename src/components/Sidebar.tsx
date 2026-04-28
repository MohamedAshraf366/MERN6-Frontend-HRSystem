'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useApp } from '@/contexts/AppContext';
import { useAuth } from '@/contexts/AuthContext';
import {
  LayoutDashboard, Users, Building2, Clock, CalendarOff, DollarSign,
  Settings, LogOut, X, ChevronRight
} from 'lucide-react';
import { cn } from '@/lib/utils';

const navItems = [
  { key: 'dashboard', href: '/dashboard', icon: LayoutDashboard },
  { key: 'employees', href: '/dashboard/employees', icon: Users },
  { key: 'departments', href: '/dashboard/departments', icon: Building2 },
  { key: 'attendance', href: '/dashboard/attendance', icon: Clock },
  { key: 'leaves', href: '/dashboard/leaves', icon: CalendarOff },
  { key: 'payroll', href: '/dashboard/payroll', icon: DollarSign },
  { key: 'settings', href: '/dashboard/settings', icon: Settings },
];

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function Sidebar({ isOpen, onClose }: SidebarProps) {
  const pathname = usePathname();
  const { t, isRTL } = useApp();
  const { user, logout } = useAuth();

  return (
    <>
      {/* Overlay */}
      {isOpen && (
        <div className="fixed inset-0 bg-black/50 z-40 lg:hidden" onClick={onClose} />
      )}

      {/* Sidebar */}
      <aside className={cn(
        'fixed top-0 h-full z-50 w-64 flex flex-col',
        'bg-white dark:bg-gray-900 border-e border-gray-100 dark:border-gray-800',
        'shadow-xl lg:shadow-none',
        'transition-transform duration-300 ease-in-out',
        isRTL ? 'right-0' : 'left-0',
        'lg:translate-x-0',
        isRTL
          ? (isOpen ? 'translate-x-0' : 'translate-x-full')
          : (isOpen ? 'translate-x-0' : '-translate-x-full'),
        'lg:relative lg:translate-x-0'
      )}>
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-gray-100 dark:border-gray-800">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-primary-600 rounded-xl flex items-center justify-center">
              <span className="text-white text-sm font-bold">HR</span>
            </div>
            <div>
              <p className="font-bold text-gray-900 dark:text-white text-sm leading-tight">
                {isRTL ? 'الموارد البشرية' : 'HR System'}
              </p>
              <p className="text-xs text-gray-400">{isRTL ? 'نظام متكامل' : 'Integrated System'}</p>
            </div>
          </div>
          <button onClick={onClose} className="lg:hidden text-gray-400 hover:text-gray-600 dark:hover:text-gray-300">
            <X size={20} />
          </button>
        </div>

        {/* User info */}
        <div className="px-4 py-3 border-b border-gray-100 dark:border-gray-800">
          <div className="flex items-center gap-3 p-3 bg-primary-50 dark:bg-primary-900/20 rounded-xl">
            <div className="w-9 h-9 bg-primary-600 rounded-full flex items-center justify-center text-white font-bold text-sm">
              {user?.name?.[0]?.toUpperCase() || 'U'}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-gray-900 dark:text-white truncate">{user?.name}</p>
              <p className="text-xs text-primary-600 dark:text-primary-400 capitalize">{user?.role?.replace('_', ' ')}</p>
            </div>
          </div>
        </div>

        {/* Nav */}
        <nav className="flex-1 overflow-y-auto p-3 space-y-0.5">
          {navItems.map(({ key, href, icon: Icon }) => {
            const isActive = pathname === href || (href !== '/dashboard' && pathname.startsWith(href));
            return (
              <Link
                key={key}
                href={href}
                onClick={onClose}
                className={cn('sidebar-link', isActive && 'active')}
              >
                <Icon size={18} />
                <span className="flex-1">{t(key as any) as string}</span>
                {isActive && <ChevronRight size={14} className={cn('text-primary-500', isRTL && 'rotate-180')} />}
              </Link>
            );
          })}
        </nav>

        {/* Logout */}
        <div className="p-3 border-t border-gray-100 dark:border-gray-800">
          <button onClick={logout} className="sidebar-link w-full text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 hover:text-red-600">
            <LogOut size={18} />
            <span>{t('logout') as string}</span>
          </button>
        </div>
      </aside>
    </>
  );
}
