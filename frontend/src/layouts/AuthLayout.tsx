import { Outlet, Link } from 'react-router-dom';

export function AuthLayout() {
  return (
    <div className="min-h-screen gradient-bg flex items-center justify-center p-4">
      <div className="w-full max-w-6xl grid md:grid-cols-2 gap-8 items-center">
        <div className="text-white hidden md:block">
          <Link to="/" className="inline-flex items-center gap-3 text-white mb-8"><span className="app-logo">E</span><b>EASY INVEST</b></Link>
          <h1 className="hero-title mb-6">Tài chính số cho đồ án tốt nghiệp</h1>
          <p className="text-lg text-blue-100 max-w-xl">Mô phỏng ví điện tử, nạp rút, chuyển tiền, đầu tư và dashboard quản trị với giao diện fintech hiện đại.</p>
        </div>
        <div className="glass-card rounded-[32px] p-6 md:p-8">
          <Outlet />
        </div>
      </div>
    </div>
  );
}
