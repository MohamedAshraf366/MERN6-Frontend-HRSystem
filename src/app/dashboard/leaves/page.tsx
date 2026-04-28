'use client';

import { useState, useEffect, useCallback } from 'react';
import { useApp } from '@/contexts/AppContext';
import Table from '@/components/Table';
import Modal from '@/components/Modal';
import Pagination from '@/components/Pagination';
import { api } from '@/lib/api';
import { getStatusColor, formatDate } from '@/lib/utils';
import { Plus, CheckCircle, XCircle } from 'lucide-react';
import toast from 'react-hot-toast';

export default function LeavesPage() {
  const { t, isRTL } = useApp();
  const [leaves, setLeaves] = useState<any[]>([]);
  const [employees, setEmployees] = useState<any[]>([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [statusFilter, setStatusFilter] = useState('');
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [rejectModal, setRejectModal] = useState<string | null>(null);
  const [rejectReason, setRejectReason] = useState('');
  const [form, setForm] = useState<any>({ type: 'annual' });

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const [lvRes, empRes] = await Promise.all([
        api.getLeaves({ page, limit: 10, status: statusFilter }),
        api.getEmployees({ limit: 200 }),
      ]);
      setLeaves(lvRes.data.data || []);
      setTotal(lvRes.data.total || 0);
      setEmployees(empRes.data.data || []);
    } catch {
      toast.error(isRTL ? 'خطأ' : 'Error');
    } finally {
      setLoading(false);
    }
  }, [page, statusFilter, isRTL]);

  useEffect(() => { load(); }, [load]);

  const handleSave = async () => {
    try {
      await api.createLeave(form);
      toast.success(isRTL ? 'تم إرسال الطلب' : 'Leave request submitted');
      setModalOpen(false);
      load();
    } catch {
      toast.error(isRTL ? 'حدث خطأ' : 'Error');
    }
  };

  const handleApprove = async (id: string) => {
    try {
      await api.approveLeave(id, 'admin');
      toast.success(isRTL ? 'تمت الموافقة' : 'Approved');
      load();
    } catch {
      toast.error(isRTL ? 'فشل' : 'Failed');
    }
  };

  const handleReject = async () => {
    if (!rejectModal) return;
    try {
      await api.rejectLeave(rejectModal, rejectReason);
      toast.success(isRTL ? 'تم الرفض' : 'Rejected');
      setRejectModal(null);
      setRejectReason('');
      load();
    } catch {
      toast.error(isRTL ? 'فشل' : 'Failed');
    }
  };

  const leaveTypeLabel = (type: string) => {
    const map: Record<string, string> = {
      annual: isRTL ? 'سنوية' : 'Annual',
      sick: isRTL ? 'مرضية' : 'Sick',
      maternity: isRTL ? 'أمومة' : 'Maternity',
      paternity: isRTL ? 'أبوة' : 'Paternity',
      emergency: isRTL ? 'طارئة' : 'Emergency',
      unpaid: isRTL ? 'بدون راتب' : 'Unpaid',
    };
    return map[type] || type;
  };

  const columns = [
    {
      key: 'employee', header: t('fullName') as string,
      render: (row: any) => <span className="font-medium">{row.employee?.firstName} {row.employee?.lastName}</span>,
    },
    { key: 'type', header: t('leaveType') as string, render: (row: any) => <span className="badge bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400">{leaveTypeLabel(row.type)}</span> },
    { key: 'startDate', header: t('startDate') as string, render: (row: any) => formatDate(row.startDate, isRTL ? 'ar-SA' : 'en-US') },
    { key: 'endDate', header: t('endDate') as string, render: (row: any) => formatDate(row.endDate, isRTL ? 'ar-SA' : 'en-US') },
    { key: 'days', header: t('days') as string, render: (row: any) => <span className="font-medium">{row.days}</span> },
    { key: 'status', header: t('status') as string, render: (row: any) => <span className={`badge ${getStatusColor(row.status)}`}>{t(row.status as any) as string}</span> },
    {
      key: 'actions', header: t('actions') as string,
      render: (row: any) => row.status === 'pending' ? (
        <div className="flex items-center gap-1">
          <button onClick={() => handleApprove(row._id)} className="p-1.5 rounded-lg hover:bg-green-50 dark:hover:bg-green-900/20 text-green-600" title={t('approve') as string}>
            <CheckCircle size={16} />
          </button>
          <button onClick={() => { setRejectModal(row._id); setRejectReason(''); }} className="p-1.5 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20 text-red-500" title={t('reject') as string}>
            <XCircle size={16} />
          </button>
        </div>
      ) : null,
    },
  ];

  const counts = {
    pending: leaves.filter(l => l.status === 'pending').length,
    approved: leaves.filter(l => l.status === 'approved').length,
    rejected: leaves.filter(l => l.status === 'rejected').length,
  };

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">{t('leaves') as string}</h1>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">{total} {isRTL ? 'طلب' : 'requests'}</p>
        </div>
        <button onClick={() => { setForm({ type: 'annual' }); setModalOpen(true); }} className="btn-primary">
          <Plus size={18} /> {t('requestLeave') as string}
        </button>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-3 gap-3">
        {[
          { label: t('pending') as string, value: counts.pending, color: 'text-yellow-600', bg: 'bg-yellow-50 dark:bg-yellow-900/20' },
          { label: t('approved') as string, value: counts.approved, color: 'text-green-600', bg: 'bg-green-50 dark:bg-green-900/20' },
          { label: t('rejected') as string, value: counts.rejected, color: 'text-red-600', bg: 'bg-red-50 dark:bg-red-900/20' },
        ].map(item => (
          <div key={item.label} className={`card p-4 ${item.bg}`}>
            <p className="text-sm text-gray-500 dark:text-gray-400">{item.label}</p>
            <p className={`text-2xl font-bold ${item.color}`}>{item.value}</p>
          </div>
        ))}
      </div>

      {/* Filter */}
      <div className="card p-4 flex gap-3">
        <select className="input w-full sm:w-48" value={statusFilter} onChange={e => { setStatusFilter(e.target.value); setPage(1); }}>
          <option value="">{isRTL ? 'كل الحالات' : 'All Statuses'}</option>
          <option value="pending">{t('pending') as string}</option>
          <option value="approved">{t('approved') as string}</option>
          <option value="rejected">{t('rejected') as string}</option>
          <option value="cancelled">{t('cancelled') as string}</option>
        </select>
      </div>

      <div className="card p-0 overflow-hidden">
        <Table columns={columns} data={leaves} loading={loading} />
        <div className="p-4 border-t border-gray-100 dark:border-gray-800">
          <Pagination page={page} total={total} limit={10} onPageChange={setPage} />
        </div>
      </div>

      {/* Request modal */}
      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title={t('requestLeave') as string}>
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
            <label className="label">{t('leaveType') as string} *</label>
            <select className="input" value={form.type || 'annual'} onChange={e => setForm({ ...form, type: e.target.value })}>
              {['annual', 'sick', 'maternity', 'paternity', 'emergency', 'unpaid'].map(type => (
                <option key={type} value={type}>{leaveTypeLabel(type)}</option>
              ))}
            </select>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="label">{t('startDate') as string} *</label>
              <input className="input" type="date" value={form.startDate || ''} onChange={e => setForm({ ...form, startDate: e.target.value })} />
            </div>
            <div>
              <label className="label">{t('endDate') as string} *</label>
              <input className="input" type="date" value={form.endDate || ''} onChange={e => setForm({ ...form, endDate: e.target.value })} />
            </div>
          </div>
          <div>
            <label className="label">{t('reason') as string}</label>
            <textarea className="input" rows={3} value={form.reason || ''} onChange={e => setForm({ ...form, reason: e.target.value })} />
          </div>
        </div>
        <div className="flex gap-3 mt-6 justify-end">
          <button className="btn-secondary" onClick={() => setModalOpen(false)}>{t('cancel') as string}</button>
          <button className="btn-primary" onClick={handleSave}>{t('submit') as string}</button>
        </div>
      </Modal>

      {/* Reject modal */}
      <Modal isOpen={!!rejectModal} onClose={() => setRejectModal(null)} title={t('reject') as string} size="sm">
        <div>
          <label className="label">{t('rejectionReason') as string}</label>
          <textarea className="input" rows={3} value={rejectReason} onChange={e => setRejectReason(e.target.value)} />
        </div>
        <div className="flex gap-3 mt-6 justify-end">
          <button className="btn-secondary" onClick={() => setRejectModal(null)}>{t('cancel') as string}</button>
          <button className="btn-danger" onClick={handleReject}><XCircle size={16} />{t('reject') as string}</button>
        </div>
      </Modal>
    </div>
  );
}
