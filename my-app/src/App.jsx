// src/App.jsx
import React, { useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import Login from './pages/Login';

function App() {
  const [role, setRole] = useState(null); // Trạng thái lưu quyền (admin, teacher, student)

  const handleLogin = (selectedRole) => {
    setRole(selectedRole);
  };

  const handleLogout = () => {
    setRole(null);
  };

  return (
    <BrowserRouter>
      <Routes>
        {/* Nếu chưa có role, bắt buộc ở trang Login */}
        {!role ? (
          <Route path="*" element={<Login onLogin={handleLogin} />} />
        ) : (
          /* Nếu đã đăng nhập, bọc tất cả bằng Layout */
          <Route path="/" element={<Layout userRole={role} onLogout={handleLogout} />}>
            <Route index element={<Navigate to="/dashboard" replace />} />
            
            {/* Tạo trang Dashboard chung làm ví dụ */}
            <Route path="dashboard" element={
              <div className="bg-white p-6 rounded shadow">
                
                
              </div>
            } />

            {/* Bạn sẽ thêm các Route khác ở đây: /admin/users, /teacher/grades... */}
          </Route>
        )}
      </Routes>
    </BrowserRouter>
  );
}

export default App;