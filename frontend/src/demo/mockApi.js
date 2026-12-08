// โหมดเดโม (VITE_DEMO=1): จำลอง backend ทั้งหมดในเบราว์เซอร์ ไม่ต้องมีเซิร์ฟเวอร์หรือฐานข้อมูล
// ข้อมูลทั้งหมดเป็นข้อมูลตัวอย่าง เก็บไว้ในเบราว์เซอร์ของผู้ชมแต่ละคน (ถ้าเก็บไม่ได้จะหายเมื่อรีเฟรช)
import { API_URL } from '../utils/api';

const STORE_KEY = 'safety-demo-v1';

const SEVERITY_LEVELS = [
  { level: 1, name: 'เล็กน้อย', description: 'มีการบาดเจ็บเล็กน้อยในระดับปฐมพยาบาล' },
  { level: 2, name: 'ปานกลาง', description: 'มีการบาดเจ็บที่ต้องได้รับการรักษาทางการแพทย์' },
  { level: 3, name: 'สูง', description: 'มีการบาดเจ็บหรือเจ็บป่วยที่รุนแรง' },
  { level: 4, name: 'สูงมาก', description: 'ทุพพลภาพหรือเสียชีวิต' },
];

const DEPARTMENT_ROWS = [
  ['คณะวิทยาศาสตร์และเทคโนโลยี', 'คณะและวิทยาลัย'],
  ['คณะครุศาสตร์', 'คณะและวิทยาลัย'],
  ['คณะมนุษยศาสตร์และสังคมศาสตร์', 'คณะและวิทยาลัย'],
  ['คณะวิทยาการจัดการ', 'คณะและวิทยาลัย'],
  ['คณะวิศวกรรมศาสตร์และเทคโนโลยีอุตสาหกรรม', 'คณะและวิทยาลัย'],
  ['วิทยาลัยการดนตรี', 'คณะและวิทยาลัย'],
  ['คณะสหเวชศาสตร์', 'คณะและวิทยาลัย'],
  ['คณะพยาบาลศาสตร์', 'คณะและวิทยาลัย'],
  ['สำนักงานอธิการบดี กองบริหารงานบุคคล', 'สำนักงานอธิการบดี'],
  ['สำนักงานอธิการบดี กองกลาง', 'สำนักงานอธิการบดี'],
  ['สำนักงานอธิการบดี กองอาคารสถานที่และสิ่งแวดล้อม', 'สำนักงานอธิการบดี'],
  ['สำนักส่งเสริมวิชาการและงานทะเบียน', 'สำนักและหน่วยงาน'],
  ['สำนักวิทยบริการและเทคโนโลยีสารสนเทศ', 'สำนักและหน่วยงาน'],
  ['สำนักบริหารกิจการนักศึกษา', 'สำนักและหน่วยงาน'],
  ['สำนักคอมพิวเตอร์', 'สำนักและหน่วยงาน'],
  ['สถาบันวิจัยและพัฒนา', 'สำนักและหน่วยงาน'],
  ['อื่นๆ', 'สถาบัน ศูนย์ และสภา'],
];
const DEPARTMENTS = DEPARTMENT_ROWS.map(([name, group_name], i) => ({ id: i + 1, name, group_name }));

const pad = (n) => String(n).padStart(2, '0');
const daysAgo = (n) => {
  const d = new Date();
  d.setDate(d.getDate() - n);
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
};

