import { Avatar, Button, Card, Form, Input, Switch, message } from 'antd';
import { UserOutlined } from '@ant-design/icons';
import { useAppDispatch, useAppSelector } from '../hooks/useApp';
import { PageHeader } from '../components/common/PageHeader';
import { api } from '../services/api';
import { setUser } from '../store/slices/authSlice';

export default function ProfilePage() {
  const user = useAppSelector(state => state.auth.user);
  const dispatch = useAppDispatch();
  const update = async (values: any) => { const res = await api.put('/users/me', values); dispatch(setUser(res.data.data)); message.success('Cập nhật hồ sơ thành công'); };
  const changePassword = async (values: any) => { await api.put('/users/change-password', values); message.success('Đổi mật khẩu thành công'); };
  return (
    <div>
      <PageHeader title="Hồ sơ cá nhân" subtitle="Quản lý thông tin cá nhân, mật khẩu và xác thực hai lớp." />
      <div className="grid lg:grid-cols-[360px_1fr] gap-4">
        <Card className="text-center"><Avatar size={110} src={user?.avatarUrl} icon={<UserOutlined />} /><h2>{user?.fullName}</h2><p>{user?.email}</p><p>{user?.phone}</p></Card>
        <Card title="Thông tin tài khoản">
          <Form layout="vertical" onFinish={update} initialValues={user || {}}>
            <div className="grid md:grid-cols-2 gap-4"><Form.Item name="fullName" label="Họ tên"><Input /></Form.Item><Form.Item name="phone" label="Số điện thoại"><Input /></Form.Item></div>
            <Form.Item name="address" label="Địa chỉ"><Input /></Form.Item>
            <Form.Item name="avatarUrl" label="Avatar URL"><Input /></Form.Item>
            <Form.Item name="twoFactorEnabled" label="Xác thực hai lớp" valuePropName="checked"><Switch /></Form.Item>
            <Button type="primary" htmlType="submit">Lưu thay đổi</Button>
          </Form>
        </Card>
      </div>
      <Card title="Đổi mật khẩu" className="mt-4">
        <Form layout="vertical" onFinish={changePassword} className="max-w-xl">
          <Form.Item name="oldPassword" label="Mật khẩu hiện tại" rules={[{ required: true }]}><Input.Password /></Form.Item>
          <Form.Item name="newPassword" label="Mật khẩu mới" rules={[{ required: true }]}><Input.Password /></Form.Item>
          <Button type="primary" htmlType="submit">Đổi mật khẩu</Button>
        </Form>
      </Card>
    </div>
  );
}
