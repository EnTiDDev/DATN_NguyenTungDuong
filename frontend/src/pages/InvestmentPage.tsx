import { Button, Card, Form, InputNumber, Select, Skeleton, Table, Tag, message } from 'antd';
import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { PageHeader } from '../components/common/PageHeader';
import { productService } from '../services/product.service';
import { investmentService } from '../services/investment.service';
import { Investment, Product } from '../types';
import { formatDate, formatMoney, statusText } from '../utils/format';

export default function InvestmentPage() {
  const { productId } = useParams();
  const [products, setProducts] = useState<Product[]>([]);
  const [items, setItems] = useState<Investment[]>([]);
  const [profit, setProfit] = useState<any>();
  const [loading, setLoading] = useState(true);
  const [form] = Form.useForm();
  const load = () => Promise.all([productService.list({ limit: 100 }), investmentService.list()]).then(([p, i]) => { setProducts(p.data.items); setItems(i.data); if (productId) form.setFieldValue('productId', Number(productId)); }).finally(() => setLoading(false));
  useEffect(() => { load(); }, [productId]);
  const calc = async () => { const values = await form.validateFields(); setProfit(await investmentService.calculate(values.productId, values.amount)); };
  const submit = async (values: { productId: number; amount: number }) => { await investmentService.create(values.productId, values.amount); message.success('Tạo khoản đầu tư thành công'); form.resetFields(); setProfit(undefined); load(); };
  if (loading) return <Skeleton active paragraph={{ rows: 10 }} />;
  return (
    <div>
      <PageHeader title="Đầu tư tài chính" subtitle="Chọn sản phẩm, nhập số tiền, xem lợi nhuận dự kiến và xác nhận đầu tư." />
      <Card title="Tạo khoản đầu tư" className="mb-4">
        <Form form={form} layout="vertical" onFinish={submit} initialValues={{ productId: productId ? Number(productId) : products[0]?.id, amount: products[0]?.minAmount || 1000000 }}>
          <div className="grid md:grid-cols-3 gap-4">
            <Form.Item name="productId" label="Sản phẩm" rules={[{ required: true }]}><Select options={products.map(p => ({ value: p.id, label: `${p.name} - ${p.annualRate}%/năm` }))} /></Form.Item>
            <Form.Item name="amount" label="Số tiền" rules={[{ required: true }]}><InputNumber className="w-full" min={100000} step={1000000} /></Form.Item>
            <div className="flex items-end gap-2 mb-6"><Button onClick={calc}>Tính lãi</Button><Button htmlType="submit" type="primary">Xác nhận đầu tư</Button></div>
          </div>
        </Form>
        {profit && <div className="rounded-2xl bg-blue-50 p-4">Lợi nhuận dự kiến: <b>{formatMoney(profit.expectedProfit)}</b> - Ngày đáo hạn: <b>{formatDate(profit.endDate)}</b></div>}
      </Card>
      <Card title="Khoản đầu tư của tôi">
        <Table rowKey="id" dataSource={items} columns={[
          { title: 'Mã', dataIndex: 'code' },
          { title: 'Sản phẩm', render: (_, r) => r.product?.name },
          { title: 'Số tiền', dataIndex: 'amount', render: formatMoney },
          { title: 'Lợi nhuận dự kiến', dataIndex: 'expectedProfit', render: formatMoney },
          { title: 'Đáo hạn', dataIndex: 'endDate', render: formatDate },
          { title: 'Trạng thái', dataIndex: 'status', render: (v: string) => <Tag color={v === 'ACTIVE' ? 'blue' : 'green'}>{statusText[v] || v}</Tag> }
        ]} />
      </Card>
    </div>
  );
}
