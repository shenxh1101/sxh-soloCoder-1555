import { Link } from 'react-router-dom';
import { useOrderStore } from '@/store/useOrderStore';
import StatCard from '@/components/StatCard';
import { STATUS_FLOW, STATUS_LABELS } from '@/types';
import {
  Shirt,
  ClipboardList,
  ListOrdered,
  ScanLine,
  Bell,
  Package,
  Clock,
  AlertTriangle,
  ArrowRight,
} from 'lucide-react';

export default function Dashboard() {
  const todayCount = useOrderStore((state) => state.getTodayOrdersCount());
  const readyCount = useOrderStore((state) => state.getReadyCount());
  const overdueCount = useOrderStore((state) => state.getOverdueCount());
  const orders = useOrderStore((state) => state.orders);
  const getOrdersByStatus = useOrderStore((state) => state.getOrdersByStatus);

  const totalOrders = orders.length;

  const statusCounts = STATUS_FLOW.slice(0, 5).map((status) => ({
    status,
    label: STATUS_LABELS[status],
    count: getOrdersByStatus(status).length,
  }));

  const maxCount = Math.max(1, ...statusCounts.map((s) => s.count));

  const quickActions = [
    {
      path: '/receive',
      label: '收衣登记',
      description: '录入新的洗衣订单',
      icon: ClipboardList,
      gradient: 'from-blue-500 to-blue-700',
    },
    {
      path: '/orders',
      label: '订单管理',
      description: '查看和更新订单状态',
      icon: ListOrdered,
      gradient: 'from-purple-500 to-purple-700',
    },
    {
      path: '/pickup',
      label: '扫码取衣',
      description: '查询并确认取衣',
      icon: ScanLine,
      gradient: 'from-green-500 to-green-700',
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-800">工作台</h1>
        <p className="text-gray-500 mt-1">
          欢迎使用洁衣坊管理系统，今天是
          {new Date().toLocaleDateString('zh-CN', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            weekday: 'long',
          })}
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
        <StatCard
          title="今日收衣"
          value={todayCount}
          icon={Shirt}
          gradient="from-blue-500 to-blue-700"
          subtitle="新增订单数"
        />
        <StatCard
          title="待取衣物"
          value={readyCount}
          icon={Package}
          gradient="from-green-500 to-green-700"
          subtitle="等待客户领取"
        />
        <StatCard
          title="逾期未取"
          value={overdueCount}
          icon={AlertTriangle}
          gradient="from-red-500 to-red-700"
          subtitle="需要电话提醒"
          highlight={overdueCount > 0}
        />
        <StatCard
          title="累计订单"
          value={totalOrders}
          icon={Clock}
          gradient="from-purple-500 to-purple-700"
          subtitle="历史订单总数"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        <div className="lg:col-span-2 bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-lg font-semibold text-gray-800">处理进度概览</h2>
            <Link
              to="/orders"
              className="text-sm text-blue-600 hover:text-blue-700 font-medium flex items-center gap-1"
            >
              查看全部 <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="space-y-4">
            {statusCounts.map((item) => (
              <div key={item.status}>
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-sm font-medium text-gray-700">{item.label}</span>
                  <span className="text-sm text-gray-500">{item.count} 件</span>
                </div>
                <div className="h-3 bg-gray-100 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-blue-500 to-blue-600 rounded-full transition-all duration-500"
                    style={{ width: `${(item.count / maxCount) * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <h2 className="text-lg font-semibold text-gray-800 mb-5 flex items-center gap-2">
            <Bell className="w-5 h-5 text-blue-600" />
            快捷操作
          </h2>
          <div className="space-y-3">
            {quickActions.map((action) => {
              const Icon = action.icon;
              return (
                <Link
                  key={action.path}
                  to={action.path}
                  className="flex items-center gap-4 p-4 rounded-xl border border-gray-100 hover:border-blue-200 hover:bg-blue-50/50 transition-all duration-200 group"
                >
                  <div
                    className={`w-11 h-11 rounded-xl bg-gradient-to-br ${action.gradient} flex items-center justify-center shadow-md group-hover:scale-105 transition-transform duration-200`}
                  >
                    <Icon className="w-5 h-5 text-white" />
                  </div>
                  <div className="flex-1">
                    <p className="font-semibold text-gray-800">{action.label}</p>
                    <p className="text-xs text-gray-400">{action.description}</p>
                  </div>
                  <ArrowRight className="w-4 h-4 text-gray-300 group-hover:text-blue-500 transition-colors" />
                </Link>
              );
            })}
          </div>
        </div>
      </div>

      {overdueCount > 0 && (
        <div className="bg-red-50 border-2 border-red-200 rounded-2xl p-6 mb-8">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-red-100 flex items-center justify-center flex-shrink-0">
              <AlertTriangle className="w-6 h-6 text-red-600" />
            </div>
            <div className="flex-1">
              <h3 className="font-semibold text-red-800 text-lg">
                有 {overdueCount} 件衣物逾期未取
              </h3>
              <p className="text-red-600 mt-1">请及时联系客户催取，避免衣物积压</p>
              <Link
                to="/orders"
                className="inline-flex items-center gap-1 mt-3 text-sm font-medium text-red-700 hover:text-red-800 underline"
              >
                查看逾期订单 <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
