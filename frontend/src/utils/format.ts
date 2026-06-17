export const formatMoney = (value?: number | string) => Number(value || 0).toLocaleString('vi-VN', { style: 'currency', currency: 'VND' });
export const formatDate = (value?: string) => value ? new Date(value).toLocaleDateString('vi-VN') : '';
export const riskText: Record<string,string> = { LOW: 'Thấp', MEDIUM: 'Trung bình', HIGH: 'Cao' };
export const statusText: Record<string,string> = { ACTIVE: 'Đang hoạt động', COMPLETED: 'Hoàn tất', CANCELLED: 'Đã hủy', PENDING: 'Chờ duyệt', SUCCESS: 'Thành công', FAILED: 'Thất bại', LOCKED: 'Đã khóa', DELETED: 'Đã xóa', HIDDEN: 'Đã ẩn' };
