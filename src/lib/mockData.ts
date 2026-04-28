/**
 * Mock Data — بيانات وهمية واقعية
 * تُستخدم كـ Fallback لو الـ API مش شغال
 */

// ─── Departments ────────────────────────────────────────────────────────────
export const mockDepartments = [
  { _id: 'dept-1', name: 'Engineering',        nameAr: 'الهندسة',             description: 'Software Engineering',       descriptionAr: 'قسم هندسة البرمجيات',      isActive: true },
  { _id: 'dept-2', name: 'Human Resources',    nameAr: 'الموارد البشرية',    description: 'HR & People Operations',     descriptionAr: 'قسم الموارد البشرية',       isActive: true },
  { _id: 'dept-3', name: 'Finance',            nameAr: 'المالية',             description: 'Finance & Accounting',       descriptionAr: 'القسم المالي والمحاسبة',     isActive: true },
  { _id: 'dept-4', name: 'Sales',              nameAr: 'المبيعات',            description: 'Sales & Business Dev',       descriptionAr: 'قسم المبيعات وتطوير الأعمال', isActive: true },
  { _id: 'dept-5', name: 'Operations',         nameAr: 'العمليات',            description: 'Operations & Logistics',     descriptionAr: 'قسم العمليات واللوجستيات',   isActive: true },
  { _id: 'dept-6', name: 'Marketing',          nameAr: 'التسويق',             description: 'Marketing & Communications', descriptionAr: 'قسم التسويق والاتصالات',     isActive: true },
  { _id: 'dept-7', name: 'Customer Support',   nameAr: 'خدمة العملاء',        description: 'Customer Success',           descriptionAr: 'قسم نجاح العملاء',           isActive: true },
  { _id: 'dept-8', name: 'Legal',              nameAr: 'الشؤون القانونية',   description: 'Legal & Compliance',         descriptionAr: 'الشؤون القانونية والامتثال', isActive: true },
];

