import { useState, useMemo } from 'react';
import { useOrderStore } from '@/store/useOrderStore';
import StatCard from '@/components/StatCard';
import { CLOTHING_TYPES, CLOTHING_PRICES, STATUS_FLOW, STATUS_LABELS } from '@/types';
import { BarChart3, TrendingUp, Shirt, ChevronLeft, ChevronRight } from 'lucide-react';

export default function Statistics() {
  const getMonthlyStats = useOrderStore((state) => state.getMonthlyStats);

  const now = new Date();
  const [year, setYear] = useState(now.getFullYear());
  const [month, setMonth] = useState(now.getMonth());

  const stats = useMemo(() => getMonthlyStats(year, month), [getMonthlyStats, year, month]);

  const goToPrevMonth = () => {
    if (month === 0) {
      setYear((y) => y - 1);
      setMonth(11);
    } else {
      setMonth((m) => m - 1);
    }
  };

  const goToNextMonth = () => {
    if (month === 11) {
      setYear((y) => y + 1);
      setMonth(0);
    } else {
      setMonth((m) => m + 1);
    }
  };

  const goToCurrentMonth = () => {
    setYear(now.getFullYear());
    setMonth(now.getMonth());
  };

  const isCurrentMonth = year === now.getFullYear() && month === now.getMonth();

  const maxTypeCount = Math.max(1, ...CLOTHING_TYPES.map((t) => stats.clothingTypeCounts[t]));

  const monthNames = [
    '一月', '二月', '三月', '四月', '五月', '六月',
    '七月', '八月', '九月', '十月', '十一月', '十二月',
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">月度统计</h1>
          <p className="text-gray-500 mt-1">查看收衣量和营收统计</p>
        </div>

        <div className="flex items-center gap-2 bg-white rounded-xl p-1.5 shadow-sm border border-gray-100">
          <button
            onClick={goToPrevMonth}
            className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
          >
            <ChevronLeft className="w-5 h-5 text-gray-600" />
          </button>
          <button
            onClick={goToCurrentMonth}
            className={`px-4 py-1.5 rounded-lg font-medium text-sm transition-colors ${
              isCurrentMonth ? 'bg-blue-600 text-white' : 'text-gray-700 hover:bg-gray-100'
            }`}
          >
            {year}年{monthNames[month]}
          </button>
          <button
            onClick={goToNextMonth}
            className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
          >
            <ChevronRight className="w-5 h-5 text-gray-600" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-8">
        <StatCard
          title={`${monthNames[month]}收衣总数`}
          value={stats.totalOrders}
          icon={Shirt}
          gradient="from-blue-500 to-blue-700"
          subtitle="件衣物"
        />
        <StatCard
          title={`${monthNames[month]}总营收`}
          value={`¥${stats.totalRevenue}`}
          icon={TrendingUp}
          gradient="from-emerald-500 to-emerald-700"
          subtitle="累计收入"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center gap-2 mb-6">
            <BarChart3 className="w-5 h-5 text-blue-600" />
            <h2 className="text-lg font-semibold text-gray-800">衣物类型分布</h2>
          </div>
          <div className="space-y-5">
            {CLOTHING_TYPES.map((type) => {
              const count = stats.clothingTypeCounts[type];
              const revenue = count * CLOTHING_PRICES[type];
              const percentage = (count / maxTypeCount) * 100;
              return (
                <div key={type}>
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-gray-700">{type}</span>
                      <span className="text-sm text-gray-400">¥{CLOTHING_PRICES[type]}/件</span>
                    </div>
                    <div className="text-right">
                      <span className="font-semibold text-gray-800">{count} 件</span>
                      <span className="text-sm text-gray-400 ml-3">¥{revenue}</span>
                    </div>
                  </div>
                  <div className="h-3 bg-gray-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-blue-500 to-blue-600 rounded-full transition-all duration-500"
                      style={{ width: `${percentage}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center gap-2 mb-6">
            <BarChart3 className="w-5 h-5 text-purple-600" />
            <h2 className="text-lg font-semibold text-gray-800">订单状态统计</h2>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {STATUS_FLOW.map((status) => {
              const count = stats.statusCounts[status];
              const statusColors: Record<string, string> = {
                received: 'from-slate-400 to-slate-600',
                washing: 'from-blue-400 to-blue-600',
                ironing: 'from-amber-400 to-amber-600',
                inspecting: 'from-purple-400 to-purple-600',
                ready: 'from-green-400 to-green-600',
                completed: 'from-gray-400 to-gray-600',
              };
              return (
                <div
                  key={status}
                  className="p-4 bg-gray-50 rounded-xl border border-gray-100"
                >
                  <div className="flex items-center justify-between items-center">
                    <span className="text-sm text-gray-500">{STATUS_LABELS[status]}</span>
                    <div
                      className={`w-8 h-8 rounded-lg bg-gradient-to-br ${statusColors[status]} flex items-center justify-center shadow-sm`}
                    >
                      <span className="text-white text-xs font-bold">{count}</span>
                    </div>
                  </div>
                  <p className="text-2xl font-bold text-gray-800 mt-2">{count}</p>
                  <p className="text-xs text-gray-400">
                    {stats.totalOrders > 0
                      ? `${((count / stats.totalOrders) * 100).toFixed(0)}%`
                      : '0%'}
                  </p>
                </div>
              );
            })}
          </div>

          {stats.totalOrders === 0 && (
            <div className="mt-6 p-8 text-center">
            <p className="text-gray-400">本月暂无数据</p>
            </div>
          )}
        </div>
      </div>

      {stats.totalOrders > 0 && (
        <div className="mt-8 bg-gradient-to-r from-blue-50 to-blue-100 rounded-2xl p-6 border border-blue-200">
          <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-blue-600">本月平均客单价</p>
            <p className="text-3xl font-bold text-blue-800 mt-1">
              ¥{stats.totalOrders > 0 ? (stats.totalRevenue / stats.totalOrders).toFixed(2) : '0.00'}
            </p>
          </div>
          <div className="text-right">
            <p className="text-sm text-blue-600">预计营收</p>
            <p className="text-lg font-semibold text-blue-800 mt-1">
              共 {stats.totalOrders} 件衣物
            </p>
          </div>
          </div>
        </div>
      )}
    </div>
  );
}
