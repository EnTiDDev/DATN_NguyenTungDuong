import { Button, Card, Select, Space, Table, Tag, message } from 'antd';
import { useEffect, useState } from 'react';
import { PageHeader } from '../../components/common/PageHeader';
import { adminService } from '../../services/admin.service';
import { Transaction } from '../../types';
import { formatDate, formatMoney, statusText } from '../../utils/format';

export default function AdminTransactionsPage() {
  const [items, setItems] = useState<Transaction[]>([]);
  const [status, setStatus] = useState<string>();
  const load = () => adminService.transactions({ status, limit: 100 }).then(res => setItems(res.data));
  useEffect(() => { load(); }, []);
  const approve = async (id: number) => { await adminService.approveTransaction(id); message.success('Đã duyệt giao dịch'); load(); };
  const reject = async (id: number) => { await adminService.rejectTransaction(id); message.success('Đã từ chối giao dịch'); load(); };
  return <div><PageHeader title="Quản lý giao dịch" subtitle="Duyệt/từ chối yêu cầu nạp tiền và rút tiền." /><Card className="mb-4"><div className="flex gap-3"><Select allowClear placeholder="Trạng thái" value={status} onChange={setStatus} style={{ width: 220 }} options={['PENDING','SUCCESS','FAILED'].map(v => ({ value: v, label: statusText[v] }))} /><Button onClick={load} type="primary">Lọc</Button></div></Card><Card><Table rowKey="id" dataSource={items} columns={[{ title: 'Mã', dataIndex: 'code' }, { title: 'User', render: (_, r) => r.user?.email }, { title: 'Loại', dataIndex: 'type' }, { title: 'Số tiền', dataIndex: 'amount', render: formatMoney }, { title: 'Trạng thái', dataIndex: 'status', render: (v: string) => <Tag>{statusText[v] || v}</Tag> }, { title: 'Ngày', dataIndex: 'createdAt', render: formatDate }, { title: 'Thao tác', render: (_, r) => r.status === 'PENDING' ? <Space><Button type="primary" onClick={() => approve(r.id)}>Duyệt</Button><Button danger onClick={() => reject(r.id)}>Từ chối</Button></Space> : null }]} /></Card></div>;
}