// [วันที่ผ่านมา, ชื่อ, นักศึกษา?, ชั้นปี/ตำแหน่ง, หน่วยงาน id, สถานที่, ลักษณะ, ระดับ, รายละเอียด]
const SAMPLE_ROWS = [
  [2, 'นางสาวกานต์ธิดา ศรีสุข', true, 2, 1, 'อาคาร 4 ชั้น 2 ห้องปฏิบัติการเคมี', 'สารเคมีกระเด็นโดนมือ', 2, 'ล้างด้วยน้ำสะอาด 15 นาที แล้วส่งห้องพยาบาล'],
  [5, 'นายธนพล วงศ์ใหญ่', true, 1, 5, 'โรงฝึกงานวิศวกรรม', 'ของมีคมบาด', 2, 'ใบเลื่อยบาดนิ้วชี้ ต้องเย็บ 3 เข็ม'],
  [9, 'นางสาวพิมพ์ชนก แก้วมณี', true, 3, 7, 'บันไดหน้าอาคาร 9', 'ลื่นล้ม', 1, 'บันไดเปียกหลังฝนตก ข้อเท้าแพลงเล็กน้อย'],
  [13, 'นายสมชาย ใจดี', false, 'เจ้าหน้าที่อาคารสถานที่', 11, 'ลานจอดรถด้านหลัง', 'ถูกวัตถุตกใส่', 3, 'กิ่งไม้หักตกใส่ศีรษะ ส่งโรงพยาบาล'],
  [16, 'นางสาวอรอุมา ทองดี', true, 4, 2, 'โรงอาหารกลาง', 'น้ำร้อนลวก', 1, 'น้ำแกงหกใส่แขน ประคบเย็นที่ห้องพยาบาล'],
  [21, 'นายภาคิน สุขเจริญ', true, 2, 6, 'ห้องซ้อมดนตรี อาคาร 19', 'ถูกหนีบ', 1, 'นิ้วถูกฝากล่องเครื่องดนตรีหนีบ'],
  [24, 'นางสาวณัฐธิดา บุญมา', true, 1, 3, 'ทางเดินเชื่อมอาคาร 3', 'ลื่นล้ม', 1, 'พื้นขัดเงาลื่น หัวเข่าถลอก'],
  [30, 'นายวีรยุทธ ชัยมงคล', true, 3, 5, 'โรงฝึกงานไฟฟ้า', 'ไฟฟ้าดูด', 3, 'สัมผัสสายไฟชำรุดขณะฝึกปฏิบัติ หมดสติชั่วครู่'],
  [36, 'นางสาวศิริพร แสงทอง', false, 'อาจารย์', 8, 'ห้องปฏิบัติการพยาบาล', 'เข็มตำ', 2, 'เข็มฉีดยาตำนิ้วระหว่างสอนสาธิต'],
  [42, 'นายกิตติศักดิ์ พรหมมา', true, 2, 4, 'สนามฟุตบอล', 'ล้มขณะเล่นกีฬา', 2, 'ข้อเท้าพลิก ต้องเข้าเฝือก'],
  [47, 'นางสาวปวีณา รักไทย', true, 1, 1, 'ห้องปฏิบัติการชีววิทยา', 'ของมีคมบาด', 1, 'สไลด์แก้วแตกบาดนิ้ว'],
  [55, 'Mr. Li Wei', true, 2, 4, 'ประตูกระจกหน้าอาคาร 2', 'เดินชนกระจก', 3, 'ประตูกระจกแตก บาดที่ขา เสียเลือดมาก ต้องพักรักษาตัว'],
  [61, 'นายอนุชา คำแก้ว', true, 4, 5, 'ลานจอดรถจักรยานยนต์', 'อุบัติเหตุรถจักรยานยนต์', 3, 'รถล้มขณะเลี้ยวในมหาวิทยาลัย'],
  [68, 'นางสาวจิราภรณ์ มีสุข', true, 3, 7, 'อาคาร 9 ชั้น 5', 'ลื่นล้ม', 1, 'ทำความสะอาดพื้นไม่มีป้ายเตือน'],
  [74, 'นายประเสริฐ ดวงดี', false, 'เจ้าหน้าที่ซ่อมบำรุง', 11, 'ดาดฟ้าอาคาร 4', 'ตกจากที่สูง', 4, 'ตกจากบันไดลิงขณะซ่อมเครื่องปรับอากาศ'],
  [83, 'นางสาวสุนิสา ทองคำ', true, 2, 2, 'ห้องเรียน 205 อาคาร 3', 'ถูกวัตถุตกใส่', 1, 'ป้ายประกาศหลุดตกใส่ไหล่'],
  [91, 'นายณัฐวุฒิ ศรีวงศ์', true, 1, 1, 'ห้องปฏิบัติการฟิสิกส์', 'ถูกความร้อน', 2, 'สัมผัสหัวแร้งบัดกรีที่ยังร้อน'],
  [99, 'นางสาวเบญจมาศ ใจงาม', true, 4, 3, 'หอสมุด ชั้น 3', 'สะดุดล้ม', 1, 'สะดุดสายไฟที่พาดทางเดิน'],
  [108, 'นายชยพล อินทร์แก้ว', true, 3, 5, 'โรงฝึกงานเชื่อม', 'สะเก็ดไฟเข้าตา', 2, 'ไม่ได้สวมแว่นนิรภัย'],
  [118, 'นางสาวรัตนา พึ่งบุญ', false, 'เจ้าหน้าที่ธุรการ', 10, 'ห้องเก็บเอกสาร', 'ยกของหนัก', 1, 'ปวดหลังจากยกกล่องเอกสาร'],
  [129, 'นายพงศกร ศรีสวัสดิ์', true, 2, 6, 'เวทีหอประชุม', 'ตกจากเวที', 2, 'ตกจากเวทีขณะซ้อมการแสดง'],
  [141, 'นางสาวมนัสนันท์ รุ่งเรือง', true, 1, 8, 'ห้องปฏิบัติการพยาบาล', 'เข็มตำ', 1, 'เข็มตำขณะฝึกฉีดยาหุ่นจำลอง'],
  [152, 'นายเอกชัย บุญเรือง', true, 3, 1, 'ห้องปฏิบัติการเคมี', 'สารเคมีกระเด็นเข้าตา', 3, 'ไม่ได้สวมแว่นป้องกัน ส่งโรงพยาบาล'],
  [166, 'นางสาวอัญชลี วงศ์ทอง', true, 2, 4, 'บันไดอาคาร 2', 'ลื่นล้ม', 1, 'ข้อมือแพลง'],
];

