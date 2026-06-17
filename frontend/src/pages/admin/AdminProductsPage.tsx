import { Button, Card, Form, Input, InputNumber, Modal, Select, Space, Table, Tag, message } from 'antd';
import { useEffect, useState } from 'react';
import { PageHeader } from '../../components/common/PageHeader';
import { productService } from '../../services/product.service';
import { Product, Category } from '../../types';
import { formatMoney, riskText } from '../../utils/format';

const riskOptions = [{ value: 'LOW', label: 'Thấp' }, { value: 'MEDIUM', label: 'Trung bình' }, { value: 'HIGH', label: 'Cao' }];

export default function AdminProductsPage() {
  const [items, setItems] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<Product | null>(null);
  const [form] = Form.useForm();
  const load = () => productService.list({ limit: 100 }).then(res => { setItems(res.data.items); setCategories(res.data.categories); });
  useEffect(() => { load(); }, []);
  const showCreate = () => { setEditing(null); form.resetFields(); setOpen(true); };
  const showEdit = (p: Product) => { setEditing(p); form.setFieldsValue(p); setOpen(true); };
  const save = async (values: any) => { editing ? await productService.update(editing.id, values) : await productService.create(values); message.success('Đã lưu sản phẩm'); setOpen(false); load(); };
  const remove = async (p: Product) => { await productService.remove(p.id); message.success('Đã xóa sản phẩm'); load(); };
  return (
    <div><PageHeader title="Quản lý sản phẩm tài chính" subtitle="CRUD sản phẩm, danh mục, lãi suất, kỳ hạn và rủi ro." /><Card className="mb-4" extra={<Button type="primary" onClick={showCreate}>Thêm sản phẩm</Button>}><Table rowKey="id" dataSource={items} columns={[{ title: 'Tên', dataIndex: 'name' }, { title: 'Mã', dataIndex: 'code' }, { title: 'Danh mục', render: (_, r) => r.category?.name }, { title: 'Lãi suất', render: (_, r) => `${r.annualRate}%` }, { title: 'Min', dataIndex: 'minAmount', render: formatMoney }, { title: 'Rủi ro', dataIndex: 'riskLevel', render: (v: string) => <Tag>{riskText[v]}</Tag> }, { title: 'Thao tác', render: (_, r) => <Space><Button onClick={() => showEdit(r)}>Sửa</Button><Button danger onClick={() => remove(r)}>Xóa</Button></Space> }]} /></Card>
      <Modal open={open} onCancel={() => setOpen(false)} onOk={() => form.submit()} title={editing ? 'Sửa sản phẩm' : 'Thêm sản phẩm'} width={820}>
        <Form form={form} layout="vertical" onFinish={save} initialValues={{ riskLevel: 'LOW', status: 'ACTIVE' }}>
          <div className="grid md:grid-cols-2 gap-4"><Form.Item name="name" label="Tên" rules={[{ required: true }]}><Input /></Form.Item><Form.Item name="code" label="Mã" rules={[{ required: true }]}><Input /></Form.Item></div>
          <div className="grid md:grid-cols-3 gap-4"><Form.Item name="categoryId" label="Danh mục" rules={[{ required: true }]}><Select options={categories.map(c => ({ value: c.id, label: c.name }))} /></Form.Item><Form.Item name="annualRate" label="Lãi suất năm" rules={[{ required: true }]}><InputNumber className="w-full" /></Form.Item><Form.Item name="termMonths" label="Kỳ hạn tháng" rules={[{ required: true }]}><InputNumber className="w-full" /></Form.Item></div>
          <div className="grid md:grid-cols-3 gap-4"><Form.Item name="minAmount" label="Số tiền tối thiểu" rules={[{ required: true }]}><InputNumber className="w-full" /></Form.Item><Form.Item name="maxAmount" label="Số tiền tối đa" rules={[{ required: true }]}><InputNumber className="w-full" /></Form.Item><Form.Item name="riskLevel" label="Rủi ro"><Select options={riskOptions} /></Form.Item></div>
          <Form.Item name="shortDescription" label="Mô tả ngắn" rules={[{ required: true }]}><Input /></Form.Item><Form.Item name="detailDescription" label="Mô tả chi tiết" rules={[{ required: true }]}><Input.TextArea rows={4} /></Form.Item><Form.Item name="imageUrl" label="Ảnh"><Input /></Form.Item>
        </Form>
      </Modal>
    </div>
  );
}
