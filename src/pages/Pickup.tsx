import { useState } from 'react';
import { useOrderStore } from '@/store/useOrderStore';
import StatusBadge from '@/components/StatusBadge';
import { Order } from '@/types';
import { formatDateCN, isOverdue } from '@/utils/dateUtils';
import {
  ScanLine,
  Search,
  Phone,
  Calendar,
  Tag,
  CheckCircle2,
  AlertTriangle,
  X,
  Check,
} from 'lucide-react';

export default function Pickup() {
  const getOrderById = useOrderStore((state) => state.getOrderById);
  const markAsPickedUp = useOrderStore((state) => state.markAsPickedUp);

  const [searchId, setSearchId] = useState('');
  const [order, setOrder] = useState<Order | null>(null);
  const [notFound, setNotFound] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchId.trim()) return;

    const found = getOrderById(searchId.trim());
    if (found) {
      setOrder(found);
      setNotFound(false);
    } else {
      setOrder(null);
      setNotFound(true);
    }
  };

  const handleConfirmPickup = () => {
    if (order) {
      markAsPickedUp(order.id);
      setOrder({ ...order, status: 'completed', isPickedUp: true });
      setShowConfirm(false);
    }
  };

  const handleReset = () => {
    setSearchId('');
    setOrder(null);
    setNotFound(false);
    setShowConfirm(false);
  };

  const overdue = order && !order.isPickedUp && order.status !== 'completed' && isOverdue(order.pickupDate);

  const getLocationText = (status: Order['status']) => {
    const locations: Record<Order['status'], string> = {
      received: '收衣区，待送入洗涤',
      washing: '洗涤车间，正在清洗中',
      ironing: '熨烫区，正在熨烫处理',
      inspecting: '质检区，正在检查质量',
      ready: '取衣区，已整理完毕待取',
      completed: '已完成，客户已取走',
    };
    return locations[status];
  };

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-800">扫码取衣</h1>
        <p className="text-gray-500 mt-1">输入取衣编号查询订单详情</p>
      </div>

      {!order && (
        <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
          <div className="flex justify-center mb-6">
            <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-blue-700 rounded-2xl flex items-center justify-center shadow-lg">
              <ScanLine className="w-10 h-10 text-white" />
            </div>
          </div>

          <form onSubmit={handleSearch}>
            <div className="relative">
              <input
                type="text"
                value={searchId}
                onChange={(e) => {
                  setSearchId(e.target.value);
                  setNotFound(false);
                }}
                placeholder="请输入或扫描取衣单上的编号"
                className="w-full pl-6 pr-32 py-5 rounded-2xl border-2 border-gray-200 text-xl focus:outline-none focus:border-blue-500 focus:bg-blue-50/30 transition-all duration-200"
              />
              <button
                type="submit"
                className="absolute right-2 top-1/2 -translate-y-1/2 inline-flex items-center gap-2 bg-gradient-to-r from-blue-600 to-blue-700 text-white py-3 px-6 rounded-xl font-medium hover:from-blue-700 hover:to-blue-800 transition-all duration-200"
              >
                <Search className="w-5 h-5" />
                查询
              </button>
            </div>
          </form>

          {notFound && (
            <div className="mt-6 p-4 bg-red-50 border border-red-200 rounded-xl flex items-center gap-3">
              <X className="w-5 h-5 text-red-500 flex-shrink-0" />
              <div>
                <p className="font-medium text-red-700">未找到该订单</p>
                <p className="text-sm text-red-600">请检查取衣编号是否正确</p>
              </div>
            </div>
          )}

          <p className="text-center text-sm text-gray-400 mt-6">
            取衣编号位于取衣单上方，格式如 2506171234
          </p>
        </div>
      )}

      {order && (
        <div className="space-y-6">
          <button
            onClick={handleReset}
            className="inline-flex items-center gap-1 text-blue-600 hover:text-blue-700 font-medium"
          >
            <X className="w-4 h-4" />
            重新查询
          </button>

          <div
            className={`bg-white rounded-2xl overflow-hidden shadow-sm border-2 ${
              order.status === 'completed'
                ? 'border-green-200'
                : overdue
                ? 'border-red-300'
                : 'border-gray-100'
            }`}
          >
            <div
              className={`px-6 py-5 ${
                order.status === 'completed'
                  ? 'bg-gradient-to-r from-green-50 to-green-100'
                  : overdue
                  ? 'bg-gradient-to-r from-red-50 to-red-100'
                  : 'bg-gradient-to-r from-blue-50 to-blue-100'
              }`}
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500">取衣编号</p>
                  <p className="text-3xl font-mono font-bold text-gray-800 mt-1">#{order.id}</p>
                </div>
                <StatusBadge status={order.status} />
              </div>
            </div>

            <div className="p-6 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-xl">
                  <Tag className="w-5 h-5 text-gray-400" />
                  <div>
                    <p className="text-xs text-gray-400">衣物类型</p>
                    <p className="font-semibold text-gray-800">{order.clothingType}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-xl">
                  <Phone className="w-5 h-5 text-gray-400" />
                  <div>
                    <p className="text-xs text-gray-400">客户电话</p>
                    <p className="font-semibold text-gray-800">{order.customerPhone}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-xl">
                  <Calendar className="w-5 h-5 text-gray-400" />
                  <div>
                    <p className="text-xs text-gray-400">收衣日期</p>
                    <p className="font-semibold text-gray-800">{formatDateCN(order.receivedDate)}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-xl">
                  <Calendar className={`w-5 h-5 ${overdue ? 'text-red-400' : 'text-gray-400'}`} />
                  <div>
                    <p className="text-xs text-gray-400">取衣日期</p>
                    <p className={`font-semibold ${overdue ? 'text-red-600' : 'text-gray-800'}`}>
                      {formatDateCN(order.pickupDate)}
                    </p>
                  </div>
                </div>
              </div>

              <div className="p-5 bg-blue-50 rounded-xl">
                <p className="text-sm text-blue-600">当前位置</p>
                <p className="font-semibold text-blue-800 mt-1 text-lg">{getLocationText(order.status)}</p>
              </div>

              <div className="p-5 bg-gradient-to-r from-amber-50 to-orange-50 rounded-xl flex items-center justify-between">
                <div>
                  <p className="text-sm text-amber-700">应付金额</p>
                  <p className="text-4xl font-bold text-orange-600 mt-1">¥{order.price}</p>
                </div>
                {overdue && !order.isPickedUp && order.status !== 'completed' && (
                  <div className="text-right">
                    <div className="inline-flex items-center gap-1 px-3 py-1 bg-red-100 rounded-full">
                      <AlertTriangle className="w-4 h-4 text-red-500" />
                      <span className="text-sm font-medium text-red-600">已逾期</span>
                    </div>
                  </div>
                )}
              </div>

              {overdue && !order.isPickedUp && order.status !== 'completed' && (
                <div className="p-4 bg-red-50 border border-red-200 rounded-xl flex items-start gap-3">
                  <AlertTriangle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-medium text-red-700">此订单已逾期</p>
                    <p className="text-sm text-red-600">请联系客户 {order.customerPhone} 催取</p>
                  </div>
                </div>
              )}

              {order.status === 'completed' && (
                <div className="p-4 bg-green-50 border border-green-200 rounded-xl flex items-center gap-3">
                  <CheckCircle2 className="w-6 h-6 text-green-500 flex-shrink-0" />
                  <div>
                    <p className="font-medium text-green-700">订单已完成</p>
                    <p className="text-sm text-green-600">
                      客户已于 {order.completedDate && formatDateCN(order.completedDate)} 取走衣物
                    </p>
                  </div>
                </div>
              )}

              {order.status === 'ready' && !order.isPickedUp && (
                <button
                  onClick={() => setShowConfirm(true)}
                  className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-green-500 to-emerald-600 text-white py-4 px-6 rounded-xl font-semibold text-lg hover:from-green-600 hover:to-emerald-700 transition-all duration-200 shadow-lg hover:shadow-xl"
                >
                  <Check className="w-5 h-5" />
                  确认客户已取衣
                </button>
              )}

              {order.status !== 'ready' && order.status !== 'completed' && (
                <div className="p-4 bg-amber-50 border border-amber-200 rounded-xl text-center">
                  <p className="font-medium text-amber-700">衣物尚未处理完毕</p>
                  <p className="text-sm text-amber-600 mt-1">
                    当前状态：{order.status === 'received' && '收衣'}
                    {order.status === 'washing' && '洗涤中'}
                    {order.status === 'ironing' && '熨烫中'}
                    {order.status === 'inspecting' && '质检中'}
                    ，请稍后再来取衣
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {showConfirm && order && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl p-6 max-w-md w-full shadow-2xl">
            <h3 className="text-xl font-bold text-gray-800 mb-2">确认取衣</h3>
            <p className="text-gray-600 mb-6">
              请确认客户 #{order.id} 的{order.clothingType}已取走，并已收款 ¥{order.price}
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => setShowConfirm(false)}
                className="flex-1 py-3 px-4 rounded-xl border-2 border-gray-200 text-gray-700 font-medium hover:bg-gray-50 transition-all duration-200"
              >
                取消
              </button>
              <button
                onClick={handleConfirmPickup}
                className="flex-1 py-3 px-4 rounded-xl bg-gradient-to-r from-green-500 to-emerald-600 text-white font-medium hover:from-green-600 hover:to-emerald-700 transition-all duration-200"
              >
                确认完成
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
