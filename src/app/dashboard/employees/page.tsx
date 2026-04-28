'use client';

import { useState, useEffect, useCallback } from 'react';
import { useApp } from '@/contexts/AppContext';
import Table from '@/components/Table';
import Modal from '@/components/Modal';
import Pagination from '@/components/Pagination';
import StatCard from '@/components/StatCard';
import { api } from '@/lib/api';
import { formatCurrency, formatDate, getStatusColor } from '@/lib/utils';
import { Plus, Search, Edit, Trash2, Users, UserCheck, CalendarOff, UserX } from 'lucide-react';
import toast from 'react-hot-toast';

export default function EmployeesPage() {
  const { t, isRTL } = useApp();
  const [employees, setEmployees] = useState<any[]>([]);
  const [departments, setDepartments] = useState<any[]>([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingEmployee, setEditingEmployee] = useState<any>(null);
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);
  const [stats, setStats] = useState<any>(null);
  const [form, setForm] = useState<any>({});

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const [empRes, deptRes, statsRes] = await Promise.all([
        api.getEmployees({ page, limit: 10, search, status: statusFilter }),
        api.getDepartments(),
        api.getEmployeeStats(),
      ]);
      setEmployees(empRes.data.data || []);
      setTotal(empRes.data.total || 0);
      setDepartments(deptRes.data || []);
      setStats(statsRes.data);
    } catch {
      toast.error(isRTL ? 'خطأ في تحميل البيانات' : 'Error loading data');
    } finally {
      setLoading(false);
    }
  }, [page, search, statusFilter, isRTL]);

  useEffect(() => { load(); }, [load]);

  const openAdd = () => {
    setEditingEmployee(null);
    setForm({ status: 'active', gender: 'male' });
    setModalOpen(true);
  };

  const openEdit = (emp: any) => {
    setEditingEmployee(emp);
    setForm({
      ...emp,
      department: emp.department?._id || emp.department,
      manager: emp.manager?._id || emp.manager,
    });
    setModalOpen(true);
  };

  const handleSave = async () => {
    try {
      if (editingEmployee) {
        await api.updateEmployee(editingEmployee._id, form);
        toast.success(isRTL ? 'تم تحديث الموظف' : 'Employee updated');
      } else {
        await api.createEmployee(form);
        toast.success(isRTL ? 'تم إضافة الموظف' : 'Employee added');
      }
      setModalOpen(false);
      load();
    } catch (e: any) {
      toast.error(e.response?.data?.message || (isRTL ? 'حدث خطأ' : 'An error occurred'));
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await api.deleteEmployee(id);
      toast.success(isRTL ? 'تم حذف الموظف' : 'Employee deleted');
      setDeleteConfirm(null);
      load();
    } catch {
      toast.error(isRTL ? 'فشل الحذف' : 'Delete failed');
    }
  };

  const columns = [
    {
      key: 'name', header: t('fullName') as string,
      render: (row: any) => (
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-primary-100 dark:bg-primary-900/30 rounded-full flex items-center justify-center text-primary-700 dark:text-primary-300 font-semibold text-xs flex-shrink-0">
            {row.firstName?.[0]}{row.lastName?.[0]}
          </div>
          <div>
            <p className="font-medium text-gray-900 dark:text-white">{row.firstName} {row.lastName}</p>
            <p className="text-xs text-gray-400">{row.employeeId}</p>
          </div>
        </div>
      ),
    },
    { key: 'email', header: t('email') as string, render: (row: any) => <span className="text-sm">{row.email}</span> },
    { key: 'department', header: t('department') as string, render: (row: any) => <span>{isRTL ? row.department?.nameAr : row.department?.name}</span> },
    { key: 'position', header: t('position') as string },
    { key: 'salary', header: t('salary') as string, render: (row: any) => formatCurrency(row.salary || 0) },
    {
      key: 'status', header: t('status') as string,
      render: (row: any) => (
        <span className={`badge ${getStatusColor(row.status)}`}>
          {t(row.status as any) as string}
        </span>
      ),
    },
    {
      key: 'actions', header: t('actions') as string,
      render: (row: any) => (
        <div className="flex items-center gap-1">
          <button onClick={(e) => { e.stopPropagation(); openEdit(row); }} className="p-1.5 rounded-lg hover:bg-blue-50 dark:hover:bg-blue-900/20 text-blue-600 dark:text-blue-400">
            <Edit size={15} />
          </button>
          <button onClick={(e) => { e.stopPropagation(); setDeleteConfirm(row._id); }} className="p-1.5 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20 text-red-500">
            <Trash2 size={15} />
          </button>
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">{t('employees') as string}</h1>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">{total} {isRTL ? 'موظف' : 'employees'}</p>
        </div>
        <button onClick={openAdd} className="btn-primary">
          <Plus size={18} />
          {t('addEmployee') as string}
        </button>
      </div>

      {/* Stats */}
      {stats && (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          <StatCard title={t('totalEmployees') as string} value={stats.total} icon={Users} color="blue" />
          <StatCard title={t('activeEmployees') as string} value={stats.active} icon={UserCheck} color="green" />
          <StatCard title={t('onLeave') as string} value={stats.onLeave} icon={CalendarOff} color="yellow" />
          <StatCard title={isRTL ? 'منتهي الخدمة' : 'Terminated'} value={stats.terminated} icon={UserX} color="red" />
        </div>
      )}

      {/* Filters */}
      <div className="card p-4 flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search size={16} className="absolute top-1/2 -translate-y-1/2 start-3 text-gray-400" />
          <input
            className="input ps-9"
            placeholder={t('search') as string}
            value={search}
            onChange={e => { setSearch(e.target.value); setPage(1); }}
          />
        </div>
        <select className="input w-full sm:w-48" value={statusFilter} onChange={e => { setStatusFilter(e.target.value); setPage(1); }}>
          <option value="">{isRTL ? 'كل الحالات' : 'All Statuses'}</option>
          <option value="active">{t('active') as string}</option>
          <option value="inactive">{t('inactive') as string}</option>
          <option value="on_leave">{t('on_leave') as string}</option>
          <option value="terminated">{t('terminated') as string}</option>
        </select>
      </div>

      {/* Table */}
      <div className="card p-0 overflow-hidden">
        <Table columns={columns} data={employees} loading={loading} />
        <div className="p-4 border-t border-gray-100 dark:border-gray-800">
          <Pagination page={page} total={total} limit={10} onPageChange={setPage} />
        </div>
      </div>

      {/* Add/Edit Modal */}
      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title={editingEmployee ? t('editEmployee') as string : t('addEmployee') as string} size="xl">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="label">{t('firstName') as string} *</label>
            <input className="input" value={form.firstName || ''} onChange={e => setForm({ ...form, firstName: e.target.value })} />
          </div>
          <div>
            <label className="label">{t('lastName') as string} *</label>
            <input className="input" value={form.lastName || ''} onChange={e => setForm({ ...form, lastName: e.target.value })} />
          </div>
          <div>
            <label className="label">{t('email') as string} *</label>
            <input className="input" type="email" value={form.email || ''} onChange={e => setForm({ ...form, email: e.target.value })} />
          </div>
          <div>
            <label className="label">{t('employeeId') as string} *</label>
            <input className="input" value={form.employeeId || ''} onChange={e => setForm({ ...form, employeeId: e.target.value })} />
          </div>
          <div>
            <label className="label">{t('phone') as string}</label>
            <input className="input" value={form.phone || ''} onChange={e => setForm({ ...form, phone: e.target.value })} />
          </div>
          <div>
            <label className="label">{t('position') as string}</label>
            <input className="input" value={form.position || ''} onChange={e => setForm({ ...form, position: e.target.value })} />
          </div>
          <div>
            <label className="label">{t('department') as string}</label>
            <select className="input" value={form.department || ''} onChange={e => setForm({ ...form, department: e.target.value })}>
              <option value="">{isRTL ? 'اختر قسم' : 'Select department'}</option>
              {departments.map((d: any) => (
                <option key={d._id} value={d._id}>{isRTL ? d.nameAr : d.name}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="label">{t('salary') as string}</label>
            <input className="input" type="number" value={form.salary || ''} onChange={e => setForm({ ...form, salary: Number(e.target.value) })} />
          </div>
          <div>
            <label className="label">{t('hireDate') as string}</label>
            <input className="input" type="date" value={form.hireDate ? form.hireDate.split('T')[0] : ''} onChange={e => setForm({ ...form, hireDate: e.target.value })} />
          </div>
          <div>
            <label className="label">{t('gender') as string}</label>
            <select className="input" value={form.gender || 'male'} onChange={e => setForm({ ...form, gender: e.target.value })}>
              <option value="male">{t('male') as string}</option>
              <option value="female">{t('female') as string}</option>
            </select>
          </div>
          <div>
            <label className="label">{t('status') as string}</label>
            <select className="input" value={form.status || 'active'} onChange={e => setForm({ ...form, status: e.target.value })}>
              <option value="active">{t('active') as string}</option>
              <option value="inactive">{t('inactive') as string}</option>
              <option value="on_leave">{t('on_leave') as string}</option>
              <option value="terminated">{t('terminated') as string}</option>
            </select>
          </div>
          <div>
            <label className="label">{t('nationalId') as string}</label>
            <input className="input" value={form.nationalId || ''} onChange={e => setForm({ ...form, nationalId: e.target.value })} />
          </div>
          <div className="sm:col-span-2">
            <label className="label">{t('address') as string}</label>
            <input className="input" value={form.address || ''} onChange={e => setForm({ ...form, address: e.target.value })} />
          </div>
          <div className="sm:col-span-2">
            <label className="label">{t('notes') as string}</label>
            <textarea className="input" rows={3} value={form.notes || ''} onChange={e => setForm({ ...form, notes: e.target.value })} />
          </div>
        </div>
        <div className="flex gap-3 mt-6 justify-end">
          <button className="btn-secondary" onClick={() => setModalOpen(false)}>{t('cancel') as string}</button>
          <button className="btn-primary" onClick={handleSave}>{t('save') as string}</button>
        </div>
      </Modal>

      {/* Delete confirm */}
      <Modal isOpen={!!deleteConfirm} onClose={() => setDeleteConfirm(null)} title={isRTL ? 'تأكيد الحذف' : 'Confirm Delete'} size="sm">
        <p className="text-gray-600 dark:text-gray-400">{isRTL ? 'هل أنت متأكد من حذف هذا الموظف؟' : 'Are you sure you want to delete this employee?'}</p>
        <div className="flex gap-3 mt-6 justify-end">
          <button className="btn-secondary" onClick={() => setDeleteConfirm(null)}>{t('cancel') as string}</button>
          <button className="btn-danger" onClick={() => deleteConfirm && handleDelete(deleteConfirm)}>
            <Trash2 size={16} /> {t('delete') as string}
          </button>
        </div>
      </Modal>
    </div>
  );
}