const buildReport = ([ago, name, isStudent, yearOrPos, deptId, location, category, level, description], i) => {
  const dept = DEPARTMENTS.find((d) => d.id === deptId);
  const date = daysAgo(ago);
  return {
    id: SAMPLE_ROWS.length - i,
    reporter_name: name,
    reporter_type: isStudent ? 'student' : 'personnel',
    student_id: isStudent ? `65${String(1000000 + i * 7919).slice(-8)}` : null,
    student_year: isStudent ? yearOrPos : null,
    position: isStudent ? null : yearOrPos,
    department_id: deptId,
    major: null,
    incident_date: date,
    location,
    risk_category: category,
    description,
    severity_level: level,
    created_at: `${date}T09:${pad(10 + (i % 40))}:00`,
    images: [],
    department_name: dept.name,
    department_group: dept.group_name,
  };
};

const seed = () => ({
  nextReportId: SAMPLE_ROWS.length + 1,
  nextAdminId: 3,
  reports: SAMPLE_ROWS.map(buildReport),
  admins: [
    { id: 1, username: 'demo', password: 'demo', full_name: 'ผู้ดูแลระบบ (ตัวอย่าง)', is_online: false, created_at: '2026-09-19T11:17:06' },
    { id: 2, username: 'staff', password: 'staff', full_name: 'เจ้าหน้าที่ทดสอบ', is_online: false, created_at: '2026-09-19T11:55:51' },
  ],
});

// โหลดตอนเปิดโหมดเดโมเท่านั้น (เว็บปกติไม่แตะที่เก็บข้อมูลนี้)
let db = null;
const loadDb = () => {
  try {
    const saved = JSON.parse(localStorage.getItem(STORE_KEY));
    if (saved && Array.isArray(saved.reports)) return saved;
  } catch { /* เบราว์เซอร์ไม่ให้เก็บ ใช้ข้อมูลตัวอย่างใหม่ */ }
  return seed();
};

const save = () => {
  try {
    localStorage.setItem(STORE_KEY, JSON.stringify(db));
  } catch {
    // รูปขนาดใหญ่อาจเกินโควตา: เก็บแบบไม่มีรูปแทน (รูปยังแสดงได้จนกว่าจะรีเฟรช)
    try {
      localStorage.setItem(STORE_KEY, JSON.stringify({ ...db, reports: db.reports.map((r) => ({ ...r, images: [] })) }));
    } catch { /* ไม่ให้เก็บเลย */ }
  }
};

const json = (status, body) => new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json' } });

