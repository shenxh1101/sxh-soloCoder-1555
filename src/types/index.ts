export type ClothingType = '西装' | '大衣' | '羽绒服' | '裙装' | '衬衫';

export type OrderStatus = 'received' | 'washing' | 'ironing' | 'inspecting' | 'ready' | 'completed';

export interface Order {
  id: string;
  customerPhone: string;
  clothingType: ClothingType;
  price: number;
  status: OrderStatus;
  receivedDate: string;
  pickupDate: string;
  completedDate?: string;
  isPickedUp: boolean;
}

export interface MonthlyStats {
  totalOrders: number;
  totalRevenue: number;
  clothingTypeCounts: Record<ClothingType, number>;
  statusCounts: Record<OrderStatus, number>;
}

export const CLOTHING_PRICES: Record<ClothingType, number> = {
  '西装': 35,
  '大衣': 50,
  '羽绒服': 45,
  '裙装': 25,
  '衬衫': 15,
};

export const CLOTHING_TYPES: ClothingType[] = ['西装', '大衣', '羽绒服', '裙装', '衬衫'];

export const STATUS_LABELS: Record<OrderStatus, string> = {
  received: '收衣',
  washing: '洗涤',
  ironing: '熨烫',
  inspecting: '质检',
  ready: '待取',
  completed: '已完成',
};

export const STATUS_FLOW: OrderStatus[] = ['received', 'washing', 'ironing', 'inspecting', 'ready', 'completed'];

export const STATUS_COLORS: Record<OrderStatus, string> = {
  received: 'bg-slate-100 text-slate-700 border-slate-200',
  washing: 'bg-blue-100 text-blue-700 border-blue-200',
  ironing: 'bg-amber-100 text-amber-700 border-amber-200',
  inspecting: 'bg-purple-100 text-purple-700 border-purple-200',
  ready: 'bg-green-100 text-green-700 border-green-200',
  completed: 'bg-gray-100 text-gray-500 border-gray-200',
};
