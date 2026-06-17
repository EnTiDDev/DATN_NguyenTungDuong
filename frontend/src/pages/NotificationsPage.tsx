import { Button, Card, Empty, List, Tag, message } from 'antd';
import { useEffect, useState } from 'react';
import { PageHeader } from '../components/common/PageHeader';
import { notificationService } from '../services/notification.service';
import { NotificationItem } from '../types';
import { formatDate } from '../utils/format';

export default function NotificationsPage() {
  const [items, setItems] = useState<NotificationItem[]>([]);
  const load = () => notificationService.list().then(setItems);
  useEffect(() => { load(); }, []);
  const readAll = async () => { await notificationService.readAll(); message.success('Đã đánh dấu đọc tất cả'); load(); };
  return (
    <div>
      <PageHeader title="Trung tâm thông báo" subtitle="Nhận thông báo hệ thống, giao dịch và khoản đầu tư." />
      <Card extra={<Button onClick={readAll}>Đọc tất cả</Button>}>
        {items.length === 0 ? <Empty description="Chưa có thông báo" /> : <List dataSource={items} renderItem={item => <List.Item actions={[<Button size="small" onClick={async () => { await notificationService.read(item.id); load(); }}>Đã đọc</Button>, <Button danger size="small" onClick={async () => { await notificationService.remove(item.id); load(); }}>Xóa</Button>]}><List.Item.Meta title={<span>{item.title} {!item.isRead && <Tag color="blue">Mới</Tag>}</span>} description={`${item.message} - ${formatDate(item.createdAt)}`} /></List.Item>} />}
      </Card>
    </div>
  );
}