// ─── Employees ───────────────────────────────────────────────────────────────
export const mockEmployees = [
  {
    _id: 'emp-001', firstName: 'أحمد',   lastName: 'الأحمدي',  email: 'ahmed.ahmadi@company.com',   employeeId: 'EMP001',
    phone: '+966 50 123 4567', department: { _id: 'dept-1', name: 'Engineering',  nameAr: 'الهندسة' },
    position: 'مطور برمجيات أول', hireDate: '2021-03-15', status: 'active',   gender: 'male',   salary: 14500, nationalId: '1234567890',
    address: 'الرياض، حي النزهة، شارع الأمير سلطان', notes: 'موظف متميز في تطوير الـ Backend',
    manager: { _id: 'emp-010', firstName: 'خالد', lastName: 'المنصور' },
  },
  {
    _id: 'emp-002', firstName: 'سارة',   lastName: 'المحمدي',  email: 'sara.mohammadi@company.com', employeeId: 'EMP002',
    phone: '+966 55 234 5678', department: { _id: 'dept-2', name: 'Human Resources', nameAr: 'الموارد البشرية' },
    position: 'مديرة موارد بشرية', hireDate: '2020-01-10', status: 'active',   gender: 'female', salary: 16000, nationalId: '2345678901',
    address: 'جدة، حي الروضة، شارع التحلية', notes: 'خبرة 8 سنوات في مجال الموارد البشرية',
    manager: null,
  },
  {
    _id: 'emp-003', firstName: 'محمد',   lastName: 'العلي',    email: 'mohd.ali@company.com',       employeeId: 'EMP003',
    phone: '+966 56 345 6789', department: { _id: 'dept-3', name: 'Finance',        nameAr: 'المالية' },
    position: 'محاسب قانوني', hireDate: '2019-07-20', status: 'active',   gender: 'male',   salary: 12000, nationalId: '3456789012',
    address: 'الدمام، حي الفيصلية، شارع الملك فهد', notes: 'حاصل على شهادة CPA',
    manager: { _id: 'emp-011', firstName: 'ريم', lastName: 'الحسين' },
  },
  {
    _id: 'emp-004', firstName: 'نور',    lastName: 'الخالد',   email: 'nour.khaled@company.com',    employeeId: 'EMP004',
    phone: '+966 59 456 7890', department: { _id: 'dept-4', name: 'Sales',          nameAr: 'المبيعات' },
    position: 'مديرة مبيعات إقليمية', hireDate: '2022-02-01', status: 'active',   gender: 'female', salary: 13500, nationalId: '4567890123',
    address: 'الرياض، حي العليا، شارع العروبة', notes: 'حققت 140% من المستهدف السنوي',
    manager: { _id: 'emp-010', firstName: 'خالد', lastName: 'المنصور' },
  },
  {
    _id: 'emp-005', firstName: 'علي',    lastName: 'السعيد',   email: 'ali.saeed@company.com',      employeeId: 'EMP005',
    phone: '+966 54 567 8901', department: { _id: 'dept-1', name: 'Engineering',    nameAr: 'الهندسة' },
    position: 'مهندس DevOps', hireDate: '2021-09-05', status: 'on_leave', gender: 'male',   salary: 15000, nationalId: '5678901234',
    address: 'جدة، حي الحمراء، شارع فلسطين', notes: 'في إجازة مرضية حتى نهاية الشهر',
    manager: { _id: 'emp-001', firstName: 'أحمد', lastName: 'الأحمدي' },
  },
  {
    _id: 'emp-006', firstName: 'فاطمة',  lastName: 'الرشيد',   email: 'fatima.rashid@company.com',  employeeId: 'EMP006',
    phone: '+966 53 678 9012', department: { _id: 'dept-6', name: 'Marketing',      nameAr: 'التسويق' },
    position: 'مختصة تسويق رقمي', hireDate: '2023-01-15', status: 'active',   gender: 'female', salary: 10500, nationalId: '6789012345',
    address: 'الرياض، حي الملقا، شارع أنس بن مالك', notes: 'خبرة في إدارة حملات السوشيال ميديا',
    manager: { _id: 'emp-010', firstName: 'خالد', lastName: 'المنصور' },
  },
  {
    _id: 'emp-007', firstName: 'يوسف',   lastName: 'الحسين',   email: 'youssef.hussein@company.com', employeeId: 'EMP007',
    phone: '+966 50 789 0123', department: { _id: 'dept-7', name: 'Customer Support', nameAr: 'خدمة العملاء' },
    position: 'مدير خدمة عملاء', hireDate: '2020-11-20', status: 'active',   gender: 'male',   salary: 11000, nationalId: '7890123456',
    address: 'الدمام، حي القزاز، شارع الأمير محمد', notes: 'حاصل على شهادة COPC',
    manager: { _id: 'emp-010', firstName: 'خالد', lastName: 'المنصور' },
  },
  {
    _id: 'emp-008', firstName: 'ريم',    lastName: 'المنصور',  email: 'reem.mansour@company.com',   employeeId: 'EMP008',
    phone: '+966 55 890 1234', department: { _id: 'dept-8', name: 'Legal',          nameAr: 'الشؤون القانونية' },
    position: 'مستشارة قانونية', hireDate: '2018-05-10', status: 'active',   gender: 'female', salary: 18000, nationalId: '8901234567',
    address: 'الرياض، حي الورود، شارع التخصصي', notes: 'خبرة في قانون الشركات والعقود التجارية',
    manager: null,
  },
  {
    _id: 'emp-009', firstName: 'عمر',    lastName: 'الغامدي',  email: 'omar.ghamdi@company.com',    employeeId: 'EMP009',
    phone: '+966 56 901 2345', department: { _id: 'dept-5', name: 'Operations',     nameAr: 'العمليات' },
    position: 'مشرف عمليات', hireDate: '2022-08-01', status: 'inactive', gender: 'male',   salary: 9500,  nationalId: '9012345678',
    address: 'جدة، حي السلامة، شارع الستين', notes: '',
    manager: { _id: 'emp-011', firstName: 'ريم', lastName: 'الحسين' },
  },
  {
    _id: 'emp-010', firstName: 'خالد',   lastName: 'المنصور',  email: 'khaled.mansour@company.com', employeeId: 'EMP010',
    phone: '+966 59 012 3456', department: { _id: 'dept-1', name: 'Engineering',    nameAr: 'الهندسة' },
    position: 'مدير التقنية CTO', hireDate: '2017-01-01', status: 'active',   gender: 'male',   salary: 28000, nationalId: '0123456789',
    address: 'الرياض، حي الغدير، شارع الإمام سعود', notes: 'المؤسس المشارك ومدير التقنية',
    manager: null,
  },
  {
    _id: 'emp-011', firstName: 'هند',    lastName: 'الحربي',   email: 'hind.harbi@company.com',     employeeId: 'EMP011',
    phone: '+966 50 111 2222', department: { _id: 'dept-3', name: 'Finance',        nameAr: 'المالية' },
    position: 'مديرة مالية CFO', hireDate: '2017-01-01', status: 'active',   gender: 'female', salary: 26000, nationalId: '1122334455',
    address: 'الرياض، حي المروج، شارع الثلاثين', notes: 'مديرة مالية منذ التأسيس',
    manager: null,
  },
  {
    _id: 'emp-012', firstName: 'بدر',    lastName: 'الزهراني', email: 'badr.zahrani@company.com',   employeeId: 'EMP012',
    phone: '+966 55 222 3333', department: { _id: 'dept-1', name: 'Engineering',    nameAr: 'الهندسة' },
    position: 'مطور Frontend', hireDate: '2023-04-10', status: 'active',   gender: 'male',   salary: 11500, nationalId: '2233445566',
    address: 'جدة، حي الأندلس، شارع الأمير ماجد', notes: 'متخصص في React و Next.js',
    manager: { _id: 'emp-001', firstName: 'أحمد', lastName: 'الأحمدي' },
  },
  {
    _id: 'emp-013', firstName: 'لمياء',  lastName: 'العتيبي',  email: 'lamia.otaibi@company.com',   employeeId: 'EMP013',
    phone: '+966 56 333 4444', department: { _id: 'dept-2', name: 'Human Resources', nameAr: 'الموارد البشرية' },
    position: 'أخصائية توظيف', hireDate: '2022-11-01', status: 'active',   gender: 'female', salary: 9000,  nationalId: '3344556677',
    address: 'الرياض، حي الربيع، شارع المصانع', notes: 'متخصصة في التوظيف وتطوير المواهب',
    manager: { _id: 'emp-002', firstName: 'سارة', lastName: 'المحمدي' },
  },
  {
    _id: 'emp-014', firstName: 'سلطان',  lastName: 'القحطاني', email: 'sultan.qahtani@company.com', employeeId: 'EMP014',
    phone: '+966 53 444 5555', department: { _id: 'dept-4', name: 'Sales',          nameAr: 'المبيعات' },
    position: 'مندوب مبيعات', hireDate: '2023-06-15', status: 'active',   gender: 'male',   salary: 8500,  nationalId: '4455667788',
    address: 'الدمام، حي الشاطئ، شارع الملك عبدالعزيز', notes: '',
    manager: { _id: 'emp-004', firstName: 'نور', lastName: 'الخالد' },
  },
  {
    _id: 'emp-015', firstName: 'مريم',   lastName: 'الدوسري',  email: 'mariam.dosari@company.com',  employeeId: 'EMP015',
    phone: '+966 54 555 6666', department: { _id: 'dept-6', name: 'Marketing',      nameAr: 'التسويق' },
    position: 'مصممة جرافيك', hireDate: '2022-05-20', status: 'terminated', gender: 'female', salary: 9000, nationalId: '5566778899',
    address: 'جدة، حي النزهة، شارع الأمير نايف', notes: 'انتهت خدمتها في مايو 2024',
    manager: { _id: 'emp-006', firstName: 'فاطمة', lastName: 'الرشيد' },
  },
];

