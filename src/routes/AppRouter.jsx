import { Link, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import AdminLayout from '../layouts/AdminLayout.jsx';
import MainLayout from '../layouts/MainLayout.jsx';
import Login from '../pages/Login.jsx';
import ProtectedRoute from './ProtectedRoute.jsx';

function PhasePlaceholder({ admin = false }) {
  return (
    <section className="rounded-[2rem] border border-stone-200 bg-white p-8 shadow-sm sm:p-12">
      <p className="text-xs font-bold uppercase tracking-[0.22em] text-clay">Phase 1 · nền tảng tài khoản</p>
      <h1 className="mt-4 max-w-2xl font-display text-4xl leading-tight text-ink sm:text-5xl">
        {admin ? 'Khu vực quản trị đã được bảo vệ.' : 'Chào mừng bạn đến với Ecom living.'}
      </h1>
      <p className="mt-5 max-w-xl text-sm leading-7 text-stone-500">
        {admin
          ? 'Đăng nhập và phân quyền đã sẵn sàng. Các màn hình quản lý sản phẩm và đơn hàng sẽ được triển khai ở phase tiếp theo.'
          : 'Đăng nhập và bảo vệ route đã sẵn sàng. Danh mục, sản phẩm và giỏ hàng sẽ được nối API ở phase tiếp theo.'}
      </p>
      {admin && <Link className="mt-7 inline-flex rounded-xl bg-moss px-5 py-3 text-sm font-semibold text-white" to="/">Mở cửa hàng</Link>}
    </section>
  );
}

function Forbidden403() {
  const location = useLocation();
  return (
    <main className="grid min-h-screen place-items-center bg-paper p-6">
      <section className="max-w-md rounded-3xl border border-stone-200 bg-white p-8 text-center shadow-sm sm:p-10">
        <p className="font-display text-6xl text-clay">403</p>
        <h1 className="mt-4 text-xl font-semibold">Bạn chưa có quyền truy cập</h1>
        <p className="mt-2 text-sm leading-6 text-stone-500">Tài khoản hiện tại không được phép mở trang này.</p>
        <Link className="mt-7 inline-flex rounded-xl bg-moss px-5 py-3 text-sm font-semibold text-white" to={location.state?.from?.pathname || '/'}>Quay lại</Link>
      </section>
    </main>
  );
}

function NotFound() {
  return <section className="py-20 text-center"><p className="font-display text-5xl">404</p><p className="mt-3 text-sm text-stone-500">Không tìm thấy trang.</p><Link className="mt-5 inline-block text-sm font-semibold text-moss" to="/">Về trang chính</Link></section>;
}

export default function AppRouter() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/403" element={<Forbidden403 />} />
      <Route element={<ProtectedRoute />}>
        <Route element={<MainLayout />}>
          <Route index element={<PhasePlaceholder />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Route>
      <Route element={<ProtectedRoute allowedRoles={['ADMIN']} />}>
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<PhasePlaceholder admin />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
