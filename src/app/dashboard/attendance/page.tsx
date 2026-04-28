'use client';

import { useState, useEffect, useCallback } from 'react';
import { useApp } from '@/contexts/AppContext';
import Table from '@/components/Table';
import Pagination from '@/components/Pagination';
import Modal from '@/components/Modal';
import { api } from '@/lib/api';
import { getStatusColor, formatDate, formatTime } from '@/lib/utils';
import { Plus, Search, Clock, CheckCircle, XCircle } from 'lucide-react';
import toast from 'react-hot-toast';

export default function AttendancePage() {
  const { t, isRTL } = useApp();
  const [records, setRecords] = useState<any[]>([]);
  const [employees, setEmployees] = useState<any[]>([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState<any>({ status: 'present', date: new Date().toISOString().split('T')[0] });

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const [attRes, empRes] = await Promise.all([
        api.getAttendance({ page, limit: 15 }),
        api.getEmployees({ limit: 100 }),
      ]);
      setRecords(attRes.data.data || []);
      setTotal(attRes.data.total || 0);
      setEmployees(empRes.data.data || []);
    } catch {
      toast.error(isRTL ? 'خطأ في التحميل' : 'Load error');
    } finally {
      setLoading(false);
    }
  }, [page, isRTL]);

  useEffect(() => { load(); }, [load]);

  const handleSave = async () => {
    try {
      await api.createAttendance(form);
      toast.success(isRTL ? 'تم التسجيل' : 'Record added');
      setModalOpen(false);
      load();
    } catch {
      toast.error(isRTL ? 'حدث خطأ' : 'Error occurred');
    }
  };

  const columns = [
    {
      key: 'employee', header: t('fullName') as string,
      render: (row: any) => (
        <span className="font-medium">{row.employee?.firstName} {row.employee?.lastName}</span>
      ),
    },
    { key: 'employeeId', header: t('employeeId') as string, render: (row: any) => <span className="text-xs text-gray-400">{row.employee?.employeeId}</span> },
    { key: 'date', header: t('date') as string, render: (row: any) => formatDate(row.date, isRTL ? 'ar-SA' : 'en-US') },
    { key: 'checkIn', header: t('checkIn') as string, render: (row: any) => row.checkIn ? <span className="flex items-center gap-1 text-green-600"><CheckCircle size={13} />{formatTime(row.checkIn)}</span> : '-' },
    { key: 'checkOut', header: t('checkOut') as string, render: (row: any) => row.checkOut ? <span className="flex items-center gap-1 text-blue-600"><CheckCircle size={13} />{formatTime(row.checkOut)}</span> : '-' },
    { key: 'workHours', header: t('workHours') as string, render: (row: any) => row.workHours ? `${row.workHours}h` : '-' },
    {
      key: 'status', header: t('status') as string,
      render: (row: any) => <span className={`badge ${getStatusColor(row.status)}`}>{t(row.status as any) as string}</span>,
    },
  ];

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">{t('attendance') as string}</h1>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">{total} {isRTL ? 'سجل' : 'records'}</p>
        </div>
        <button onClick={() => setModalOpen(true)} className="btn-primary">
          <Plus size={18} /> {isRTL ? 'إضافة سجل' : 'Add Record'}
        </button>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          { label: t('present') as string, value: records.filter(r => r.status === 'present').length, color: 'text-green-600', bg: 'bg-green-50 dark:bg-green-900/20' },
          { label: t('absent') as string, value: records.filter(r => r.status === 'absent').length, color: 'text-red-600', bg: 'bg-red-50 dark:bg-red-900/20' },
          { label: t('late') as string, value: records.filter(r => r.status === 'late').length, color: 'text-orange-600', bg: 'bg-orange-50 dark:bg-orange-900/20' },
          { label: t('remote') as string, value: records.filter(r => r.status === 'remote').length, color: 'text-purple-600', bg: 'bg-purple-50 dark:bg-purple-900/20' },
        ].map(item => (
          <div key={item.label} className={`card p-4 ${item.bg}`}>
            <p className="text-sm text-gray-500 dark:text-gray-400">{item.label}</p>
            <p className={`text-2xl font-bold ${item.color}`}>{item.value}</p>
          </div>
        ))}
      </div>

      {/* Table */}
      <div className="card p-0 overflow-hidden">
        <Table columns={columns} data={records} loading={loading} />
        <div className="p-4 border-t border-gray-100 dark:border-gray-800">
          <Pagination page={page} total={total} limit={15} onPageChange={setPage} />
        </div>
      </div>

      {/* Modal */}
      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title={isRTL ? 'إضافة سجل حضور' : 'Add Attendance Record'}>
        <div className="space-y-4">
          <div>
            <label className="label">{t('employees') as string} *</label>
            <select className="input" value={form.employee || ''} onChange={e => setForm({ ...form, employee: e.target.value })}>
              <option value="">{isRTL ? 'اختر موظف' : 'Select employee'}</option>
              {employees.map((e: any) => (
                <option key={e._id} value={e._id}>{e.firstName} {e.lastName} ({e.employeeId})</option>
              ))}
            </select>
          </div>
          <div>
            <label className="label">{t('date') as string} *</label>
            <input className="input" type="date" value={form.date || ''} onChange={e => setForm({ ...form, date: e.target.value })} />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="label">{t('checkIn') as string}</label>
              <input className="input" type="time" value={form.checkInTime || ''} onChange={e => setForm({ ...form, checkInTime: e.target.value })} />
            </div>
            <div>
              <label className="label">{t('checkOut') as string}</label>
              <input className="input" type="time" value={form.checkOutTime || ''} onChange={e => setForm({ ...form, checkOutTime: e.target.value })} />
            </div>
          </div>
          <div>
            <label className="label">{t('status') as string}</label>
            <select className="input" value={form.status || 'present'} onChange={e => setForm({ ...form, status: e.target.value })}>
              <option value="present">{t('present') as string}</option>
              <option value="absent">{t('absent') as string}</option>
              <option value="late">{t('late') as string}</option>
              <option value="half_day">{t('half_day') as string}</option>
              <option value="remote">{t('remote') as string}</option>
            </select>
          </div>
          <div>
            <label className="label">{t('notes') as string}</label>
            <textarea className="input" rows={2} value={form.notes || ''} onChange={e => setForm({ ...form, notes: e.target.value })} />
          </div>
        </div>
        <div className="flex gap-3 mt-6 justify-end">
          <button className="btn-secondary" onClick={() => setModalOpen(false)}>{t('cancel') as string}</button>
          <button className="btn-primary" onClick={handleSave}>{t('save') as string}</button>
        </div>
      </Modal>
    </div>
  );
}
