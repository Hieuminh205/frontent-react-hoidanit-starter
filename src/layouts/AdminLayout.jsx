import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useAuthStore } from '../store/useAuthStore.js';

const adminLinks = [
  { to: '/admin', label: 'Tổng quan', end: true },
  { to: '/admin/products', label: 'Sản phẩm' },
  { to: '/admin/orders', label: 'Đơn hàng' },
];

export default function AdminLayout() {
  const user = useAuthStore((state) => state.user);
  const logout = useAuthStore((state) => state.logout);
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate('/login', { replace: true });
  }

  return (
    <div className="min-h-screen bg-[#f5f5f2] lg:grid lg:grid-cols-[250px_1fr]">
      <aside className="flex flex-col border-b border-stone-200 bg-white px-5 py-5 lg:min-h-screen lg:border-b-0 lg:border-r lg:px-6 lg:py-8">
        <Link to="/admin" className="flex items-center gap-3">
          <span className="grid size-10 place-items-center rounded-xl bg-moss font-display text-xl text-white">e</span>
          <span><span className="block text-xs font-bold uppercase tracking-[0.18em]">Ecom living</span><span className="mt-1 block text-[10px] uppercase tracking-[0.2em] text-stone-400">Quản trị cửa hàng</span></span>
        </Link>
        <nav className="mt-8 flex gap-2 overflow-x-auto lg:flex-col" aria-label="Điều hướng quản trị">
          {adminLinks.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) => `shrink-0 rounded-xl px-3.5 py-3 text-sm transition ${isActive ? 'bg-[#edf0e9] font-semibold text-moss' : 'text-stone-500 hover:bg-stone-50 hover:text-ink'}`}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
        <div className="mt-6 hidden rounded-2xl bg-paper p-4 lg:block">
          <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-stone-400">Đang đăng nhập</p>
          <p className="mt-2 truncate text-sm font-semibold text-ink">{user?.fullName || user?.email}</p>
          <p className="mt-1 text-xs text-stone-500">Quản trị viên</p>
        </div>
        <div className="mt-auto hidden pt-10 lg:block">
          <Link className="mb-3 block text-xs font-medium text-stone-500 hover:text-moss" to="/">← Về cửa hàng</Link>
          <button className="w-full rounded-xl border border-stone-200 px-3.5 py-2.5 text-left text-xs font-semibold text-stone-600 transition hover:border-stone-400" onClick={handleLogout} type="button">Đăng xuất</button>
        </div>
      </aside>
      <div className="min-w-0">
        <header className="flex h-[4.5rem] items-center justify-between border-b border-stone-200 bg-white/80 px-5 sm:px-8">
          <p className="text-xs font-medium text-stone-500">Không gian quản trị</p>
          <div className="flex items-center gap-3 lg:hidden">
            <Link className="text-xs font-medium text-moss" to="/">Cửa hàng</Link>
            <button className="rounded-full border border-stone-300 px-3 py-1.5 text-xs font-semibold" onClick={handleLogout} type="button">Thoát</button>
          </div>
          <span className="hidden size-9 place-items-center rounded-full bg-[#e8e9df] text-xs font-bold text-moss lg:grid" title={user?.email}>
            {(user?.fullName || user?.email || 'A').slice(0, 1).toUpperCase()}
          </span>
        </header>
        <main className="mx-auto max-w-[1500px] p-5 sm:p-8 lg:p-10">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
