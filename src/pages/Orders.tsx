import { useState, useMemo } from 'react';
import { useOrderStore } from '@/store/useOrderStore';
import OrderCard from '@/components/OrderCard';
import StatusBadge from '@/components/StatusBadge';
import { OrderStatus, STATUS_FLOW, STATUS_LABELS } from '@/types';
import { isOverdue } from '@/utils/dateUtils';
import { Filter, Search, AlertCircle } from 'lucide-react';

type FilterStatus = 'all' | 'overdue' | OrderStatus;

export default function Orders() {
  const orders = useOrderStore((state) => state.orders);
  const [filterStatus, setFilterStatus] = useState<FilterStatus>('all');
  const [searchText, setSearchText] = useState('');

  const filteredOrders = useMemo(() => {
    return orders.filter((order) => {
      if (searchText) {
        const search = searchText.toLowerCase();
        if (
          !order.id.toLowerCase().includes(search) &&
          !order.customerPhone.includes(search) &&
          !order.clothingType.includes(search)
        ) {
          return false;
        }
      }

      if (filterStatus === 'all') return true;
      if (filterStatus === 'overdue') {
        return !order.isPickedUp && order.status !== 'completed' && isOverdue(order.pickupDate);
      }
      return order.status === filterStatus;
    });
  }, [orders, filterStatus, searchText]);

  const overdueCount = orders.filter(
    (o) => !o.isPickedUp && o.status !== 'completed' && isOverdue(o.pickupDate)
  ).length;

  const filterOptions: { value: FilterStatus; label: string; count: number }[] = [
    { value: 'all', label: '全部', count: orders.length },
    {
      value: 'overdue',
      label: '逾期未取',
      count: overdueCount,
    },
    ...STATUS_FLOW.map((status) => ({
      value: status as FilterStatus,
      label: STATUS_LABELS[status],
      count: orders.filter((o) => o.status === status).length,
    })),
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">订单管理</h1>
          <p className="text-gray-500 mt-1">查看和管理所有洗衣订单</p>
        </div>
      </div>

      <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 mb-6">
        <div className="flex flex-col lg:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              placeholder="搜索订单编号、手机号或衣物类型..."
              className="w-full pl-12 pr-4 py-3 rounded-xl border-2 border-gray-200 focus:outline-none focus:border-blue-500 focus:bg-blue-50/30 transition-all duration-200"
            />
          </div>
        </div>

        <div className="mt-4 flex items-center gap-2">
          <Filter className="w-4 h-4 text-gray-400" />
          <div className="flex flex-wrap gap-2">
            {filterOptions.map((option) => (
              <button
                key={option.value}
                onClick={() => setFilterStatus(option.value)}
                className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all duration-200 flex items-center gap-1.5 ${
                  filterStatus === option.value
                    ? option.value === 'overdue' && option.count > 0
                      ? 'bg-red-100 text-red-700 ring-2 ring-red-300'
                      : 'bg-blue-100 text-blue-700 ring-2 ring-blue-300'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {option.value === 'overdue' && option.count > 0 && (
                  <AlertCircle className="w-3.5 h-3.5" />
                )}
                {option.label}
                <span
                  className={`px-1.5 py-0.5 rounded-full text-xs ${
                    filterStatus === option.value ? 'bg-white/50' : 'bg-white'
                  }`}
                >
                  {option.count}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {filteredOrders.length === 0 ? (
        <div className="bg-white rounded-2xl p-16 text-center shadow-sm border border-gray-100">
          <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Search className="w-8 h-8 text-gray-300" />
          </div>
          <h3 className="text-lg font-semibold text-gray-700">暂无订单</h3>
          <p className="text-gray-400 mt-1">
            {searchText ? '没有找到匹配的订单，请尝试其他关键词' : '还没有任何订单，开始收衣登记吧'}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
          {filteredOrders.map((order) => (
            <div key={order.id} className="animate-[fadeIn_0.3s_ease-out]">
              <OrderCard order={order} />
              {order.status === 'ready' && (
                <div className="mt-2 flex justify-center">
                  <StatusBadge status={order.status} size="sm" />
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}