// ─── Attendance ──────────────────────────────────────────────────────────────
const today = new Date();
const d = (daysAgo: number) => {
  const date = new Date(today);
  date.setDate(today.getDate() - daysAgo);
  return date.toISOString();
};
const t = (h: number, m = 0) => {
  const date = new Date(today);
  date.setHours(h, m, 0, 0);
  return date.toISOString();
};

export const mockAttendance = [
  { _id: 'att-001', employee: { _id: 'emp-001', firstName: 'أحمد',  lastName: 'الأحمدي',  employeeId: 'EMP001' }, date: d(0), checkIn: t(8,5),  checkOut: t(17,10), status: 'present', workHours: 9.1 },
  { _id: 'att-002', employee: { _id: 'emp-002', firstName: 'سارة',  lastName: 'المحمدي', employeeId: 'EMP002' }, date: d(0), checkIn: t(8,30), checkOut: t(17,0),  status: 'present', workHours: 8.5 },
  { _id: 'att-003', employee: { _id: 'emp-003', firstName: 'محمد',  lastName: 'العلي',   employeeId: 'EMP003' }, date: d(0), checkIn: t(9,20), checkOut: t(18,0),  status: 'late',    workHours: 8.7 },
  { _id: 'att-004', employee: { _id: 'emp-004', firstName: 'نور',   lastName: 'الخالد',  employeeId: 'EMP004' }, date: d(0), checkIn: t(8,0),  checkOut: t(17,0),  status: 'present', workHours: 9.0 },
  { _id: 'att-005', employee: { _id: 'emp-006', firstName: 'فاطمة', lastName: 'الرشيد',  employeeId: 'EMP006' }, date: d(0), checkIn: null,    checkOut: null,     status: 'absent',  workHours: 0   },
  { _id: 'att-006', employee: { _id: 'emp-007', firstName: 'يوسف',  lastName: 'الحسين',  employeeId: 'EMP007' }, date: d(0), checkIn: t(8,10), checkOut: t(17,5),  status: 'present', workHours: 8.9 },
  { _id: 'att-007', employee: { _id: 'emp-008', firstName: 'ريم',   lastName: 'المنصور', employeeId: 'EMP008' }, date: d(0), checkIn: t(8,0),  checkOut: null,     status: 'remote',  workHours: null },
  { _id: 'att-008', employee: { _id: 'emp-010', firstName: 'خالد',  lastName: 'المنصور', employeeId: 'EMP010' }, date: d(0), checkIn: t(9,0),  checkOut: t(18,0),  status: 'present', workHours: 9.0 },
  { _id: 'att-009', employee: { _id: 'emp-012', firstName: 'بدر',   lastName: 'الزهراني', employeeId: 'EMP012' }, date: d(0), checkIn: t(8,45), checkOut: t(17,30), status: 'late',    workHours: 8.75 },
  { _id: 'att-010', employee: { _id: 'emp-013', firstName: 'لمياء', lastName: 'العتيبي',  employeeId: 'EMP013' }, date: d(0), checkIn: t(8,0),  checkOut: t(12,0),  status: 'half_day', workHours: 4.0 },
  // Yesterday
  { _id: 'att-011', employee: { _id: 'emp-001', firstName: 'أحمد',  lastName: 'الأحمدي',  employeeId: 'EMP001' }, date: d(1), checkIn: t(8,0),  checkOut: t(17,0),  status: 'present', workHours: 9.0 },
  { _id: 'att-012', employee: { _id: 'emp-002', firstName: 'سارة',  lastName: 'المحمدي', employeeId: 'EMP002' }, date: d(1), checkIn: t(8,15), checkOut: t(17,15), status: 'present', workHours: 9.0 },
  { _id: 'att-013', employee: { _id: 'emp-003', firstName: 'محمد',  lastName: 'العلي',   employeeId: 'EMP003' }, date: d(1), checkIn: t(8,0),  checkOut: t(17,0),  status: 'present', workHours: 9.0 },
  { _id: 'att-014', employee: { _id: 'emp-004', firstName: 'نور',   lastName: 'الخالد',  employeeId: 'EMP004' }, date: d(1), checkIn: null,    checkOut: null,     status: 'absent',  workHours: 0   },
  { _id: 'att-015', employee: { _id: 'emp-006', firstName: 'فاطمة', lastName: 'الرشيد',  employeeId: 'EMP006' }, date: d(1), checkIn: t(9,30), checkOut: t(17,0),  status: 'late',    workHours: 7.5 },
  // 2 days ago
  { _id: 'att-016', employee: { _id: 'emp-001', firstName: 'أحمد',  lastName: 'الأحمدي',  employeeId: 'EMP001' }, date: d(2), checkIn: t(8,0),  checkOut: t(17,0),  status: 'present', workHours: 9.0 },
  { _id: 'att-017', employee: { _id: 'emp-007', firstName: 'يوسف',  lastName: 'الحسين',  employeeId: 'EMP007' }, date: d(2), checkIn: t(8,0),  checkOut: t(13,0),  status: 'half_day', workHours: 5.0 },
  { _id: 'att-018', employee: { _id: 'emp-010', firstName: 'خالد',  lastName: 'المنصور', employeeId: 'EMP010' }, date: d(2), checkIn: t(8,0),  checkOut: null,     status: 'remote',  workHours: null },
  { _id: 'att-019', employee: { _id: 'emp-011', firstName: 'هند',   lastName: 'الحربي',  employeeId: 'EMP011' }, date: d(2), checkIn: t(8,30), checkOut: t(17,30), status: 'present', workHours: 9.0 },
  { _id: 'att-020', employee: { _id: 'emp-012', firstName: 'بدر',   lastName: 'الزهراني', employeeId: 'EMP012' }, date: d(2), checkIn: t(8,0),  checkOut: t(17,0),  status: 'present', workHours: 9.0 },
];

