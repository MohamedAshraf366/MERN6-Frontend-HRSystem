import axios from 'axios';
import {
  mockEmployees, mockDepartments, mockAttendance, mockLeaves, mockPayroll,
  mockDashboardStats, paginateMock, filterEmployees,
} from './mockData';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api';

// ─── Axios instance ────────────────────────────────────────────────────────────
const client = axios.create({ baseURL: API_URL, timeout: 5000 });

client.interceptors.request.use(config => {
  if (typeof window !== 'undefined') {
    const token = localStorage.getItem('hr-token');
    if (token) config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// ─── Fallback wrapper ─────────────────────────────────────────────────────────
async function withFallback<T>(apiCall: () => Promise<T>, fallback: () => T): Promise<T> {
  try {
    return await apiCall();
  } catch {
    console.warn('[HR System] API unavailable — using mock data');
    return fallback();
  }
}

const mockRes = <T>(data: T) => ({ data } as any);

export const api = {

  // ── Employees ──────────────────────────────────────────────────────────────
  getEmployees: (params: any = {}) =>
    withFallback(
      () => client.get('/employees', { params }),
      () => {
        const filtered = filterEmployees(params.search, params.status, params.department);
        return mockRes(paginateMock(filtered, Number(params.page) || 1, Number(params.limit) || 10));
      }
    ),

  getEmployee: (id: string) =>
    withFallback(
      () => client.get(`/employees/${id}`),
      () => mockRes(mockEmployees.find(e => e._id === id) ?? mockEmployees[0])
    ),

  createEmployee: (data: any) =>
    withFallback(
      () => client.post('/employees', data),
      () => mockRes({ ...data, _id: `emp-${Date.now()}`, createdAt: new Date().toISOString() })
    ),

  updateEmployee: (id: string, data: any) =>
    withFallback(
      () => client.put(`/employees/${id}`, data),
      () => mockRes({ ...(mockEmployees.find(e => e._id === id) ?? mockEmployees[0]), ...data })
    ),

  deleteEmployee: (id: string) =>
    withFallback(
      () => client.delete(`/employees/${id}`),
      () => mockRes({ message: 'Deleted (mock)' })
    ),

  getEmployeeStats: () =>
    withFallback(
      () => client.get('/employees/stats'),
      () => mockRes(mockDashboardStats)
    ),

  // ── Departments ────────────────────────────────────────────────────────────
  getDepartments: () =>
    withFallback(
      () => client.get('/departments'),
      () => mockRes(mockDepartments)
    ),

  getDepartment: (id: string) =>
    withFallback(
      () => client.get(`/departments/${id}`),
      () => mockRes(mockDepartments.find(d => d._id === id) ?? mockDepartments[0])
    ),

  createDepartment: (data: any) =>
    withFallback(
      () => client.post('/departments', data),
      () => mockRes({ ...data, _id: `dept-${Date.now()}`, isActive: true })
    ),

  updateDepartment: (id: string, data: any) =>
    withFallback(
      () => client.put(`/departments/${id}`, data),
      () => mockRes({ ...(mockDepartments.find(d => d._id === id) ?? mockDepartments[0]), ...data })
    ),

  deleteDepartment: (id: string) =>
    withFallback(
      () => client.delete(`/departments/${id}`),
      () => mockRes({ message: 'Deleted (mock)' })
    ),

  // ── Attendance ─────────────────────────────────────────────────────────────
  getAttendance: (params: any = {}) =>
    withFallback(
      () => client.get('/attendance', { params }),
      () => {
        let records = [...mockAttendance];
        if (params.employeeId) records = records.filter(r => r.employee._id === params.employeeId);
        return mockRes(paginateMock(records, Number(params.page) || 1, Number(params.limit) || 15));
      }
    ),

  checkIn: (employeeId: string) =>
    withFallback(
      () => client.post(`/attendance/checkin/${employeeId}`),
      () => mockRes({ employee: employeeId, checkIn: new Date().toISOString(), status: 'present', date: new Date().toISOString() })
    ),

  checkOut: (employeeId: string) =>
    withFallback(
      () => client.post(`/attendance/checkout/${employeeId}`),
      () => mockRes({ employee: employeeId, checkOut: new Date().toISOString(), workHours: 8.5 })
    ),

  createAttendance: (data: any) =>
    withFallback(
      () => client.post('/attendance', data),
      () => mockRes({ ...data, _id: `att-${Date.now()}`, createdAt: new Date().toISOString() })
    ),

  updateAttendance: (id: string, data: any) =>
    withFallback(
      () => client.put(`/attendance/${id}`, data),
      () => mockRes({ ...(mockAttendance.find(a => a._id === id) ?? mockAttendance[0]), ...data })
    ),

  // ── Leaves ─────────────────────────────────────────────────────────────────
  getLeaves: (params: any = {}) =>
    withFallback(
      () => client.get('/leaves', { params }),
      () => {
        let records = [...mockLeaves];
        if (params.status)     records = records.filter(l => l.status === params.status);
        if (params.type)       records = records.filter(l => l.type === params.type);
        if (params.employeeId) records = records.filter(l => l.employee._id === params.employeeId);
        return mockRes(paginateMock(records, Number(params.page) || 1, Number(params.limit) || 10));
      }
    ),

  createLeave: (data: any) =>
    withFallback(
      () => client.post('/leaves', data),
      () => {
        const days = Math.ceil((new Date(data.endDate).getTime() - new Date(data.startDate).getTime()) / 86400000) + 1;
        return mockRes({ ...data, _id: `lv-${Date.now()}`, days, status: 'pending', createdAt: new Date().toISOString() });
      }
    ),

  approveLeave: (id: string, approverId: string) =>
    withFallback(
      () => client.put(`/leaves/${id}/approve`, { approverId }),
      () => mockRes({ ...(mockLeaves.find(l => l._id === id) ?? mockLeaves[0]), status: 'approved', approvedAt: new Date().toISOString() })
    ),

  rejectLeave: (id: string, reason: string) =>
    withFallback(
      () => client.put(`/leaves/${id}/reject`, { rejectionReason: reason }),
      () => mockRes({ ...(mockLeaves.find(l => l._id === id) ?? mockLeaves[0]), status: 'rejected', rejectionReason: reason })
    ),

  cancelLeave: (id: string) =>
    withFallback(
      () => client.put(`/leaves/${id}/cancel`),
      () => mockRes({ ...(mockLeaves.find(l => l._id === id) ?? mockLeaves[0]), status: 'cancelled' })
    ),

  // ── Payroll ────────────────────────────────────────────────────────────────
  getPayroll: (params: any = {}) =>
    withFallback(
      () => client.get('/payroll', { params }),
      () => {
        let records = [...mockPayroll];
        if (params.month)      records = records.filter(p => p.month === Number(params.month));
        if (params.year)       records = records.filter(p => p.year  === Number(params.year));
        if (params.status)     records = records.filter(p => p.status === params.status);
        if (params.employeeId) records = records.filter(p => p.employee._id === params.employeeId);
        return mockRes(paginateMock(records, Number(params.page) || 1, Number(params.limit) || 10));
      }
    ),

  createPayroll: (data: any) =>
    withFallback(
      () => client.post('/payroll', data),
      () => {
        const net = (data.basicSalary||0)+(data.allowances||0)+(data.overtime||0)-(data.deductions||0)-(data.tax||0);
        return mockRes({ ...data, _id: `pay-${Date.now()}`, netSalary: net, status: 'pending', createdAt: new Date().toISOString() });
      }
    ),

  updatePayroll: (id: string, data: any) =>
    withFallback(
      () => client.put(`/payroll/${id}`, data),
      () => mockRes({ ...(mockPayroll.find(p => p._id === id) ?? mockPayroll[0]), ...data })
    ),

  markAsPaid: (id: string) =>
    withFallback(
      () => client.put(`/payroll/${id}/pay`),
      () => mockRes({ ...(mockPayroll.find(p => p._id === id) ?? mockPayroll[0]), status: 'paid', paidAt: new Date().toISOString() })
    ),

  getPayrollSummary: (year: number, month: number) =>
    withFallback(
      () => client.get('/payroll/summary', { params: { year, month } }),
      () => {
        const records = mockPayroll.filter(p => p.month === month && p.year === year);
        return mockRes({
          totalNet:   records.reduce((s, p) => s + p.netSalary, 0),
          totalBasic: records.reduce((s, p) => s + p.basicSalary, 0),
          count: records.length,
        });
      }
    ),

  // ── Auth ──────────────────────────────────────────────────────────────────
  login: (email: string, password: string) =>
    client.post('/auth/login', { email, password }),

  register: (data: any) =>
    client.post('/auth/register', data),

  getProfile: () =>
    client.get('/auth/profile'),
};

export { client as axiosClient };
