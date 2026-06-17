import { Button, Form, Input, Typography, Alert } from 'antd';
import { Link } from 'react-router-dom';
import { useState } from 'react';
import { authService } from '../services/auth.service';

export default function ForgotPasswordPage() {
  const [demoOtp, setDemoOtp] = useState<string>();
  const submit = async (values: { email: string }) => {
    const res = await authService.forgotPassword(values.email);
    setDemoOtp((res.data as any)?.demoOtp);
  };
  return (
    <div>
      <Typography.Title level={2}>Quên mật khẩu</Typography.Title>
      <Typography.Text type="secondary">Nhập email để nhận OTP. Nếu chưa cấu hình Gmail, OTP sẽ hiện ở terminal backend.</Typography.Text>
      {demoOtp && <Alert className="mt-4" type="success" message={`OTP demo: ${demoOtp}`} />}
      <Form layout="vertical" className="mt-6" onFinish={submit}>
        <Form.Item name="email" label="Email" rules={[{ required: true, type: 'email' }]}><Input size="large" /></Form.Item>
        <Button htmlType="submit" type="primary" size="large" block>Gửi OTP</Button>
      </Form>
      <div className="mt-5"><Link to="/login">Quay lại đăng nhập</Link></div>
    </div>
  );
}
