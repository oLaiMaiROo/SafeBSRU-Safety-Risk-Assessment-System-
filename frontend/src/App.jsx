import React from 'react';
import { BrowserRouter, MemoryRouter, Routes, Route, useLocation } from 'react-router-dom';
import { DEMO } from './utils/api';

// เดโมเปิดในกรอบของหน้าอื่น จึงเก็บเส้นทางไว้ในหน่วยความจำแทน URL
const Router = DEMO ? MemoryRouter : BrowserRouter;

const DemoBanner = () => (
  <div role="note" style={{
    position: 'fixed', left: '50%', bottom: 'max(12px, env(safe-area-inset-bottom, 0px))', transform: 'translateX(-50%)',
    zIndex: 9999, maxWidth: 'calc(100vw - 24px)', padding: '8px 16px', borderRadius: '999px',
    background: 'rgba(30, 27, 75, 0.92)', color: '#fff', fontSize: '13px', lineHeight: 1.4, textAlign: 'center',
    boxShadow: '0 6px 20px rgba(0,0,0,0.25)', pointerEvents: 'none',
  }}>
    ต้นแบบงานวิจัย (Prototype) · ข้อมูลทั้งหมดเป็นข้อมูลตัวอย่าง · เข้าสู่ระบบแอดมิน: <b>กรอกอะไรก็ได้</b>
  </div>
);
import { AnimatePresence, motion } from 'framer-motion';

// 📚 นำเข้าหน้าเว็บทั้งหมด
import Landing from './pages/Landing';
import Dashboard from './pages/Dashboard';
import ReportForm from './pages/ReportForm';
import ReportDetail from './pages/ReportDetail';
import ReportList from './pages/ReportList'; 
import ReportEdit from './pages/ReportEdit';
import Profile from './pages/Profile';
import AddAdmin from './pages/AddAdmin';
import AdminList from './pages/AdminList'; // 🌟 นำเข้าหน้า AdminList

import { Toaster } from 'react-hot-toast'; 
import AFKOverlay from './pages/AFKOverlay'; 

const PageTransition = ({ children }) => {
  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} transition={{ duration: 0.4, ease: "easeOut" }}>
      {children}
    </motion.div>
  );
};

const AnimatedRoutes = () => {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<PageTransition><Landing /></PageTransition>} />
        <Route path="/dashboard" element={<PageTransition><Dashboard /></PageTransition>} />
        <Route path="/report" element={<PageTransition><ReportForm /></PageTransition>} />
        <Route path="/report-detail/:id" element={<PageTransition><ReportDetail /></PageTransition>} />
        <Route path="/report-list" element={<PageTransition><ReportList /></PageTransition>} />
        <Route path="/report-edit/:id" element={<PageTransition><ReportEdit /></PageTransition>} />
        
        {/* 🔐 โซนหน้าต่างของ Admin */}
        <Route path="/profile" element={<PageTransition><Profile /></PageTransition>} />
        <Route path="/add-admin" element={<PageTransition><AddAdmin /></PageTransition>} />
        <Route path="/admin-list" element={<PageTransition><AdminList /></PageTransition>} /> {/* 🌟 เส้นทางไปหน้า AdminList */}
      </Routes>
    </AnimatePresence>
  );
};

function App() {
  return (
    <Router>
      <AFKOverlay />
      <Toaster position="top-right" reverseOrder={false} />
      <AnimatedRoutes />
      {DEMO && <DemoBanner />}
    </Router>
  );
}

export default App;