import { Card, Col, Row, Skeleton, Table } from 'antd';
import { DollarOutlined, ProductOutlined, SwapOutlined, TeamOutlined } from '@ant-design/icons';
import { useEffect, useState } from 'react';
import { PageHeader } from '../../components/common/PageHeader';
import { StatCard } from '../../components/cards/StatCard';
import { RevenueBarChart, TransactionDoughnutChart } from '../../components/charts/FinanceCharts';
import { adminService } from '../../services/admin.service';
import { formatMoney } from '../../utils/format';

export default function AdminDashboardPage() {
  const [data, setData] = useState<any>();
  useEffect(() => { adminService.dashboard().then(setData); }, []);
  if (!data) return <Skeleton active paragraph={{ rows: 12 }} />;
  const s = data.stats;
  return (
    <div>
      <PageHeader title="Admin Dashboard" subtitle="Thống kê tổng quan hệ thống EASY INVEST." />
      <Row gutter={[16,16]}>
        <Col xs={24} md={12} xl={6}><StatCard title="Người dùng" value={s.totalUsers} icon={<TeamOutlined />} /></Col>
        <Col xs={24} md={12} xl={6}><StatCard title="Sản phẩm" value={s.totalProducts} icon={<ProductOutlined />} /></Col>
        <Col xs={24} md={12} xl={6}><StatCard title="Giao dịch" value={s.totalTransactions} icon={<SwapOutlined />} /></Col>
        <Col xs={24} md={12} xl={6}><StatCard title="Tổng đầu tư" value={formatMoney(s.totalInvestment)} icon={<DollarOutlined />} /></Col>
      </Row>
      <Row gutter={[16,16]} className="mt-4"><Col xs={24} xl={16}><Card title="Doanh thu mô phỏng"><RevenueBarChart data={data.revenueChart} /></Card></Col><Col xs={24} xl={8}><Card title="Giao dịch theo loại"><TransactionDoughnutChart data={data.transactionChart} /></Card></Col></Row>
      <Card title="Giao dịch mới nhất" className="mt-4"><Table<any> rowKey="id" dataSource={data.recentTransactions} pagination={false} columns={[{ title: 'Mã', dataIndex: 'code' }, { title: 'Người dùng', render: (_, r) => r.user?.email }, { title: 'Loại', dataIndex: 'type' }, { title: 'Số tiền', dataIndex: 'amount', render: formatMoney }, { title: 'Trạng thái', dataIndex: 'status' }]} /></Card>
    </div>
  );
}
