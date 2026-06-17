import { Button, Form, Input, Typography, message } from 'antd';
import { Link, useNavigate } from 'react-router-dom';
import { authService } from '../services/auth.service';

export default function RegisterPage() {
  const navigate = useNavigate();
  const submit = async (values: any) => {
    await authService.register(values);
    message.success('Đăng ký thành công, vui lòng đăng nhập');
    navigate('/login');
  };
  return (
    <div>
      <Typography.Title level={2}>Đăng ký tài khoản</Typography.Title>
      <Form layout="vertical" className="mt-6" onFinish={submit}>
        <Form.Item name="fullName" label="Họ tên" rules={[{ required: true, message: 'Nhập họ tên' }]}><Input size="large" /></Form.Item>
        <Form.Item name="email" label="Email" rules={[{ required: true, type: 'email', message: 'Email không hợp lệ' }]}><Input size="large" /></Form.Item>
        <Form.Item name="phone" label="Số điện thoại" rules={[{ required: true, pattern: /^0\d{9}$/, message: 'Số điện thoại Việt Nam gồm 10 số' }]}><Input size="large" /></Form.Item>
        <Form.Item name="password" label="Mật khẩu" rules={[{ required: true, pattern: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/, message: 'Tối thiểu 8 ký tự, có chữ hoa, chữ thường và số' }]}><Input.Password size="large" /></Form.Item>
        <Form.Item name="confirmPassword" label="Xác nhận mật khẩu" dependencies={['password']} rules={[{ required: true, message: 'Xác nhận mật khẩu' }, ({ getFieldValue }) => ({ validator(_, value) { return !value || getFieldValue('password') === value ? Promise.resolve() : Promise.reject(new Error('Mật khẩu không trùng')); } })]}><Input.Password size="large" /></Form.Item>
        <Button htmlType="submit" type="primary" size="large" block>Đăng ký</Button>
      </Form>
      <div className="mt-5 text-center">Đã có tài khoản? <Link to="/login">Đăng nhập</Link></div>
    </div>
  );
}
