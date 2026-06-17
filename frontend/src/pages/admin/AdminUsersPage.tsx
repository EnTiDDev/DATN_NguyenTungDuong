import { Button, Card, Input, Space, Table, Tag, message } from 'antd';
import { useEffect, useState } from 'react';
import { PageHeader } from '../../components/common/PageHeader';
import { adminService } from '../../services/admin.service';
import { User } from '../../types';
import { formatMoney, statusText } from '../../utils/format';

export default function AdminUsersPage() {
  const [items, setItems] = useState<User[]>([]);
  const [search, setSearch] = useState('');
  const load = () => adminService.users({ search, limit: 50 }).then(res => setItems(res.data));
  useEffect(() => { load(); }, []);
  const toggle = async (user: User) => { await adminService.updateUserStatus(user.id, user.status === 'ACTIVE' ? 'LOCKED' : 'ACTIVE'); message.success('Đã cập nhật trạng thái'); load(); };
  return <div><PageHeader title="Quản lý người dùng" subtitle="Xem, tìm kiếm, khóa hoặc mở khóa tài khoản." /><Card className="mb-4"><Input.Search placeholder="Tìm tên, email, số điện thoại" onSearch={load} value={search} onChange={e => setSearch(e.target.value)} /></Card><Card><Table rowKey="id" dataSource={items} columns={[{ title: 'Họ tên', dataIndex: 'fullName' }, { title: 'Email', dataIndex: 'email' }, { title: 'SĐT', dataIndex: 'phone' }, { title: 'Số dư ví', render: (_, r) => formatMoney(r.wallet?.availableBalance) }, { title: 'Trạng thái', dataIndex: 'status', render: (v: string) => <Tag color={v === 'ACTIVE' ? 'green' : 'red'}>{statusText[v] || v}</Tag> }, { title: 'Thao tác', render: (_, r) => <Space><Button onClick={() => toggle(r)}>{r.status === 'ACTIVE' ? 'Khóa' : 'Mở khóa'}</Button></Space> }]} /></Card></div>;
}
