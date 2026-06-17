import { Card, Input, Select, Table, Tag } from 'antd';
import { useEffect, useState } from 'react';
import { PageHeader } from '../components/common/PageHeader';
import { transactionService } from '../services/transaction.service';
import { Transaction } from '../types';
import { formatDate, formatMoney, statusText } from '../utils/format';

export default function TransactionsPage() {
  const [items, setItems] = useState<Transaction[]>([]);
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState<string>();
  const [type, setType] = useState<string>();
  const load = () => transactionService.list({ search, status, type, limit: 50 }).then(res => setItems(res.data));
  useEffect(() => { load(); }, []);
  return (
    <div>
      <PageHeader title="Lịch sử giao dịch" subtitle="Theo dõi nạp tiền, rút tiền, chuyển tiền, đầu tư và nhận lãi." />
      <Card className="mb-4"><div className="grid md:grid-cols-4 gap-3"><Input.Search placeholder="Tìm mã giao dịch" onSearch={load} value={search} onChange={e => setSearch(e.target.value)} /><Select allowClear placeholder="Loại" value={type} onChange={setType} options={['DEPOSIT','WITHDRAW','TRANSFER_SEND','TRANSFER_RECEIVE','INVESTMENT','PROFIT'].map(v => ({ value: v, label: v }))} /><Select allowClear placeholder="Trạng thái" value={status} onChange={setStatus} options={['PENDING','SUCCESS','FAILED','CANCELLED'].map(v => ({ value: v, label: statusText[v] }))} /><button className="ant-btn ant-btn-primary" onClick={load}>Lọc</button></div></Card>
      <Card><Table rowKey="id" dataSource={items} columns={[
        { title: 'Mã giao dịch', dataIndex: 'code' },
        { title: 'Loại', dataIndex: 'type' },
        { title: 'Số tiền', dataIndex: 'amount', render: formatMoney },
        { title: 'Số dư trước', dataIndex: 'balanceBefore', render: formatMoney },
        { title: 'Số dư sau', dataIndex: 'balanceAfter', render: formatMoney },
        { title: 'Trạng thái', dataIndex: 'status', render: (v: string) => <Tag color={v === 'SUCCESS' ? 'green' : v === 'PENDING' ? 'orange' : 'red'}>{statusText[v] || v}</Tag> },
        { title: 'Ngày tạo', dataIndex: 'createdAt', render: formatDate }
      ]} /></Card>
    </div>
  );
}
