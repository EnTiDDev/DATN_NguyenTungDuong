import { Button, Card, Table, Tag, message } from 'antd';
import { useEffect, useState } from 'react';
import { PageHeader } from '../../components/common/PageHeader';
import { adminService } from '../../services/admin.service';
import { investmentService } from '../../services/investment.service';
import { Investment } from '../../types';
import { formatDate, formatMoney, statusText } from '../../utils/format';

export default function AdminInvestmentsPage() {
  const [items, setItems] = useState<Investment[]>([]);
  const load = () => adminService.investments({ limit: 100 }).then(res => setItems(res.data));
  useEffect(() => { load(); }, []);
  const complete = async (id: number) => { await investmentService.complete(id); message.success('Đã hoàn tất khoản đầu tư'); load(); };
  return <div><PageHeader title="Quản lý khoản đầu tư" subtitle="Theo dõi và mô phỏng đáo hạn khoản đầu tư." /><Card><Table rowKey="id" dataSource={items} columns={[{ title: 'Mã', dataIndex: 'code' }, { title: 'User', render: (_, r) => r.user?.email }, { title: 'Sản phẩm', render: (_, r) => r.product?.name }, { title: 'Số tiền', dataIndex: 'amount', render: formatMoney }, { title: 'Lãi dự kiến', dataIndex: 'expectedProfit', render: formatMoney }, { title: 'Đáo hạn', dataIndex: 'endDate', render: formatDate }, { title: 'Trạng thái', dataIndex: 'status', render: (v: string) => <Tag color={v === 'ACTIVE' ? 'blue' : 'green'}>{statusText[v] || v}</Tag> }, { title: 'Thao tác', render: (_, r) => r.status === 'ACTIVE' ? <Button onClick={() => complete(r.id)}>Hoàn tất</Button> : null }]} /></Card></div>;
}
