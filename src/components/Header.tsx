import { Link, useLocation } from 'react-router-dom';
import { Shirt, ClipboardList, ListOrdered, ScanLine, BarChart3 } from 'lucide-react';

const navItems = [
  { path: '/', label: '首页', icon: Shirt },
  { path: '/receive', label: '收衣登记', icon: ClipboardList },
  { path: '/orders', label: '订单管理', icon: ListOrdered },
  { path: '/pickup', label: '扫码取衣', icon: ScanLine },
  { path: '/statistics', label: '月度统计', icon: BarChart3 },
];

export default function Header() {
  const location = useLocation();

  return (
    <header className="bg-gradient-to-r from-blue-800 to-blue-900 text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center backdrop-blur-sm">
              <Shirt className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-lg font-bold tracking-wide">洁衣坊干洗店</h1>
              <p className="text-xs text-blue-200">衣物收发管理系统</p>
            </div>
          </div>
          <nav className="hidden md:flex items-center gap-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                    isActive
                      ? 'bg-white/20 text-white shadow-inner'
                      : 'text-blue-100 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>
        <nav className="md:hidden flex items-center gap-1 pb-3 overflow-x-auto -mx-4 px-4">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex-shrink-0 flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-200 ${
                  isActive
                    ? 'bg-white/20 text-white shadow-inner'
                    : 'text-blue-100 hover:bg-white/10 hover:text-white'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                {item.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
