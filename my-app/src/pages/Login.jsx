// src/pages/Login.jsx
import React from 'react';

export default function Login({ onLogin }) {
  const handleLogin = (role) => {
    onLogin(role); // Gọi hàm từ App.js để lưu state
  };

  return (
    <div className="flex h-screen items-center justify-center bg-gray-200">
      <div className="bg-white p-8 rounded-lg shadow-md w-96 text-center">
        <h2 className="text-2xl font-bold mb-6 text-blue-600">Đăng Nhập Hệ Thống</h2>
        <p className="mb-4 text-gray-600">Vui lòng chọn quyền để test:</p>
        
        <div className="flex flex-col gap-3">
          <button onClick={() => handleLogin('admin')} className="bg-purple-600 text-white py-2 rounded hover:bg-purple-700">Đăng nhập Admin</button>
          <button onClick={() => handleLogin('teacher')} className="bg-blue-600 text-white py-2 rounded hover:bg-blue-700">Đăng nhập Giáo viên</button>
          <button onClick={() => handleLogin('student')} className="bg-green-600 text-white py-2 rounded hover:bg-green-700">Đăng nhập Học sinh</button>
        </div>
      </div>
    </div>
  );
}