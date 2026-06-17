import { Button, Form, Input, Typography, message } from 'antd';
import { LockOutlined, MailOutlined } from '@ant-design/icons';
import { Link, useNavigate } from 'react-router-dom';
import { authService } from '../services/auth.service';
import { useAppDispatch } from '../hooks/useApp';
import { setCredentials } from '../store/slices/authSlice';

export default function LoginPage() {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  const submit = async (values: { email: string; password: string }) => {
    const data = await authService.login(values.email, values.password);
    dispatch(setCredentials(data));
    message.success('Đăng nhập thành công');
    const roles = (data.user.roles as any[]).map(item => typeof item === 'string' ? item : item?.role?.name || item?.name);
    navigate(roles.includes('ADMIN') ? '/admin' : '/dashboard');
  };

  return (
    <div>
      <Typography.Title level={2}>Đăng nhập</Typography.Title>
      <Typography.Text type="secondary">Sử dụng tài khoản mẫu để trải nghiệm toàn bộ chức năng.</Typography.Text>
      <Form layout="vertical" className="mt-6" onFinish={submit} initialValues={{ email: 'user@easyinvest.vn', password: 'User@123456' }}>
        <Form.Item name="email" label="Email" rules={[{ required: true, type: 'email', message: 'Nhập email hợp lệ' }]}><Input size="large" prefix={<MailOutlined />} /></Form.Item>
        <Form.Item name="password" label="Mật khẩu" rules={[{ required: true, message: 'Nhập mật khẩu' }]}><Input.Password size="large" prefix={<LockOutlined />} /></Form.Item>
        <Button htmlType="submit" type="primary" size="large" block>Đăng nhập</Button>
      </Form>
      <div className="grid grid-cols-2 gap-3 mt-4">
        <Button onClick={() => submit({ email: 'user@easyinvest.vn', password: 'User@123456' })}>Vào User</Button>
        <Button onClick={() => submit({ email: 'admin@easyinvest.vn', password: 'Admin@123456' })}>Vào Admin</Button>
      </div>
      <div className="mt-5 flex justify-between"><Link to="/forgot-password">Quên mật khẩu?</Link><Link to="/register">Tạo tài khoản</Link></div>
    </div>
  );
}
