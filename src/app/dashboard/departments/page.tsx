'use client';

import { useState, useEffect, useCallback } from 'react';
import { useApp } from '@/contexts/AppContext';
import Modal from '@/components/Modal';
import { api } from '@/lib/api';
import { Plus, Edit, Trash2, Building2, Users } from 'lucide-react';
import toast from 'react-hot-toast';

export default function DepartmentsPage() {
  const { t, isRTL } = useApp();
  const [departments, setDepartments] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingDept, setEditingDept] = useState<any>(null);
  const [form, setForm] = useState<any>({});

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const res = await api.getDepartments();
      setDepartments(res.data || []);
    } catch {
      toast.error(isRTL ? 'خطأ في التحميل' : 'Load error');
    } finally {
      setLoading(false);
    }
  }, [isRTL]);

  useEffect(() => { load(); }, [load]);

  const openAdd = () => { setEditingDept(null); setForm({}); setModalOpen(true); };
  const openEdit = (dept: any) => { setEditingDept(dept); setForm(dept); setModalOpen(true); };

  const handleSave = async () => {
    try {
      if (editingDept) {
        await api.updateDepartment(editingDept._id, form);
        toast.success(isRTL ? 'تم التحديث' : 'Updated');
      } else {
        await api.createDepartment(form);
        toast.success(isRTL ? 'تم الإضافة' : 'Created');
      }
      setModalOpen(false);
      load();
    } catch {
      toast.error(isRTL ? 'حدث خطأ' : 'Error occurred');
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm(isRTL ? 'هل أنت متأكد؟' : 'Are you sure?')) return;
    try {
      await api.deleteDepartment(id);
      toast.success(isRTL ? 'تم الحذف' : 'Deleted');
      load();
    } catch {
      toast.error(isRTL ? 'فشل الحذف' : 'Delete failed');
    }
  };

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">{t('departments') as string}</h1>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">{departments.length} {isRTL ? 'قسم' : 'departments'}</p>
        </div>
        <button onClick={openAdd} className="btn-primary">
          <Plus size={18} /> {t('addDepartment') as string}
        </button>
      </div>

      {loading ? (
        <div className="text-center py-12">
          <div className="animate-spin w-8 h-8 border-2 border-primary-500 border-t-transparent rounded-full mx-auto"></div>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
          {departments.map((dept: any) => (
            <div key={dept._id} className="card p-5 hover:shadow-md transition-shadow">
              <div className="flex items-start justify-between mb-4">
                <div className="w-12 h-12 bg-primary-100 dark:bg-primary-900/30 rounded-2xl flex items-center justify-center">
                  <Building2 size={22} className="text-primary-600 dark:text-primary-400" />
                </div>
                <div className="flex gap-1">
                  <button onClick={() => openEdit(dept)} className="p-1.5 rounded-lg hover:bg-blue-50 dark:hover:bg-blue-900/20 text-blue-600">
                    <Edit size={15} />
                  </button>
                  <button onClick={() => handleDelete(dept._id)} className="p-1.5 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20 text-red-500">
                    <Trash2 size={15} />
                  </button>
                </div>
              </div>
              <h3 className="font-bold text-gray-900 dark:text-white">{isRTL ? dept.nameAr : dept.name}</h3>
              <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5">{isRTL ? dept.name : dept.nameAr}</p>
              {dept.description && (
                <p className="text-sm text-gray-500 dark:text-gray-400 mt-2 line-clamp-2">
                  {isRTL ? dept.descriptionAr : dept.description}
                </p>
              )}
              <div className="flex items-center gap-2 mt-4 pt-4 border-t border-gray-100 dark:border-gray-800">
                <Users size={14} className="text-gray-400" />
                <span className="text-sm text-gray-500 dark:text-gray-400">
                  {dept.manager ? `${dept.manager.firstName} ${dept.manager.lastName}` : (isRTL ? 'لا يوجد مدير' : 'No manager')}
                </span>
              </div>
            </div>
          ))}
          {departments.length === 0 && (
            <div className="col-span-3 text-center py-16 text-gray-400 dark:text-gray-500">
              <Building2 size={40} className="mx-auto mb-3 opacity-30" />
              <p>{t('noData') as string}</p>
            </div>
          )}
        </div>
      )}

      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title={editingDept ? t('editDepartment') as string : t('addDepartment') as string}>
        <div className="space-y-4">
          <div>
            <label className="label">{t('departmentName') as string} (EN) *</label>
            <input className="input" value={form.name || ''} onChange={e => setForm({ ...form, name: e.target.value })} />
          </div>
          <div>
            <label className="label">{t('departmentNameAr') as string} *</label>
            <input className="input" dir="rtl" value={form.nameAr || ''} onChange={e => setForm({ ...form, nameAr: e.target.value })} />
          </div>
          <div>
            <label className="label">{t('description') as string} (EN)</label>
            <textarea className="input" rows={3} value={form.description || ''} onChange={e => setForm({ ...form, description: e.target.value })} />
          </div>
          <div>
            <label className="label">{t('descriptionAr') as string}</label>
            <textarea className="input" rows={3} dir="rtl" value={form.descriptionAr || ''} onChange={e => setForm({ ...form, descriptionAr: e.target.value })} />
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
