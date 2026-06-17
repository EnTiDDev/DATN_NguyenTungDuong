import { Layout, Menu, Avatar, Dropdown, Button, Badge } from 'antd';
import { BellOutlined, DashboardOutlined, DollarOutlined, FundOutlined, LogoutOutlined, ProductOutlined, SwapOutlined, UserOutlined, WalletOutlined } from '@ant-design/icons';
import { Outlet, Link, useLocation, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { useAppDispatch, useAppSelector } from '../hooks/useApp';
import { logout } from '../store/slices/authSlice';

const { Header, Sider, Content } = Layout;

export function MainLayout() {
  const location = useLocation();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const user = useAppSelector(state => state.auth.user);
  const [collapsed, setCollapsed] = useState(false);
  const [dark, setDark] = useState(false);

  const doLogout = () => { dispatch(logout()); navigate('/login'); };
  const toggleDark = () => { setDark(!dark); document.body.classList.toggle('dark', !dark); };

  return (
    <Layout className="min-h-screen">
      <Sider collapsible collapsed={collapsed} onCollapse={setCollapsed} width={260} theme="dark" style={{ background: '#0f172a' }}>
        <div className="h-16 flex items-center gap-3 px-5 text-white"><span className="app-logo">E</span>{!collapsed && <b>EASY INVEST</b>}</div>
        <Menu theme="dark" mode="inline" selectedKeys={[location.pathname]} items={[
          { key: '/dashboard', icon: <DashboardOutlined />, label: <Link to="/dashboard">Tổng quan</Link> },
          { key: '/wallet', icon: <WalletOutlined />, label: <Link to="/wallet">Ví điện tử</Link> },
          { key: '/products', icon: <ProductOutlined />, label: <Link to="/products">Sản phẩm</Link> },
          { key: '/investment', icon: <FundOutlined />, label: <Link to="/investment">Đầu tư</Link> },
          { key: '/transactions', icon: <SwapOutlined />, label: <Link to="/transactions">Giao dịch</Link> },
          { key: '/notifications', icon: <BellOutlined />, label: <Link to="/notifications">Thông báo</Link> },
          { key: '/profile', icon: <UserOutlined />, label: <Link to="/profile">Hồ sơ</Link> }
        ]} />
      </Sider>
      <Layout>
        <Header className="bg-white shadow-sm px-4 flex items-center justify-between">
          <div className="font-semibold text-slate-700">Website cung cấp sản phẩm và dịch vụ tài chính trực tuyến</div>
          <div className="flex items-center gap-3">
            <Button onClick={toggleDark}>{dark ? 'Sáng' : 'Tối'}</Button>
            <Badge count={0}><BellOutlined className="text-xl" /></Badge>
            <Dropdown menu={{ items: [
              { key: 'profile', icon: <UserOutlined />, label: <Link to="/profile">Hồ sơ cá nhân</Link> },
              { key: 'logout', icon: <LogoutOutlined />, label: 'Đăng xuất', onClick: doLogout }
            ] }}>
              <div className="flex items-center gap-2 cursor-pointer"><Avatar src={user?.avatarUrl} icon={<UserOutlined />} /><span>{user?.fullName}</span></div>
            </Dropdown>
          </div>
        </Header>
        <Content className="p-4 md:p-8 bg-slate-50 min-h-[calc(100vh-64px)]"><Outlet /></Content>
      </Layout>
    </Layout>
  );
}
