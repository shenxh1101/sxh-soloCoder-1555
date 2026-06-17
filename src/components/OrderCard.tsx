import { Order, STATUS_FLOW, STATUS_LABELS } from '@/types';
import { useOrderStore } from '@/store/useOrderStore';
import StatusBadge from './StatusBadge';
import { formatDateCN, isOverdue } from '@/utils/dateUtils';
import { Phone, Calendar, Tag, ArrowRight, Check } from 'lucide-react';

interface OrderCardProps {
  order: Order;
}

export default function OrderCard({ order }: OrderCardProps) {
  const advanceOrderStatus = useOrderStore((state) => state.advanceOrderStatus);
  const markAsPickedUp = useOrderStore((state) => state.markAsPickedUp);

  const overdue = !order.isPickedUp && order.status !== 'completed' && isOverdue(order.pickupDate);
  const currentIndex = STATUS_FLOW.indexOf(order.status);
  const nextStatus = currentIndex < STATUS_FLOW.length - 1 ? STATUS_FLOW[currentIndex + 1] : null;

  const handleAdvance = () => {
    if (nextStatus) {
      advanceOrderStatus(order.id);
    }
  };

  const handlePickup = () => {
    markAsPickedUp(order.id);
  };

  return (
    <div
      className={`bg-white rounded-xl p-5 shadow-sm border transition-all duration-300 hover:shadow-md ${
        overdue ? 'border-red-300 bg-red-50/50' : 'border-gray-100'
      }`}
    >
      <div className="flex items-start justify-between mb-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-lg font-mono font-bold text-gray-800">#{order.id}</span>
            {overdue && (
              <span className="inline-flex items-center gap-1 px-2 py-0.5 text-xs font-medium text-red-600 bg-red-100 rounded-full">
                逾期未取
              </span>
            )}
          </div>
          <StatusBadge status={order.status} />
        </div>
        <div className="text-right">
          <p className="text-2xl font-bold text-blue-700">¥{order.price}</p>
          <p className="text-xs text-gray-400">{order.clothingType}</p>
        </div>
      </div>

      <div className="space-y-2 text-sm mb-4">
        <div className="flex items-center gap-2 text-gray-600">
          <Phone className="w-4 h-4 text-gray-400" />
          <span>{order.customerPhone}</span>
        </div>
        <div className="flex items-center gap-2 text-gray-600">
          <Calendar className="w-4 h-4 text-gray-400" />
          <span>收衣：{formatDateCN(order.receivedDate)}</span>
        </div>
        <div className={`flex items-center gap-2 ${overdue ? 'text-red-600 font-medium' : 'text-gray-600'}`}>
          <Tag className={`w-4 h-4 ${overdue ? 'text-red-400' : 'text-gray-400'}`} />
          <span>取衣：{formatDateCN(order.pickupDate)}</span>
        </div>
      </div>

      {order.status !== 'completed' && (
        <div className="border-t border-gray-100 pt-4">
          {order.status === 'ready' ? (
            <button
              onClick={handlePickup}
              className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-green-500 to-emerald-600 text-white py-2.5 px-4 rounded-lg font-medium hover:from-green-600 hover:to-emerald-700 transition-all duration-200 shadow-sm hover:shadow"
            >
              <Check className="w-4 h-4" />
              确认客户已取衣
            </button>
          ) : nextStatus ? (
            <button
              onClick={handleAdvance}
              className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-blue-600 to-blue-700 text-white py-2.5 px-4 rounded-lg font-medium hover:from-blue-700 hover:to-blue-800 transition-all duration-200 shadow-sm hover:shadow"
            >
              <span>推进到「{STATUS_LABELS[nextStatus]}」</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          ) : null}
        </div>
      )}

      {order.status === 'completed' && (
        <div className="border-t border-gray-100 pt-4">
          <p className="text-center text-sm text-gray-400 flex items-center justify-center gap-1">
            <Check className="w-4 h-4 text-green-500" />
            已完成取衣 · {order.completedDate ? formatDateCN(order.completedDate) : ''}
          </p>
        </div>
      )}
    </div>
  );
}
