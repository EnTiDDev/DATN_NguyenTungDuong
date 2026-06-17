import { Button, Card, Col, Empty, Input, Row, Select, Skeleton, Tag } from 'antd';
import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { PageHeader } from '../components/common/PageHeader';
import { productService } from '../services/product.service';
import { Category, Product } from '../types';
import { formatMoney, riskText } from '../utils/format';

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [categoryId, setCategoryId] = useState<number>();
  const load = () => { setLoading(true); productService.list({ search, categoryId }).then(res => { setProducts(res.data.items); setCategories(res.data.categories); }).finally(() => setLoading(false)); };
  useEffect(() => { load(); }, []);
  return (
    <div>
      <PageHeader title="Sản phẩm tài chính" subtitle="Chọn sản phẩm tiết kiệm, đầu tư, quỹ hoặc staking mô phỏng." />
      <Card className="mb-4">
        <div className="grid md:grid-cols-[1fr_260px_120px] gap-3">
          <Input.Search placeholder="Tìm theo tên hoặc mã sản phẩm" value={search} onChange={e => setSearch(e.target.value)} onSearch={load} />
          <Select allowClear placeholder="Danh mục" value={categoryId} onChange={setCategoryId} options={categories.map(c => ({ value: c.id, label: c.name }))} />
          <Button type="primary" onClick={load}>Lọc</Button>
        </div>
      </Card>
      {loading ? <Skeleton active paragraph={{ rows: 10 }} /> : products.length === 0 ? <Empty description="Không có sản phẩm" /> : (
        <Row gutter={[16,16]}>
          {products.map(product => <Col key={product.id} xs={24} md={12} xl={8}>
            <Card hoverable cover={<img src={product.imageUrl || 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=900&q=80'} style={{ height: 180, objectFit: 'cover' }} />}>
              <div className="flex justify-between gap-3"><b>{product.name}</b><Tag color={product.riskLevel === 'LOW' ? 'green' : product.riskLevel === 'MEDIUM' ? 'orange' : 'red'}>{riskText[product.riskLevel]}</Tag></div>
              <p className="text-slate-500 min-h-12">{product.shortDescription}</p>
              <div className="grid grid-cols-2 gap-2 text-sm mb-4"><span>Lãi suất: <b>{product.annualRate}%/năm</b></span><span>Kỳ hạn: <b>{product.termMonths} tháng</b></span><span>Tối thiểu: <b>{formatMoney(product.minAmount)}</b></span><span>Tối đa: <b>{formatMoney(product.maxAmount)}</b></span></div>
              <div className="flex gap-2"><Link to={`/products/${product.id}`} className="flex-1"><Button block>Chi tiết</Button></Link><Link to={`/investment/${product.id}`} className="flex-1"><Button block type="primary">Đầu tư</Button></Link></div>
            </Card>
          </Col>)}
        </Row>
      )}
    </div>
  );
}
