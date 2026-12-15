import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useAuthStore } from '../store/useAuthStore.js';

const navClass = ({ isActive }) => `text-sm transition ${isActive ? 'font-semibold text-ink' : 'text-stone-500 hover:text-ink'}`;

export default function MainLayout() {
  const user = useAuthStore((state) => state.user);
  const logout = useAuthStore((state) => state.logout);
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate('/login', { replace: true });
  }

  return (
    <div className="min-h-screen bg-paper">
      <header className="sticky top-0 z-30 border-b border-stone-200/70 bg-paper/90 backdrop-blur-xl">
        <div className="mx-auto flex h-[4.5rem] max-w-7xl items-center justify-between px-5 sm:px-8">
          <Link to="/" className="flex items-center gap-3" aria-label="Ecom, trang chủ">
            <span className="grid size-9 place-items-center rounded-xl bg-moss font-display text-lg text-white">e</span>
            <span className="text-xs font-bold uppercase tracking-[0.2em]">Ecom <span className="font-normal text-stone-500">living</span></span>
          </Link>
          <nav className="hidden items-center gap-8 md:flex" aria-label="Điều hướng chính">
            <NavLink end to="/" className={navClass}>Trang chủ</NavLink>
            <span className="cursor-not-allowed text-sm text-stone-400" aria-disabled="true" title="Sẽ được mở ở Phase 2">Sản phẩm</span>
            <span className="cursor-not-allowed text-sm text-stone-400" aria-disabled="true" title="Sẽ được mở ở Phase 2">Giỏ hàng</span>
          </nav>
          <div className="flex items-center gap-3 sm:gap-5">
            {user?.role === 'ADMIN' && <Link className="hidden text-xs font-semibold text-moss sm:inline" to="/admin">Quản trị</Link>}
            <span className="hidden max-w-36 truncate text-xs text-stone-500 sm:block">{user?.fullName || user?.email}</span>
            <button className="rounded-full border border-stone-300 px-3.5 py-2 text-xs font-semibold text-stone-700 transition hover:border-stone-500 hover:text-ink" onClick={handleLogout} type="button">Đăng xuất</button>
          </div>
        </div>
      </header>
      <main className="mx-auto min-h-[calc(100vh-8.5rem)] max-w-7xl px-5 py-10 sm:px-8">
        <Outlet />
      </main>
      <footer className="border-t border-stone-200/80">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-5 py-6 text-xs text-stone-500 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <span className="font-semibold uppercase tracking-[0.16em] text-stone-600">Ecom living</span>
          <span>Nội thất bền vững cho những ngày bình yên.</span>
        </div>
      </footer>
    </div>
  );
}