// ─── Leaves ──────────────────────────────────────────────────────────────────
export const mockLeaves = [
  {
    _id: 'lv-001',
    employee: { _id: 'emp-005', firstName: 'علي', lastName: 'السعيد', employeeId: 'EMP005' },
    type: 'sick', startDate: d(-3), endDate: d(4), days: 7,
    status: 'approved', reason: 'إجراء عملية جراحية والتعافي منها',
    approvedBy: { _id: 'emp-002', firstName: 'سارة', lastName: 'المحمدي' },
    approvedAt: d(-4), rejectionReason: null,
    createdAt: d(-5),
  },
  {
    _id: 'lv-002',
    employee: { _id: 'emp-003', firstName: 'محمد', lastName: 'العلي', employeeId: 'EMP003' },
    type: 'annual', startDate: d(10), endDate: d(24), days: 14,
    status: 'pending', reason: 'إجازة سنوية لقضاء وقت مع العائلة خلال الصيف',
    approvedBy: null, approvedAt: null, rejectionReason: null,
    createdAt: d(-1),
  },
  {
    _id: 'lv-003',
    employee: { _id: 'emp-006', firstName: 'فاطمة', lastName: 'الرشيد', employeeId: 'EMP006' },
    type: 'emergency', startDate: d(0), endDate: d(2), days: 2,
    status: 'pending', reason: 'وفاة أحد أفراد العائلة',
    approvedBy: null, approvedAt: null, rejectionReason: null,
    createdAt: d(0),
  },
  {
    _id: 'lv-004',
    employee: { _id: 'emp-012', firstName: 'بدر', lastName: 'الزهراني', employeeId: 'EMP012' },
    type: 'annual', startDate: d(-30), endDate: d(-23), days: 7,
    status: 'approved', reason: 'إجازة سنوية للسفر',
    approvedBy: { _id: 'emp-002', firstName: 'سارة', lastName: 'المحمدي' },
    approvedAt: d(-31), rejectionReason: null,
    createdAt: d(-32),
  },
  {
    _id: 'lv-005',
    employee: { _id: 'emp-009', firstName: 'عمر', lastName: 'الغامدي', employeeId: 'EMP009' },
    type: 'unpaid', startDate: d(-10), endDate: d(-5), days: 5,
    status: 'rejected', reason: 'طلب إجازة بدون راتب لأغراض شخصية',
    approvedBy: null, approvedAt: null,
    rejectionReason: 'لا يمكن الموافقة على إجازات بدون راتب خلال فترة الذروة',
    createdAt: d(-15),
  },
  {
    _id: 'lv-006',
    employee: { _id: 'emp-013', firstName: 'لمياء', lastName: 'العتيبي', employeeId: 'EMP013' },
    type: 'maternity', startDate: d(5), endDate: d(95), days: 90,
    status: 'approved', reason: 'إجازة أمومة',
    approvedBy: { _id: 'emp-002', firstName: 'سارة', lastName: 'المحمدي' },
    approvedAt: d(-2), rejectionReason: null,
    createdAt: d(-3),
  },
  {
    _id: 'lv-007',
    employee: { _id: 'emp-001', firstName: 'أحمد', lastName: 'الأحمدي', employeeId: 'EMP001' },
    type: 'annual', startDate: d(30), endDate: d(39), days: 9,
    status: 'pending', reason: 'إجازة سنوية مستحقة',
    approvedBy: null, approvedAt: null, rejectionReason: null,
    createdAt: d(-1),
  },
  {
    _id: 'lv-008',
    employee: { _id: 'emp-014', firstName: 'سلطان', lastName: 'القحطاني', employeeId: 'EMP014' },
    type: 'sick', startDate: d(-5), endDate: d(-3), days: 2,
    status: 'approved', reason: 'مرض حاد',
    approvedBy: { _id: 'emp-002', firstName: 'سارة', lastName: 'المحمدي' },
    approvedAt: d(-5), rejectionReason: null,
    createdAt: d(-6),
  },
];

