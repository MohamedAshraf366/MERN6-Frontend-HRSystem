'use client';

import { useEffect, useState } from 'react';
import { useApp } from '@/contexts/AppContext';
import StatCard from '@/components/StatCard';
import { Users, UserCheck, CalendarOff, DollarSign, Clock, TrendingUp, AlertCircle, Activity } from 'lucide-react';
import { api } from '@/lib/api';
import { mockDashboardStats } from '@/lib/mockData';
import { formatCurrency } from '@/lib/utils';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend,
} from 'recharts';

const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#06b6d4', '#ec4899'];

export default function DashboardPage() {
  const { isRTL } = useApp();
  const [stats, setStats] = useState<any>(mockDashboardStats);  // start with mock
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const res = await api.getEmployeeStats();
        setStats(res.data);
      } catch {
        setStats(mockDashboardStats); // explicit fallback
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const weeklyData = (stats.weeklyAttendance ?? mockDashboardStats.weeklyAttendance).map((d: any) => ({
    ...d,
    label: isRTL ? d.day : d.dayEn,
  }));

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
          {isRTL ? 'لوحة التحكم' : 'Dashboard'}
        </h1>
        <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">
          {isRTL ? 'نظرة عامة على نظام الموارد البشرية' : 'HR System Overview'}
        </p>
      </div>

      {/* Main KPI cards */}
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
        <StatCard title={isRTL ? 'إجمالي الموظفين' : 'Total Employees'} value={stats.totalEmployees ?? stats.total ?? 0}         icon={Users}       color="blue"   />
        <StatCard title={isRTL ? 'الموظفون النشطون' : 'Active Employees'} value={stats.active ?? 0}                              icon={UserCheck}   color="green"  />
        <StatCard title={isRTL ? 'في إجازة' : 'On Leave'}               value={stats.onLeave ?? 0}                              icon={CalendarOff} color="yellow" />
        <StatCard title={isRTL ? 'رواتب الشهر' : 'Monthly Payroll'}     value={formatCurrency(stats.monthlyPayroll ?? 850000)} icon={DollarSign}  color="purple" />
      </div>

      {/* Secondary KPIs */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="card p-4 flex items-center gap-4 bg-blue-50 dark:bg-blue-900/20">
          <div className="w-10 h-10 bg-blue-500 rounded-xl flex items-center justify-center flex-shrink-0">
            <Clock size={18} className="text-white" />
          </div>
          <div>
            <p className="text-xs text-gray-500 dark:text-gray-400">{isRTL ? 'حضور اليوم' : "Today's Attendance"}</p>
            <p className="text-xl font-bold text-gray-900 dark:text-white">
              {stats.todayPresent ?? 102} / {stats.totalEmployees ?? stats.total ?? 128}
            </p>
          </div>
        </div>
        <div className="card p-4 flex items-center gap-4 bg-yellow-50 dark:bg-yellow-900/20">
          <div className="w-10 h-10 bg-yellow-500 rounded-xl flex items-center justify-center flex-shrink-0">
            <AlertCircle size={18} className="text-white" />
          </div>
          <div>
            <p className="text-xs text-gray-500 dark:text-gray-400">{isRTL ? 'إجازات معلقة' : 'Pending Leaves'}</p>
            <p className="text-xl font-bold text-gray-900 dark:text-white">{stats.pendingLeaves ?? 3}</p>
          </div>
        </div>
        <div className="card p-4 flex items-center gap-4 bg-green-50 dark:bg-green-900/20">
          <div className="w-10 h-10 bg-green-500 rounded-xl flex items-center justify-center flex-shrink-0">
            <TrendingUp size={18} className="text-white" />
          </div>
          <div>
            <p className="text-xs text-gray-500 dark:text-gray-400">{isRTL ? 'نمو الموظفين' : 'Employee Growth'}</p>
            <p className="text-xl font-bold text-green-600">+12%</p>
          </div>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Bar chart */}
        <div className="lg:col-span-2 card p-5">
          <h3 className="font-semibold text-gray-900 dark:text-white mb-4">
            {isRTL ? 'حضور الأسبوع الحالي' : 'This Week Attendance'}
          </h3>
          <ResponsiveContainer width="100%" height={230}>
            <BarChart data={weeklyData} margin={{ top: 5, right: 5, left: -20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="label" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} />
              <Tooltip
                contentStyle={{ background: 'var(--tooltip-bg, #fff)', border: '1px solid #e5e7eb', borderRadius: 8 }}
              />
              <Legend />
              <Bar dataKey="present" fill="#3b82f6" radius={[4,4,0,0]} name={isRTL ? 'حاضر' : 'Present'} />
              <Bar dataKey="absent"  fill="#fca5a5" radius={[4,4,0,0]} name={isRTL ? 'غائب'  : 'Absent'}  />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Pie chart */}
        <div className="card p-5">
          <h3 className="font-semibold text-gray-900 dark:text-white mb-4">
            {isRTL ? 'توزيع الأقسام' : 'By Department'}
          </h3>
          <ResponsiveContainer width="100%" height={180}>
            <PieChart>
              <Pie
                data={stats.byDepartment ?? mockDashboardStats.byDepartment}
                dataKey="count"
                nameKey={isRTL ? 'nameAr' : 'name'}
                cx="50%" cy="50%" outerRadius={75}
                label={({ percent }) => `${(percent * 100).toFixed(0)}%`}
                labelLine={false}
              >
                {(stats.byDepartment ?? mockDashboardStats.byDepartment).map((_: any, i: number) => (
                  <Cell key={i} fill={COLORS[i % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
          <div className="space-y-1.5 mt-2">
            {(stats.byDepartment ?? mockDashboardStats.byDepartment).slice(0, 5).map((d: any, i: number) => (
              <div key={i} className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ background: COLORS[i % COLORS.length] }} />
                  <span className="text-gray-600 dark:text-gray-400 truncate max-w-[120px]">{isRTL ? d.nameAr : d.name}</span>
                </div>
                <span className="font-semibold text-gray-900 dark:text-white">{d.count}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="card p-5">
        <div className="flex items-center gap-2 mb-4">
          <Activity size={18} className="text-primary-600" />
          <h3 className="font-semibold text-gray-900 dark:text-white">
            {isRTL ? 'النشاط الأخير' : 'Recent Activity'}
          </h3>
        </div>
        <div className="space-y-3">
          {(stats.recentActivities ?? mockDashboardStats.recentActivities).map((activity: any) => (
            <div key={activity.id} className="flex items-start gap-3 p-3 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors">
              <span className="text-lg flex-shrink-0 mt-0.5">{activity.icon}</span>
              <div className="flex-1 min-w-0">
                <p className="text-sm text-gray-700 dark:text-gray-300">
                  {isRTL ? activity.textAr : activity.textEn}
                </p>
              </div>
              <span className="text-xs text-gray-400 dark:text-gray-500 flex-shrink-0 mt-0.5">{activity.time}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
