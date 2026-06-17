export interface ApiResponse<T> { success: boolean; message: string; data: T; meta?: Meta; errors?: unknown }
export interface Meta { page: number; limit: number; total: number; totalPages: number }
export interface RoleMap { role?: { name: string }; name?: string }
export interface User { id: number; fullName: string; email: string; phone: string; address?: string; avatarUrl?: string; status: string; twoFactorEnabled?: boolean; roles: string[] | RoleMap[]; wallet?: Wallet }
export interface Wallet { id: number; availableBalance: number; lockedBalance: number; currency: string }
export interface WalletSummary { wallet: Wallet; totalAsset: number; totalInvested: number; expectedProfit: number }
export interface Category { id: number; name: string; code: string; description?: string }
export interface Product { id: number; name: string; code: string; categoryId: number; category?: Category; shortDescription: string; detailDescription: string; annualRate: number; termMonths: number; minAmount: number; maxAmount: number; imageUrl?: string; riskLevel: 'LOW'|'MEDIUM'|'HIGH'; status: string }
export interface Transaction { id: number; code: string; type: string; amount: number; balanceBefore: number; balanceAfter: number; status: string; content?: string; createdAt: string; qrDataUrl?: string; user?: User }
export interface Investment { id: number; code: string; amount: number; annualRate: number; expectedProfit: number; startDate: string; endDate: string; status: string; product: Product; user?: User }
export interface NotificationItem { id: number; title: string; message: string; type: string; isRead: boolean; createdAt: string }
