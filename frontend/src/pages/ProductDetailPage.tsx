import { Button, Card, Col, Descriptions, Form, InputNumber, Row, Skeleton, Statistic, Tag, message } from 'antd';
import { Link, useParams } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { PageHeader } from '../components/common/PageHeader';
import { productService } from '../services/product.service';
import { investmentService } from '../services/investment.service';
import { Product } from '../types';
import { formatMoney, riskText } from '../utils/format';

export default function ProductDetailPage() {
  const { id } = useParams();
  const [product, setProduct] = useState<Product>();
  const [profit, setProfit] = useState<any>();
  const [loading, setLoading] = useState(true);
  useEffect(() => { if (id) productService.detail(id).then(setProduct).finally(() => setLoading(false)); }, [id]);
  const calc = async (values: { amount: number }) => { if (!product) return; const result = await investmentService.calculate(product.id, values.amount); setProfit(result); message.success('Đã tính lợi nhuận dự kiến'); };
  if (loading) return <Skeleton active paragraph={{ rows: 12 }} />;
  if (!product) return <Card>Không tìm thấy sản phẩm</Card>;
  return (
    <div>
      <PageHeader title={product.name} subtitle={product.shortDescription} />
      <Row gutter={[16,16]}>
        <Col xs={24} lg={14}>
          <Card cover={<img src={product.imageUrl} style={{ maxHeight: 360, objectFit: 'cover' }} />}>
            <Descriptions bordered column={1}>
              <Descriptions.Item label="Mã sản phẩm">{product.code}</Descriptions.Item>
              <Descriptions.Item label="Danh mục">{product.category?.name}</Descriptions.Item>
              <Descriptions.Item label="Lãi suất năm">{product.annualRate}%</Descriptions.Item>
              <Descriptions.Item label="Kỳ hạn">{product.termMonths} tháng</Descriptions.Item>
              <Descriptions.Item label="Mức đầu tư">{formatMoney(product.minAmount)} - {formatMoney(product.maxAmount)}</Descriptions.Item>
              <Descriptions.Item label="Mức độ rủi ro"><Tag>{riskText[product.riskLevel]}</Tag></Descriptions.Item>
              <Descriptions.Item label="Mô tả">{product.detailDescription}</Descriptions.Item>
            </Descriptions>
          </Card>
        </Col>
        <Col xs={24} lg={10}>
          <Card title="Tính lợi nhuận dự kiến">
            <Form layout="vertical" onFinish={calc} initialValues={{ amount: product.minAmount }}>
              <Form.Item name="amount" label="Số tiền đầu tư" rules={[{ required: true, message: 'Nhập số tiền' }]}><InputNumber className="w-full" min={Number(product.minAmount)} max={Number(product.maxAmount)} step={1000000} formatter={v => `${v}`.replace(/\B(?=(\d{3})+(?!\d))/g, '.')} parser={v => Number((v || '').replace(/\./g, '')) as any} /></Form.Item>
              <Button type="primary" htmlType="submit" block>Tính lợi nhuận</Button>
            </Form>
            {profit && <div className="mt-6 grid gap-4"><Statistic title="Lợi nhuận dự kiến" value={formatMoney(profit.expectedProfit)} /><Statistic title="Ngày đáo hạn" value={new Date(profit.endDate).toLocaleDateString('vi-VN')} /></div>}
            <Link to={`/investment/${product.id}`}><Button size="large" className="mt-6" block type="primary">Xác nhận đầu tư</Button></Link>
          </Card>
        </Col>
      </Row>
    </div>
  );
}
