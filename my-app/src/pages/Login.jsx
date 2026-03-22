// src/pages/Login.jsx
import React, { useState } from 'react';
import axios from 'axios';

export default function Login({ onLogin }) {
  // Tạo state lưu trữ dữ liệu người dùng nhập từ bàn phím
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(''); // Lưu thông báo lỗi nếu sai pass
  const [isLoading, setIsLoading] = useState(false);

  // Hàm xử lý khi bấm nút Đăng nhập
  const handleSubmit = async (e) => {
    e.preventDefault(); // Ngăn trang web bị reload khi submit form
    setError('');
    setIsLoading(true);

    try {
      // GỌI API ĐẾN SPRING BOOT
      // Thay đổi đường dẫn này đúng với API của bạn (ví dụ: http://localhost:8080/api/login)
      const response = await axios.post('http://localhost:8080/api/auth/login', {
        username: username,
        password: password
      });

      // Giả sử Spring Boot trả về JSON có dạng: { token: "abc...", role: "admin" }
      const data = response.data;

      // Lưu Token vào LocalStorage để giữ đăng nhập khi F5 lại trang
      localStorage.setItem('token', data.token);
      localStorage.setItem('role', data.role);

      // Gọi hàm onLogin truyền từ App.jsx xuống để cập nhật giao diện
      onLogin(data.role);

    } catch (err) {
      // Bắt lỗi nếu Spring Boot trả về lỗi 401 (Sai mk) hoặc 404 (Không thấy user)
      if (err.response && err.response.status === 401) {
        setError('Sai tên đăng nhập hoặc mật khẩu!');
      } else {
        setError('Không thể kết nối đến Server. Vui lòng thử lại sau!');
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex h-screen items-center justify-center bg-gray-200">
      <div className="bg-white p-8 rounded-lg shadow-md w-96">
        <h2 className="text-2xl font-bold mb-6 text-center text-blue-600">ĐĂNG NHẬP HỆ THỐNG</h2>
        
        {/* Hiển thị lỗi nếu có */}
        {error && <div className="mb-4 text-red-500 text-sm text-center bg-red-50 p-2 rounded">{error}</div>}

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Tài khoản</label>
            <input 
              type="text" 
              className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Nhập username..."
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Mật khẩu</label>
            <input 
              type="password" 
              className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Nhập password..."
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button 
            type="submit" 
            disabled={isLoading}
            className={`mt-2 w-full text-white py-2 rounded transition-colors ${isLoading ? 'bg-blue-400 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-700'}`}
          >
            {isLoading ? 'Đang xử lý...' : 'Đăng nhập'}
          </button>
        </form>
      </div>
    </div>
  );
}