import { Card, Statistic } from 'antd';
import { ReactNode } from 'react';

export function StatCard({ title, value, prefix, suffix, icon }: { title: string; value: number | string; prefix?: ReactNode; suffix?: string; icon?: ReactNode }) {
  return (
    <Card className="stat-card">
      <div className="flex items-center justify-between gap-4">
        <Statistic title={title} value={value} prefix={prefix} suffix={suffix} />
        <div className="text-3xl text-blue-600">{icon}</div>
      </div>
    </Card>
  );
}