const roleOf = (r) => (r.reporter_type === 'student' ? `นักศึกษา${r.student_year ? `ชั้นปี ${r.student_year}` : ''}` : r.position || 'บุคลากร');
const withJoins = (r) => {
  const dept = DEPARTMENTS.find((d) => d.id === Number(r.department_id));
  const sev = SEVERITY_LEVELS.find((s) => s.level === Number(r.severity_level));
  return { ...r, reporter_role: roleOf(r), department_name: dept?.name, department_group: dept?.group_name, severity_name: sev?.name };
};

const readFile = (file) => new Promise((resolve) => {
  const reader = new FileReader();
  reader.onload = () => resolve(reader.result);
  reader.onerror = () => resolve(null);
  reader.readAsDataURL(file);
});

const readReportForm = async (body) => {
  const get = (k) => {
    const v = body.get(k);
    return v === null || String(v).trim() === '' ? null : String(v).trim();
  };
  const type = get('reporter_type') === 'personnel' ? 'personnel' : 'student';
  const data = {
    reporter_name: get('reporter_name'),
    reporter_type: type,
    student_id: type === 'student' ? get('student_id') : null,
    student_year: type === 'student' && get('student_year') ? Number(get('student_year')) : null,
    position: type === 'personnel' ? get('position') : null,
    department_id: Number(get('department_id')) || null,
    major: get('major'),
    incident_date: get('incident_date'),
    location: get('location'),
    risk_category: get('risk_category'),
    description: get('description'),
    severity_level: Number(get('severity_level')) || null,
  };
  if (!data.reporter_name) return { error: 'กรุณากรอกชื่อ-นามสกุลผู้แจ้ง' };
  if (!data.department_id) return { error: 'กรุณาเลือกหน่วยงานที่สังกัด' };
  if (!data.incident_date) return { error: 'กรุณาระบุวันที่เกิดเหตุ' };
  if (!data.location) return { error: 'กรุณากรอกสถานที่เกิดเหตุ' };
  if (!data.risk_category) return { error: 'กรุณากรอกลักษณะอุบัติเหตุ' };
  if (!data.severity_level) return { error: 'กรุณาเลือกระดับความรุนแรง' };
  const files = body.getAll('images').filter((f) => f && typeof f !== 'string').slice(0, 5);
  const images = (await Promise.all(files.map(readFile))).filter(Boolean);
  return { data, images };
};

const tokenAdmin = (headers) => {
  const auth = new Headers(headers || {}).get('Authorization') || '';
  const id = Number(auth.replace(/^Bearer demo-/, ''));
  return db.admins.find((a) => a.id === id) || null;
};

const publicAdmin = ({ password, ...rest }) => rest; // eslint-disable-line no-unused-vars