// ─── Payroll ─────────────────────────────────────────────────────────────────
const currentMonth = today.getMonth() + 1;
const currentYear  = today.getFullYear();
const lastMonth    = currentMonth === 1 ? 12 : currentMonth - 1;
const lastYear     = currentMonth === 1 ? currentYear - 1 : currentYear;

const makePayroll = (
  id: string, empId: string, firstName: string, lastName: string, employeeIdCode: string,
  month: number, year: number,
  basic: number, allowances: number, overtime: number, deductions: number, tax: number,
  status: string
) => ({
  _id: id,
  employee: { _id: empId, firstName, lastName, employeeId: employeeIdCode },
  month, year,
  basicSalary: basic,
  allowances,
  overtime,
  deductions,
  tax,
  netSalary: basic + allowances + overtime - deductions - tax,
  status,
  paidAt: status === 'paid' ? d(-5) : null,
  notes: '',
  createdAt: d(-10),
});

export const mockPayroll = [
  // Current month
  makePayroll('pay-001','emp-001','أحمد',  'الأحمدي',  'EMP001', currentMonth, currentYear, 14500,2500,800, 500,1800,'processed'),
  makePayroll('pay-002','emp-002','سارة',  'المحمدي', 'EMP002', currentMonth, currentYear, 16000,3000,0,   600,2100,'pending'),
  makePayroll('pay-003','emp-003','محمد',  'العلي',   'EMP003', currentMonth, currentYear, 12000,2000,500, 400,1500,'processed'),
  makePayroll('pay-004','emp-004','نور',   'الخالد',  'EMP004', currentMonth, currentYear, 13500,2500,1200,500,1800,'pending'),
  makePayroll('pay-005','emp-006','فاطمة', 'الرشيد',  'EMP006', currentMonth, currentYear, 10500,1500,0,   350,1200,'pending'),
  makePayroll('pay-006','emp-007','يوسف',  'الحسين',  'EMP007', currentMonth, currentYear, 11000,2000,600, 400,1400,'pending'),
  makePayroll('pay-007','emp-008','ريم',   'المنصور', 'EMP008', currentMonth, currentYear, 18000,3500,0,   700,2400,'processed'),
  makePayroll('pay-008','emp-010','خالد',  'المنصور', 'EMP010', currentMonth, currentYear, 28000,5000,0,  1000,4000,'paid'),
  makePayroll('pay-009','emp-011','هند',   'الحربي',  'EMP011', currentMonth, currentYear, 26000,4500,0,   900,3500,'paid'),
  makePayroll('pay-010','emp-012','بدر',   'الزهراني','EMP012', currentMonth, currentYear, 11500,2000,400, 400,1500,'pending'),
  // Last month (all paid)
  makePayroll('pay-011','emp-001','أحمد',  'الأحمدي',  'EMP001', lastMonth, lastYear, 14500,2500,1200,500,1800,'paid'),
  makePayroll('pay-012','emp-002','سارة',  'المحمدي', 'EMP002', lastMonth, lastYear, 16000,3000,0,   600,2100,'paid'),
  makePayroll('pay-013','emp-003','محمد',  'العلي',   'EMP003', lastMonth, lastYear, 12000,2000,0,   400,1500,'paid'),
  makePayroll('pay-014','emp-004','نور',   'الخالد',  'EMP004', lastMonth, lastYear, 13500,2500,900, 500,1800,'paid'),
  makePayroll('pay-015','emp-010','خالد',  'المنصور', 'EMP010', lastMonth, lastYear, 28000,5000,0,  1000,4000,'paid'),
];

