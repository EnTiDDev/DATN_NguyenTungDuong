import { Button, Card, Col, Row, Typography } from 'antd';
import { ArrowRightOutlined, SafetyCertificateOutlined, WalletOutlined, FundProjectionScreenOutlined } from '@ant-design/icons';
import { Link } from 'react-router-dom';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-slate-50">
      <section className="gradient-bg text-white px-6 py-8 md:py-20">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-10 items-center">
          <div>
            <div className="inline-flex items-center gap-3 mb-8"><span className="app-logo">E</span><b>EASY INVEST</b></div>
            <Typography.Title className="hero-title" style={{ color: 'white', marginBottom: 24 }}>Đầu tư thông minh, quản lý tài chính dễ dàng</Typography.Title>
            <p className="text-blue-100 text-lg mb-8 max-w-xl">Website mô phỏng sản phẩm và dịch vụ tài chính trực tuyến với ví điện tử, chuyển tiền, đầu tư, lợi nhuận dự kiến và dashboard admin.</p>
            <div className="flex gap-3 flex-wrap">
              <Link to="/login"><Button type="primary" size="large" icon={<ArrowRightOutlined />}>Đăng nhập demo</Button></Link>
              <Link to="/register"><Button size="large">Tạo tài khoản</Button></Link>
            </div>
          </div>
          <div className="mobile-finance-card p-6 text-slate-900">
            <div className="flex justify-between items-center mb-6"><b>Ví EASY INVEST</b><span className="text-purple-600">USDT/VND</span></div>
            <div className="rounded-3xl bg-gradient-to-r from-blue-600 to-violet-600 text-white p-6 mb-4">
              <div className="opacity-80">Tổng tài sản</div>
              <div className="text-4xl font-black mt-2">126.500.000đ</div>
              <div className="mt-4 text-emerald-200">+12.8% lợi nhuận dự kiến</div>
            </div>
            <Row gutter={[16,16]}>
              {['Nạp tiền','Rút tiền','Chuyển tiền','Đầu tư'].map(item => <Col span={12} key={item}><div className="rounded-2xl bg-white p-4 text-center shadow-sm font-semibold">{item}</div></Col>)}
            </Row>
          </div>
        </div>
      </section>
      <section className="max-w-7xl mx-auto px-6 py-14">
        <Row gutter={[24,24]}>
          <Col xs={24} md={8}><Card><WalletOutlined className="text-4xl text-blue-600" /><h3>Ví điện tử mô phỏng</h3><p>Nạp tiền QR, rút tiền, chuyển tiền bằng email hoặc số điện thoại.</p></Card></Col>
          <Col xs={24} md={8}><Card><FundProjectionScreenOutlined className="text-4xl text-violet-600" /><h3>Sản phẩm tài chính</h3><p>Tiết kiệm, quỹ, đầu tư, bảo hiểm, staking mô phỏng.</p></Card></Col>
          <Col xs={24} md={8}><Card><SafetyCertificateOutlined className="text-4xl text-emerald-600" /><h3>Quản trị đầy đủ</h3><p>Admin quản lý user, sản phẩm, giao dịch, khoản đầu tư, báo cáo.</p></Card></Col>
        </Row>
      </section>
    </div>
  );
}
