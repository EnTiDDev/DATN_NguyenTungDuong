import { Card, List, Tag } from 'antd';
import { PageHeader } from '../../components/common/PageHeader';

export default function AdminNotificationsPage() {
  const items = [
    { title: 'Thông báo hệ thống', message: 'Chức năng quản lý thông báo admin đã sẵn sàng để mở rộng gửi tới người dùng.' },
    { title: 'Giao dịch chờ duyệt', message: 'Admin có thể duyệt hoặc từ chối tại màn Quản lý giao dịch.' },
    { title: 'Khoản đầu tư đáo hạn', message: 'Admin có thể bấm Hoàn tất để mô phỏng trả gốc và lãi.' }
  ];
  return <div><PageHeader title="Quản lý thông báo" subtitle="Theo dõi các thông báo hệ thống và kịch bản gửi thông báo." /><Card><List dataSource={items} renderItem={item => <List.Item><List.Item.Meta title={<span>{item.title} <Tag color="purple">ADMIN</Tag></span>} description={item.message} /></List.Item>} /></Card></div>;
}
