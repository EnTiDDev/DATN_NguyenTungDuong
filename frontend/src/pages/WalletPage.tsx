import { Button, Card, Form, Input, InputNumber, Modal, QRCode, Skeleton, Statistic, Tabs, Table, Tag, message } from 'antd';
import { useEffect, useState } from 'react';
import { PageHeader } from '../components/common/PageHeader';
import { walletService } from '../services/wallet.service';
import { Transaction, WalletSummary } from '../types';
import { formatDate, formatMoney, statusText } from '../utils/format';

export default function WalletPage({ defaultTab = 'overview' }: { defaultTab?: string }) {
  const [summary, setSummary] = useState<WalletSummary>();
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [qr, setQr] = useState<string>();
  const [loading, setLoading] = useState(true);
  const load = () => Promise.all([walletService.summary(), walletService.transactions({ limit: 8 })]).then(([s, t]) => { setSummary(s); setTransactions(t.data); }).finally(() => setLoading(false));
  useEffect(() => { load(); }, []);
  const deposit = async (v: { amount: number }) => { const tx = await walletService.deposit(v.amount); setQr(tx.qrDataUrl || tx.code); message.success('Đã tạo yêu cầu nạp tiền, chờ admin duyệt'); load(); };
  const withdraw = async (v: any) => { await walletService.withdraw(v.amount, v.bankName, v.bankAccount); message.success('Đã tạo yêu cầu rút tiền'); load(); };
  const transfer = async (v: any) => { await walletService.transfer(v.receiver, v.amount, v.content); message.success('Chuyển tiền thành công'); load(); };
  if (loading) return <Skeleton active paragraph={{ rows: 10 }} />;
  const txTable = <Table rowKey="id" dataSource={transactions} columns={[{ title: 'Mã', dataIndex: 'code' }, { title: 'Loại', dataIndex: 'type' }, { title: 'Số tiền', dataIndex: 'amount', render: formatMoney }, { title: 'Trạng thái', dataIndex: 'status', render: (v: string) => <Tag>{statusText[v] || v}</Tag> }, { title: 'Ngày', dataIndex: 'createdAt', render: formatDate }]} />;
  return (
    <div>
      <PageHeader title="Ví điện tử" subtitle="Quản lý số dư, nạp tiền, rút tiền và chuyển tiền mô phỏng." />
      <div className="grid md:grid-cols-3 gap-4 mb-4">
        <Card><Statistic title="Số dư khả dụng" value={formatMoney(summary?.wallet.availableBalance)} /></Card>
        <Card><Statistic title="Số dư bị khóa" value={formatMoney(summary?.wallet.lockedBalance)} /></Card>
        <Card><Statistic title="Tổng tài sản" value={formatMoney(summary?.totalAsset)} /></Card>
      </div>
      <Card>
        <Tabs defaultActiveKey={defaultTab} items={[
          { key: 'overview', label: 'Tổng quan', children: txTable },
          { key: 'deposit', label: 'Nạp tiền', children: <Form layout="vertical" onFinish={deposit} className="max-w-lg"><Form.Item name="amount" label="Số tiền nạp" rules={[{ required: true }]}><InputNumber className="w-full" min={10000} step={100000} /></Form.Item><Button type="primary" htmlType="submit">Tạo QR nạp tiền</Button></Form> },
          { key: 'withdraw', label: 'Rút tiền', children: <Form layout="vertical" onFinish={withdraw} className="max-w-lg"><Form.Item name="amount" label="Số tiền rút" rules={[{ required: true }]}><InputNumber className="w-full" min={10000} step={100000} /></Form.Item><Form.Item name="bankName" label="Ngân hàng" rules={[{ required: true }]}><Input /></Form.Item><Form.Item name="bankAccount" label="Số tài khoản" rules={[{ required: true }]}><Input /></Form.Item><Button type="primary" htmlType="submit">Gửi yêu cầu rút</Button></Form> },
          { key: 'transfer', label: 'Chuyển tiền', children: <Form layout="vertical" onFinish={transfer} className="max-w-lg"><Form.Item name="receiver" label="Email hoặc số điện thoại người nhận" rules={[{ required: true }]}><Input /></Form.Item><Form.Item name="amount" label="Số tiền" rules={[{ required: true }]}><InputNumber className="w-full" min={10000} step={100000} /></Form.Item><Form.Item name="content" label="Nội dung"><Input /></Form.Item><Button type="primary" htmlType="submit">Chuyển tiền</Button></Form> }
        ]} />
      </Card>
      <Modal open={!!qr} onCancel={() => setQr(undefined)} footer={null} title="QR Banking mô phỏng">
        {qr?.startsWith('data:image') ? <img src={qr} className="w-full" /> : <QRCode value={qr || 'EASY INVEST'} />}
        <p className="mt-3 text-slate-500">Đây là QR mô phỏng. Admin vào trang quản trị để duyệt giao dịch nạp tiền.</p>
      </Modal>
    </div>
  );
}
