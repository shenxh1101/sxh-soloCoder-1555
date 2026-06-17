import { Order } from '@/types';
import { formatDateCN } from '@/utils/dateUtils';
import { Printer } from 'lucide-react';

interface ReceiptProps {
  order: Order;
  onPrint?: () => void;
}

export default function Receipt({ order, onPrint }: ReceiptProps) {
  const handlePrint = () => {
    if (onPrint) {
      onPrint();
    } else {
      window.print();
    }
  };

  return (
    <div className="w-full">
      <div
        id="receipt-print-area"
        className="bg-white p-8 border-2 border-dashed border-gray-300 rounded-lg shadow-inner max-w-md mx-auto"
      >
        <div className="text-center mb-6">
          <h2 className="text-2xl font-bold text-gray-800">洁衣坊干洗店</h2>
          <p className="text-sm text-gray-500 mt-1">衣物取衣单</p>
        </div>

        <div className="space-y-1 mb-6">
          <div className="flex justify-between text-sm">
            <span className="text-gray-500">取衣编号</span>
            <span className="font-mono font-bold text-lg text-blue-700">#{order.id}</span>
          </div>
          <div className="h-16 mt-2 rounded bg-gray-50 flex items-center justify-center overflow-hidden">
            <div className="flex items-end gap-0.5 h-12">
              {order.id.split('').map((char, i) => (
                <div
                  key={i}
                  className="bg-gray-800"
                  style={{
                    width: `${2 + (parseInt(char) % 3)}px`,
                    height: `${30 + (parseInt(char) % 5) * 4}px`,
                  }}
                />
              ))}
            </div>
          </div>
          <p className="text-center text-xs text-gray-400 mt-1 font-mono tracking-wider">
            {order.id}
          </p>
        </div>

        <div className="space-y-3 text-sm border-t border-b border-gray-200 py-4 mb-4">
          <div className="flex justify-between">
            <span className="text-gray-500">衣物类型</span>
            <span className="font-medium text-gray-800">{order.clothingType}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-500">联系电话</span>
            <span className="font-medium text-gray-800">{order.customerPhone}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-500">收衣日期</span>
            <span className="font-medium text-gray-800">{formatDateCN(order.receivedDate)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-500">取衣日期</span>
            <span className="font-medium text-gray-800">{formatDateCN(order.pickupDate)}</span>
          </div>
        </div>

        <div className="flex justify-between items-center mb-4">
          <span className="text-gray-600">应收金额</span>
          <span className="text-3xl font-bold text-red-600">¥{order.price}</span>
        </div>

        <div className="text-xs text-gray-400 text-center space-y-1">
          <p>请凭此取衣单领取衣物</p>
          <p>如有遗失请及时联系店家</p>
        </div>
      </div>

      <div className="mt-6 text-center print:hidden">
        <button
          onClick={handlePrint}
          className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-600 to-blue-700 text-white py-3 px-8 rounded-xl font-medium hover:from-blue-700 hover:to-blue-800 transition-all duration-200 shadow-lg hover:shadow-xl"
        >
          <Printer className="w-5 h-5" />
          打印取衣单
        </button>
      </div>

      <style>{`
        @media print {
          body * {
            visibility: hidden;
          }
          #receipt-print-area, #receipt-print-area * {
            visibility: visible;
          }
          #receipt-print-area {
            position: absolute;
            left: 0;
            top: 0;
            border: none;
            box-shadow: none;
          }
        }
      `}</style>
    </div>
  );
}
