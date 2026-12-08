// เตรียมสภาพแวดล้อมของโหมดเดโม ก่อนแอปเริ่มทำงาน
import { installMockApi } from './mockApi';

// หน้าเว็บที่ฝังในกรอบบางแบบเรียก sessionStorage ไม่ได้ ใช้ที่เก็บในหน่วยความจำแทน
const ensureSessionStorage = () => {
  try {
    const key = '__demo_check__';
    window.sessionStorage.setItem(key, '1');
    window.sessionStorage.removeItem(key);
  } catch {
    const mem = new Map();
    const store = {
      getItem: (k) => (mem.has(k) ? mem.get(k) : null),
      setItem: (k, v) => mem.set(k, String(v)),
      removeItem: (k) => mem.delete(k),
      clear: () => mem.clear(),
    };
    try { Object.defineProperty(window, 'sessionStorage', { value: store, configurable: true }); } catch { /* ใช้ไม่ได้จริง ๆ */ }
  }
};

if (import.meta.env.VITE_DEMO === '1') {
  ensureSessionStorage();
  installMockApi();
}
