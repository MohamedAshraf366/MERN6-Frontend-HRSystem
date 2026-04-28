'use client';

import { useState, useEffect, useCallback } from 'react';
import { useApp } from '@/contexts/AppContext';
import Table from '@/components/Table';
import Modal from '@/components/Modal';
import Pagination from '@/components/Pagination';
import { api } from '@/lib/api';
import { formatCurrency, getStatusColor } from '@/lib/utils';
import { Plus, DollarSign, CheckCircle } from 'lucide-react';
import toast from 'react-hot-toast';

export default function PayrollPage() {
  const { t, isRTL } = useApp();
  const [payrolls, setPayrolls] = useState<any[]>([]);
  const [employees, setEmployees] = useState<any[]>([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedMonth, setSelectedMonth] = useState(new Date().getMonth() + 1);
  const [selectedYear, setSelectedYear] = useState(new Date().getFullYear());
  const [form, setForm] = useState<any>({ basicSalary: 0, allowances: 0, overtime: 0, deductions: 0, tax: 0 });

  const months = t('months') as string[];

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const [payRes, empRes] = await Promise.all([
        api.getPayroll({ page, limit: 10, month: selectedMonth, year: selectedYear }),
        api.getEmployees({ limit: 200 }),
      ]);
      setPayrolls(payRes.data.data || []);
      setTotal(payRes.data.total || 0);
      setEmployees(empRes.data.data || []);
    } catch {
      toast.error(isRTL ? 'خطأ' : 'Error');
    } finally {
      setLoading(false);
    }
  }, [page, selectedMonth, selectedYear, isRTL]);

  useEffect(() => { load(); }, [load]);

  const net = (form.basicSalary || 0) + (form.allowances || 0) + (form.overtime || 0) - (form.deductions || 0) - (form.tax || 0);

  const handleSave = async () => {
    try {
      await api.createPayroll({ ...form, month: selectedMonth, year: selectedYear, netSalary: net });
      toast.success(isRTL ? 'تم إنشاء الراتب' : 'Payroll created');
      setModalOpen(false);
      load();
    } catch {
      toast.error(isRTL ? 'حدث خطأ' : 'Error');
    }
  };

  const handleMarkPaid = async (id: string) => {
    try {
      await api.markAsPaid(id);
      toast.success(isRTL ? 'تم التأشير كمدفوع' : 'Marked as paid');
      load();
    } catch {
      toast.error(isRTL ? 'فشل' : 'Failed');
    }
  };

  const totalNet = payrolls.reduce((sum, p) => sum + p.netSalary, 0);
  const paidCount = payrolls.filter(p => p.status === 'paid').length;

  const columns = [
    {
      key: 'employee', header: t('fullName') as string,
      render: (row: any) => <span className="font-medium">{row.employee?.firstName} {row.employee?.lastName}</span>,
    },
    { key: 'basicSalary', header: t('basicSalary') as string, render: (row: any) => formatCurrency(row.basicSalary) },
    { key: 'allowances', header: t('allowances') as string, render: (row: any) => formatCurrency(row.allowances) },
    { key: 'deductions', header: t('deductions') as string, render: (row: any) => <span className="text-red-600">-{formatCurrency(row.deductions)}</span> },
    { key: 'netSalary', header: t('netSalary') as string, render: (row: any) => <span className="font-bold text-green-600">{formatCurrency(row.netSalary)}</span> },
    { key: 'status', header: t('status') as string, render: (row: any) => <span className={`badge ${getStatusColor(row.status)}`}>{t(row.status as any) as string}</span> },
    {
      key: 'actions', header: '', render: (row: any) => row.status !== 'paid' ? (
        <button onClick={() => handleMarkPaid(row._id)} className="p-1.5 rounded-lg hover:bg-green-50 dark:hover:bg-green-900/20 text-green-600" title={t('markAsPaid') as string}>
          <CheckCircle size={16} />
        </button>
      ) : null,
    },
  ];

  const years = Array.from({ length: 5 }, (_, i) => new Date().getFullYear() - 2 + i);

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">{t('payroll') as string}</h1>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
            {months[selectedMonth - 1]} {selectedYear}
          </p>
        </div>
        <button onClick={() => { setForm({ basicSalary: 0, allowances: 0, overtime: 0, deductions: 0, tax: 0 }); setModalOpen(true); }} className="btn-primary">
          <Plus size={18} /> {isRTL ? 'إضافة راتب' : 'Add Payroll'}
        </button>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        <div className="card p-4 bg-green-50 dark:bg-green-900/20">
          <p className="text-sm text-gray-500 dark:text-gray-400">{isRTL ? 'إجمالي الرواتب' : 'Total Payroll'}</p>
          <p className="text-xl font-bold text-green-600">{formatCurrency(totalNet)}</p>
        </div>
        <div className="card p-4 bg-blue-50 dark:bg-blue-900/20">
          <p className="text-sm text-gray-500 dark:text-gray-400">{isRTL ? 'عدد الرواتب' : 'Payroll Count'}</p>
          <p className="text-xl font-bold text-blue-600">{payrolls.length}</p>
        </div>
        <div className="card p-4 bg-purple-50 dark:bg-purple-900/20">
          <p className="text-sm text-gray-500 dark:text-gray-400">{isRTL ? 'مدفوعة' : 'Paid'}</p>
          <p className="text-xl font-bold text-purple-600">{paidCount}</p>
        </div>
      </div>

      {/* Month/Year filter */}
      <div className="card p-4 flex flex-wrap gap-3">
        <select className="input w-full sm:w-44" value={selectedMonth} onChange={e => { setSelectedMonth(Number(e.target.value)); setPage(1); }}>
          {months.map((m, i) => <option key={i} value={i + 1}>{m}</option>)}
        </select>
        <select className="input w-full sm:w-32" value={selectedYear} onChange={e => { setSelectedYear(Number(e.target.value)); setPage(1); }}>
          {years.map(y => <option key={y} value={y}>{y}</option>)}
        </select>
      </div>

      <div className="card p-0 overflow-hidden">
        <Table columns={columns} data={payrolls} loading={loading} />
        <div className="p-4 border-t border-gray-100 dark:border-gray-800">
          <Pagination page={page} total={total} limit={10} onPageChange={setPage} />
        </div>
      </div>

      {/* Add Payroll Modal */}
      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title={isRTL ? 'إضافة راتب' : 'Add Payroll'} size="lg">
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
          <div className="grid grid-cols-2 gap-3">
            {[
              { key: 'basicSalary', label: t('basicSalary') as string },
              { key: 'allowances', label: t('allowances') as string },
              { key: 'overtime', label: t('overtime') as string },
              { key: 'deductions', label: t('deductions') as string },
              { key: 'tax', label: t('tax') as string },
            ].map(field => (
              <div key={field.key}>
                <label className="label">{field.label}</label>
                <input className="input" type="number" min="0" value={form[field.key] || ''} onChange={e => setForm({ ...form, [field.key]: Number(e.target.value) })} />
              </div>
            ))}
            <div>
              <label className="label">{t('netSalary') as string}</label>
              <div className="input bg-gray-50 dark:bg-gray-700 font-bold text-green-600 cursor-not-allowed">{formatCurrency(net)}</div>
            </div>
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