const handle = async (method, path, init) => {
  const parse = () => { try { return JSON.parse(init.body || '{}'); } catch { return {}; } };
  let m;

  if (method === 'GET' && path === '/api/departments') return json(200, DEPARTMENTS);
  if (method === 'GET' && path === '/api/severity-levels') return json(200, SEVERITY_LEVELS);

  if (method === 'POST' && path === '/api/login') {
    // เดโม: กรอกชื่อผู้ใช้และรหัสผ่านอะไรก็เข้าได้ ชื่อใหม่จะถูกสร้างเป็นแอดมินตัวอย่างให้
    const name = String(parse().username || '').trim();
    if (!name) return json(401, { success: false, message: 'กรุณากรอกชื่อผู้ใช้ (เดโมกรอกอะไรก็ได้)' });
    let admin = db.admins.find((a) => a.username === name);
    if (!admin) {
      admin = { id: db.nextAdminId++, username: name, password: '', full_name: name, is_online: false, created_at: new Date().toISOString() };
      db.admins.push(admin);
    }
    admin.is_online = true; save();
    return json(200, { success: true, admin: publicAdmin(admin), token: `demo-${admin.id}`, message: 'เข้าสู่ระบบสำเร็จ' });
  }
  if (method === 'POST' && path === '/api/logout') {
    const admin = tokenAdmin(init.headers);
    if (admin) { admin.is_online = false; save(); }
    return json(200, { success: true, message: 'ออกจากระบบสำเร็จ' });
  }

  if (method === 'POST' && path === '/api/reports') {
    const { data, images, error } = await readReportForm(init.body);
    if (error) return json(400, { error });
    const report = { id: db.nextReportId++, ...data, images, created_at: new Date().toISOString() };
    db.reports.unshift(report); save();
    return json(201, withJoins(report));
  }

  // ทุกอย่างด้านล่างต้องเข้าสู่ระบบ
  const me = tokenAdmin(init.headers);
  if (!me) return json(401, { error: 'กรุณาเข้าสู่ระบบ' });

  if (method === 'GET' && path === '/api/reports') {
    const rows = [...db.reports].sort((a, b) => new Date(b.created_at) - new Date(a.created_at) || b.id - a.id);
    return json(200, rows.map(withJoins));
  }
  if ((m = /^\/api\/reports\/(\d+)$/.exec(path))) {
    const id = Number(m[1]);
    const idx = db.reports.findIndex((r) => r.id === id);
    if (idx < 0) return json(404, { error: 'ไม่พบรายงานนี้' });
    if (method === 'GET') return json(200, withJoins(db.reports[idx]));
    if (method === 'DELETE') { db.reports.splice(idx, 1); save(); return json(200, { message: 'ลบข้อมูลและรูปภาพที่เกี่ยวข้องสำเร็จ' }); }
    if (method === 'PUT') {
      const { data, images, error } = await readReportForm(init.body);
      if (error) return json(400, { error });
      const old = db.reports[idx];
      db.reports[idx] = { ...old, ...data, images: images.length ? images : old.images };
      save();
      return json(200, { message: 'อัปเดตข้อมูลสำเร็จ', data: withJoins(db.reports[idx]) });
    }
  }

  if (method === 'GET' && path === '/api/admins') {
    const rows = [...db.admins].sort((a, b) => Number(b.is_online) - Number(a.is_online) || a.id - b.id);
    return json(200, rows.map(publicAdmin));
  }
  if (method === 'POST' && path === '/api/admins') {
    const { username, password, full_name } = parse();
    const name = String(username || '').trim();
    if (!name || !String(password || '').trim()) return json(400, { success: false, message: 'กรุณากรอกชื่อผู้ใช้และรหัสผ่าน' });
    if (db.admins.some((a) => a.username === name)) return json(400, { success: false, message: 'ชื่อผู้ใช้นี้มีอยู่ในระบบแล้ว โปรดใช้ชื่ออื่น' });
    const admin = { id: db.nextAdminId++, username: name, password: String(password), full_name: full_name || null, is_online: false, created_at: new Date().toISOString() };
    db.admins.push(admin); save();
    return json(200, { success: true, admin: publicAdmin(admin), message: 'สร้างบัญชีแอดมินใหม่สำเร็จ' });
  }
  if ((m = /^\/api\/admins\/(\d+)$/.exec(path))) {
    const admin = db.admins.find((a) => a.id === Number(m[1]));
    if (!admin) return json(404, { message: 'ไม่พบข้อมูลผู้ดูแลระบบ' });
    if (method === 'GET') return json(200, publicAdmin(admin));
    if (method === 'PUT') {
      if (admin.id !== me.id) return json(403, { message: 'แก้ไขได้เฉพาะโปรไฟล์ของตัวเอง' });
      const { full_name, password } = parse();
      admin.full_name = full_name || null;
      if (String(password || '').trim()) admin.password = String(password);
      save();
      return json(200, { success: true, admin: publicAdmin(admin), message: 'อัปเดตข้อมูลโปรไฟล์สำเร็จ' });
    }
  }

  return json(404, { error: 'ไม่พบ API นี้ในโหมดเดโม' });
};

export const installMockApi = () => {
  db = loadDb();
  const realFetch = window.fetch.bind(window);
  window.fetch = async (input, init = {}) => {
    const url = typeof input === 'string' ? input : input.url;
    if (!url.startsWith(`${API_URL}/api/`)) return realFetch(input, init);
    const path = url.slice(API_URL.length).split('?')[0];
    const method = (init.method || 'GET').toUpperCase();
    await new Promise((r) => setTimeout(r, 150)); // หน่วงเล็กน้อยให้เหมือนเรียกเซิร์ฟเวอร์จริง
    return handle(method, path, init);
  };
};