// ─── Dashboard Stats ──────────────────────────────────────────────────────────
export const mockDashboardStats = {
  totalEmployees: 128,
  active: 112,
  onLeave: 8,
  inactive: 5,
  terminated: 3,
  todayPresent: 102,
  todayAbsent: 10,
  pendingLeaves: 3,
  monthlyPayroll: mockPayroll
    .filter(p => p.month === currentMonth && p.year === currentYear)
    .reduce((sum, p) => sum + p.netSalary, 0),
  byDepartment: [
    { _id: 'dept-1', name: 'Engineering',      nameAr: 'الهندسة',             count: 35 },
    { _id: 'dept-4', name: 'Sales',            nameAr: 'المبيعات',            count: 28 },
    { _id: 'dept-5', name: 'Operations',       nameAr: 'العمليات',            count: 22 },
    { _id: 'dept-3', name: 'Finance',          nameAr: 'المالية',             count: 18 },
    { _id: 'dept-6', name: 'Marketing',        nameAr: 'التسويق',             count: 12 },
    { _id: 'dept-2', name: 'Human Resources',  nameAr: 'الموارد البشرية',    count: 8  },
    { _id: 'dept-7', name: 'Customer Support', nameAr: 'خدمة العملاء',        count: 5  },
  ],
  weeklyAttendance: [
    { day: 'الأحد',    dayEn: 'Sun', present: 98, absent: 14 },
    { day: 'الاثنين',  dayEn: 'Mon', present: 105, absent: 7  },
    { day: 'الثلاثاء', dayEn: 'Tue', present: 102, absent: 10 },
    { day: 'الأربعاء', dayEn: 'Wed', present: 99,  absent: 13 },
    { day: 'الخميس',   dayEn: 'Thu', present: 108, absent: 4  },
  ],
  recentActivities: [
    { id: 1, type: 'leave',      icon: '📅', textAr: 'طلب إجازة جديد من فاطمة الرشيد',    textEn: 'New leave request from Fatima Al-Rashid',     time: '5 دقائق' },
    { id: 2, type: 'employee',   icon: '👤', textAr: 'تم تحديث بيانات بدر الزهراني',       textEn: 'Badr Al-Zahrani profile updated',              time: '22 دقيقة' },
    { id: 3, type: 'payroll',    icon: '💰', textAr: 'تمت معالجة رواتب شهر أبريل',         textEn: 'April payroll processed successfully',         time: 'ساعة' },
    { id: 4, type: 'attendance', icon: '⏰', textAr: 'محمد العلي وصل متأخراً اليوم',       textEn: 'Mohammed Al-Ali arrived late today',           time: 'ساعتان' },
    { id: 5, type: 'leave',      icon: '✅', textAr: 'تمت الموافقة على إجازة لمياء العتيبي', textEn: "Lamia Al-Otaibi's leave approved",            time: '3 ساعات' },
    { id: 6, type: 'employee',   icon: '🎉', textAr: 'ذكرى تعيين أحمد الأحمدي - 4 سنوات', textEn: 'Ahmed Al-Ahmadi work anniversary - 4 years',  time: 'اليوم' },
  ],
};

