import { Bar, Doughnut, Line } from 'react-chartjs-2';

const months = ['T1','T2','T3','T4','T5','T6','T7','T8','T9','T10','T11','T12'];

export function AssetLineChart({ data = [12, 18, 24, 36, 48, 55, 70, 80, 95, 120, 140, 155] }: { data?: number[] }) {
  return <Line data={{ labels: months, datasets: [{ label: 'Tài sản', data, tension: .4 }] }} options={{ responsive: true, plugins: { legend: { display: false } } }} />;
}

export function RevenueBarChart({ data = [8, 12, 16, 20, 28, 30, 36, 48, 54, 62, 75, 90] }: { data?: number[] }) {
  return <Bar data={{ labels: months, datasets: [{ label: 'Doanh thu mô phỏng', data }] }} options={{ responsive: true, plugins: { legend: { display: false } } }} />;
}

export function TransactionDoughnutChart({ data = [12, 4, 8, 3] }: { data?: number[] }) {
  return <Doughnut data={{ labels: ['Nạp', 'Rút', 'Đầu tư', 'Lãi'], datasets: [{ data }] }} options={{ responsive: true }} />;
}
