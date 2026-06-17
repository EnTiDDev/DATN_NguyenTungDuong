import { Layout, Menu, Avatar, Button } from 'antd';
import { BarChartOutlined, BellOutlined, DashboardOutlined, LogoutOutlined, ProductOutlined, SwapOutlined, TeamOutlined, WalletOutlined } from '@ant-design/icons';
import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../hooks/useApp';
import { logout } from '../store/slices/authSlice';

const { Sider, Header, Content } = Layout;

export function AdminLayout() {
  const location = useLocation();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const user = useAppSelector(state => state.auth.user);
  const doLogout = () => { dispatch(logout()); navigate('/login'); };
  return (
    <Layout className="min-h-screen">
      <Sider width={270} theme="dark" style={{ background: '#111827' }}>
        <div className="h-16 flex items-center gap-3 px-5 text-white"><span className="app-logo">A</span><b>ADMIN EASY INVEST</b></div>
        <Menu theme="dark" mode="inline" selectedKeys={[location.pathname]} items={[
          { key: '/admin', icon: <DashboardOutlined />, label: <Link to="/admin">Dashboard</Link> },
          { key: '/admin/users', icon: <TeamOutlined />, label: <Link to="/admin/users">Người dùng</Link> },
          { key: '/admin/products', icon: <ProductOutlined />, label: <Link to="/admin/products">Sản phẩm</Link> },
          { key: '/admin/transactions', icon: <SwapOutlined />, label: <Link to="/admin/transactions">Giao dịch</Link> },
          { key: '/admin/investments', icon: <WalletOutlined />, label: <Link to="/admin/investments">Đầu tư</Link> },
          { key: '/admin/notifications', icon: <BellOutlined />, label: <Link to="/admin/notifications">Thông báo</Link> },
          { key: '/dashboard', icon: <BarChartOutlined />, label: <Link to="/dashboard">Về User</Link> }
        ]} />
      </Sider>
      <Layout>
        <Header className="bg-white shadow-sm flex items-center justify-between px-6">
          <b>Trang quản trị hệ thống EASY INVEST</b>
          <div className="flex items-center gap-3"><Avatar>{user?.fullName?.[0]}</Avatar><span>{user?.fullName}</span><Button icon={<LogoutOutlined />} onClick={doLogout}>Đăng xuất</Button></div>
        </Header>
        <Content className="p-4 md:p-8 bg-slate-50"><Outlet /></Content>
      </Layout>
    </Layout>
  );
}
