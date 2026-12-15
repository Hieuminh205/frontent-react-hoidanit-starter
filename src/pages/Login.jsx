import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuthStore } from '../store/useAuthStore.js';

function getErrorMessage(error) {
  const message = error?.response?.data?.message ?? error?.message;
  if (Array.isArray(message)) return message.join(' ');
  if (typeof message === 'string' && message.trim()) return message;
  if (!error?.response) return 'Không thể kết nối máy chủ. Vui lòng kiểm tra API và thử lại.';
  return 'Đăng nhập chưa thành công. Vui lòng kiểm tra thông tin và thử lại.';
}

export default function Login() {
  const navigate = useNavigate();
  const location = useLocation();
  const login = useAuthStore((state) => state.login);
  const isLoggingIn = useAuthStore((state) => state.isLoggingIn);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  async function handleSubmit(event) {
    event.preventDefault();
    setErrorMessage('');
    try {
      const user = await login({ email: email.trim(), password });
      const requestedPath = location.state?.from;
      const destination = requestedPath?.pathname
        ? `${requestedPath.pathname}${requestedPath.search ?? ''}${requestedPath.hash ?? ''}`
        : user.role === 'ADMIN' ? '/admin' : '/';
      navigate(destination, { replace: true });
    } catch (error) {
      setErrorMessage(getErrorMessage(error));
    }
  }

  return (
    <main className="min-h-screen bg-paper p-4 sm:p-6 lg:p-10">
      <div className="mx-auto grid min-h-[calc(100vh-2rem)] max-w-7xl overflow-hidden rounded-[2rem] bg-white shadow-[0_30px_100px_-45px_rgba(38,44,34,0.35)] sm:min-h-[calc(100vh-3rem)] lg:grid-cols-[1.02fr_0.98fr] lg:rounded-[2.5rem] lg:min-h-[calc(100vh-5rem)]">
        <section className="relative hidden overflow-hidden bg-[#4c5946] px-12 py-14 text-white lg:flex lg:flex-col lg:justify-between xl:px-16 xl:py-16" aria-label="Giới thiệu cửa hàng">
          <div className="absolute -right-24 top-16 size-[28rem] rounded-full border border-white/10" />
          <div className="absolute -right-8 top-32 size-[22rem] rounded-full border border-white/10" />
          <div className="absolute -bottom-40 -left-20 size-[30rem] rounded-full bg-[#78816a]/30 blur-2xl" />
          <Link to="/" className="relative z-10 flex w-fit items-center gap-3" aria-label="Ecom, trang chủ">
            <span className="grid size-11 place-items-center rounded-2xl bg-[#e7d8bd] font-display text-xl text-[#394333]">e</span>
            <span className="text-xs font-semibold uppercase tracking-[0.24em]">Ecom living</span>
          </Link>
          <div className="relative z-10 max-w-xl py-12">
            <p className="mb-5 text-xs font-semibold uppercase tracking-[0.28em] text-[#d6c9b0]">Không gian của riêng bạn</p>
            <h1 className="font-display text-5xl leading-[1.08] tracking-tight xl:text-6xl">Sống chậm.<br />Chọn điều bền lâu.</h1>
            <p className="mt-7 max-w-md text-base leading-7 text-white/70">Những thiết kế nội thất tinh giản, vật liệu gần gũi và cảm giác an yên cho mỗi ngày trở về.</p>
          </div>
          <div className="relative z-10 flex items-center justify-between border-t border-white/15 pt-5 text-xs text-white/60">
            <span>Thiết kế cho đời sống thường ngày</span>
            <span>01 / 03</span>
          </div>
        </section>

        <section className="flex items-center justify-center px-6 py-10 sm:px-12 lg:px-14 xl:px-20" aria-labelledby="login-title">
          <div className="w-full max-w-md">
            <Link to="/" className="mb-12 inline-flex items-center gap-2 lg:hidden">
              <span className="grid size-10 place-items-center rounded-xl bg-moss font-display text-xl text-white">e</span>
              <span className="text-xs font-bold uppercase tracking-[0.2em]">Ecom living</span>
            </Link>
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-clay">Chào mừng bạn trở lại</p>
            <h2 id="login-title" className="mt-3 font-display text-4xl tracking-tight text-ink sm:text-[2.75rem]">Đăng nhập</h2>
            <p className="mt-3 text-sm leading-6 text-stone-500">Đăng nhập để tiếp tục khám phá không gian sống bạn yêu thích.</p>

            <form className="mt-9 space-y-5" onSubmit={handleSubmit}>
              <div>
                <label htmlFor="email" className="mb-2 block text-sm font-semibold text-stone-700">Email</label>
                <input
                  autoComplete="email"
                  className="w-full rounded-xl border border-stone-200 bg-[#fcfbf9] px-4 py-3.5 text-sm outline-none transition placeholder:text-stone-400 focus:border-moss focus:ring-4 focus:ring-moss/10"
                  id="email"
                  name="email"
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder="ban@email.com"
                  required
                  type="email"
                  value={email}
                />
              </div>
              <div>
                <div className="mb-2 flex items-center justify-between">
                  <label htmlFor="password" className="text-sm font-semibold text-stone-700">Mật khẩu</label>
                </div>
                <input
                  autoComplete="current-password"
                  className="w-full rounded-xl border border-stone-200 bg-[#fcfbf9] px-4 py-3.5 text-sm outline-none transition placeholder:text-stone-400 focus:border-moss focus:ring-4 focus:ring-moss/10"
                  id="password"
                  name="password"
                  onChange={(event) => setPassword(event.target.value)}
                  placeholder="Nhập mật khẩu của bạn"
                  required
                  type="password"
                  value={password}
                />
              </div>

              {errorMessage && (
                <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm leading-5 text-red-700" role="alert">
                  {errorMessage}
                </div>
              )}

              <button
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-moss px-5 py-3.5 text-sm font-semibold text-white shadow-lg shadow-moss/15 transition hover:bg-[#43523d] focus:outline-none focus:ring-4 focus:ring-moss/20 disabled:cursor-not-allowed disabled:opacity-60"
                disabled={isLoggingIn}
                type="submit"
              >
                {isLoggingIn && <span className="size-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />}
                {isLoggingIn ? 'Đang đăng nhập…' : 'Đăng nhập'}
                {!isLoggingIn && <span aria-hidden="true" className="ml-1">→</span>}
              </button>
            </form>

            <p className="mt-8 text-center text-xs leading-5 text-stone-400">Bằng việc tiếp tục, bạn đồng ý với các điều khoản sử dụng và chính sách bảo mật của Ecom.</p>
            <p className="mt-10 text-center text-sm text-stone-500">Chưa có tài khoản? <span className="font-semibold text-moss">Tính năng đăng ký sẽ có ở giai đoạn tiếp theo.</span></p>
          </div>
        </section>
      </div>
    </main>
  );
}
