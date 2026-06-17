import { Card, Col, Row, Skeleton, Table, Tag } from 'antd';
import { DollarOutlined, FundOutlined, RiseOutlined, WalletOutlined } from '@ant-design/icons';
import { useEffect, useState } from 'react';
import { PageHeader } from '../components/common/PageHeader';
import { StatCard } from '../components/cards/StatCard';
import { AssetLineChart, TransactionDoughnutChart } from '../components/charts/FinanceCharts';
import { walletService } from '../services/wallet.service';
import { transactionService } from '../services/transaction.service';
import { Transaction, WalletSummary } from '../types';
import { formatDate, formatMoney, statusText } from '../utils/format';

export default function DashboardPage() {
  const [summary, setSummary] = useState<WalletSummary>();
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => { Promise.all([walletService.summary(), transactionService.list({ limit: 6 })]).then(([s, t]) => { setSummary(s); setTransactions(t.data); }).finally(() => setLoading(false)); }, []);
  if (loading) return <Skeleton active paragraph={{ rows: 12 }} />;
  return (
    <div>
      <PageHeader title="Tổng quan tài khoản" subtitle="Theo dõi tài sản, số dư ví, lợi nhuận dự kiến và giao dịch gần đây." />
      <Row gutter={[16,16]}>
        <Col xs={24} md={12} xl={6}><StatCard title="Tổng tài sản" value={formatMoney(summary?.totalAsset)} icon={<DollarOutlined />} /></Col>
        <Col xs={24} md={12} xl={6}><StatCard title="Số dư khả dụng" value={formatMoney(summary?.wallet.availableBalance)} icon={<WalletOutlined />} /></Col>
        <Col xs={24} md={12} xl={6}><StatCard title="Đang đầu tư" value={formatMoney(summary?.totalInvested)} icon={<FundOutlined />} /></Col>
        <Col xs={24} md={12} xl={6}><StatCard title="Lợi nhuận dự kiến" value={formatMoney(summary?.expectedProfit)} icon={<RiseOutlined />} /></Col>
      </Row>
      <Row gutter={[16,16]} className="mt-4">
        <Col xs={24} xl={16}><Card title="Biểu đồ tài sản theo tháng"><AssetLineChart /></Card></Col>
        <Col xs={24} xl={8}><Card title="Cơ cấu giao dịch"><TransactionDoughnutChart /></Card></Col>
      </Row>
      <Card title="Giao dịch gần đây" className="mt-4">
        <Table rowKey="id" dataSource={transactions} pagination={false} columns={[
          { title: 'Mã', dataIndex: 'code' },
          { title: 'Loại', dataIndex: 'type' },
          { title: 'Số tiền', dataIndex: 'amount', render: formatMoney },
          { title: 'Trạng thái', dataIndex: 'status', render: (v: string) => <Tag color={v === 'SUCCESS' ? 'green' : 'orange'}>{statusText[v] || v}</Tag> },
          { title: 'Ngày', dataIndex: 'createdAt', render: formatDate }
        ]} />
      </Card>
    </div>
  );
}