// ─── Positions list (static reference data) ──────────────────────────────────
export const positions = [
  { value: 'مدير عام',              label: 'مدير عام',              labelEn: 'General Manager' },
  { value: 'مدير التقنية',          label: 'مدير التقنية CTO',      labelEn: 'CTO' },
  { value: 'مدير مالي',             label: 'مدير مالي CFO',         labelEn: 'CFO' },
  { value: 'مطور برمجيات أول',      label: 'مطور برمجيات أول',     labelEn: 'Senior Software Developer' },
  { value: 'مطور برمجيات',          label: 'مطور برمجيات',          labelEn: 'Software Developer' },
  { value: 'مطور Frontend',         label: 'مطور Frontend',          labelEn: 'Frontend Developer' },
  { value: 'مطور Backend',          label: 'مطور Backend',           labelEn: 'Backend Developer' },
  { value: 'مهندس DevOps',          label: 'مهندس DevOps',           labelEn: 'DevOps Engineer' },
  { value: 'محلل بيانات',            label: 'محلل بيانات',            labelEn: 'Data Analyst' },
  { value: 'مديرة موارد بشرية',     label: 'مديرة موارد بشرية',    labelEn: 'HR Manager' },
  { value: 'أخصائية توظيف',         label: 'أخصائية توظيف',         labelEn: 'Recruitment Specialist' },
  { value: 'محاسب قانوني',          label: 'محاسب قانوني',          labelEn: 'CPA / Senior Accountant' },
  { value: 'محاسب',                  label: 'محاسب',                  labelEn: 'Accountant' },
  { value: 'مدير مبيعات إقليمية',   label: 'مدير مبيعات إقليمية',  labelEn: 'Regional Sales Manager' },
  { value: 'مندوب مبيعات',          label: 'مندوب مبيعات',          labelEn: 'Sales Representative' },
  { value: 'مختصة تسويق رقمي',     label: 'مختصة تسويق رقمي',    labelEn: 'Digital Marketing Specialist' },
  { value: 'مصمم جرافيك',           label: 'مصمم جرافيك',           labelEn: 'Graphic Designer' },
  { value: 'مدير خدمة عملاء',       label: 'مدير خدمة عملاء',      labelEn: 'Customer Support Manager' },
  { value: 'مستشار قانوني',         label: 'مستشار قانوني',         labelEn: 'Legal Counsel' },
  { value: 'مشرف عمليات',           label: 'مشرف عمليات',           labelEn: 'Operations Supervisor' },
];

// ─── Helper: paginate mock data ───────────────────────────────────────────────
export function paginateMock<T>(data: T[], page = 1, limit = 10): { data: T[]; total: number } {
  const start = (page - 1) * limit;
  return { data: data.slice(start, start + limit), total: data.length };
}

// ─── Helper: filter employees ─────────────────────────────────────────────────
export function filterEmployees(search = '', status = '', department = '') {
  return mockEmployees.filter(emp => {
    const q = search.toLowerCase();
    const matchSearch = !search ||
      emp.firstName.includes(search) || emp.lastName.includes(search) ||
      emp.email.toLowerCase().includes(q) || emp.employeeId.toLowerCase().includes(q) ||
      emp.position.includes(search);
    const matchStatus = !status || emp.status === status;
    const matchDept = !department || emp.department?._id === department;
    return matchSearch && matchStatus && matchDept;
  });
}
