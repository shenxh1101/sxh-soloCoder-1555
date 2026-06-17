import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  CLOTHING_PRICES,
  CLOTHING_TYPES,
  ClothingType,
  Order,
} from '@/types';
import { useOrderStore } from '@/store/useOrderStore';
import { getDefaultPickupDate, formatDate } from '@/utils/dateUtils';
import Receipt from '@/components/Receipt';
import {
  Shirt,
  Phone,
  Calendar,
  CheckCircle2,
  ClipboardList,
} from 'lucide-react';

export default function Receive() {
  const navigate = useNavigate();
  const addOrder = useOrderStore((state) => state.addOrder);

  const [clothingType, setClothingType] = useState<ClothingType | null>(null);
  const [customerPhone, setCustomerPhone] = useState('');
  const [pickupDate, setPickupDate] = useState(getDefaultPickupDate());
  const [phoneError, setPhoneError] = useState('');
  const [createdOrder, setCreatedOrder] = useState<Order | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!clothingType) {
      return;
    }

    if (!/^1[3-9]\d{9}$/.test(customerPhone)) {
      setPhoneError('请输入正确的11位手机号');
      return;
    }
    setPhoneError('');

    const order = addOrder({
      customerPhone,
      clothingType,
      price: CLOTHING_PRICES[clothingType],
      pickupDate,
    });

    setCreatedOrder(order);
  };

  const handleNewOrder = () => {
    setCreatedOrder(null);
    setClothingType(null);
    setCustomerPhone('');
    setPickupDate(getDefaultPickupDate());
  };

  if (createdOrder) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 rounded-full mb-4">
            <CheckCircle2 className="w-8 h-8 text-green-600" />
          </div>
          <h2 className="text-2xl font-bold text-gray-800">收衣登记成功！</h2>
          <p className="text-gray-500 mt-2">请打印取衣单交给客户</p>
        </div>

        <Receipt order={createdOrder} />

        <div className="mt-8 flex justify-center gap-4">
          <button
            onClick={handleNewOrder}
            className="inline-flex items-center gap-2 bg-white border-2 border-blue-600 text-blue-600 py-3 px-8 rounded-xl font-medium hover:bg-blue-50 transition-all duration-200"
          >
            <ClipboardList className="w-5 h-5" />
            继续登记下一件
          </button>
          <button
            onClick={() => navigate('/orders')}
            className="inline-flex items-center gap-2 bg-gradient-to-r from-gray-600 to-gray-700 text-white py-3 px-8 rounded-xl font-medium hover:from-gray-700 hover:to-gray-800 transition-all duration-200"
          >
            查看订单列表
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-800">收衣登记</h1>
        <p className="text-gray-500 mt-1">录入客户送来的衣物信息</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center gap-2 mb-5">
            <Shirt className="w-5 h-5 text-blue-600" />
            <h2 className="text-lg font-semibold text-gray-800">选择衣物类型</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
            {CLOTHING_TYPES.map((type) => (
              <button
                key={type}
                type="button"
                onClick={() => setClothingType(type)}
                className={`p-4 rounded-xl border-2 text-center transition-all duration-200 ${
                  clothingType === type
                    ? 'border-blue-600 bg-blue-50 shadow-md scale-105'
                    : 'border-gray-200 bg-white hover:border-blue-300 hover:bg-blue-50/50'
                }`}
              >
                <p className={`font-semibold ${clothingType === type ? 'text-blue-700' : 'text-gray-700'}`}>
                  {type}
                </p>
                <p className={`text-sm mt-1 ${clothingType === type ? 'text-blue-600' : 'text-gray-400'}`}>
                  ¥{CLOTHING_PRICES[type]}
                </p>
              </button>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center gap-2 mb-5">
            <Phone className="w-5 h-5 text-blue-600" />
            <h2 className="text-lg font-semibold text-gray-800">客户联系电话</h2>
          </div>
          <div>
            <input
              type="tel"
              value={customerPhone}
              onChange={(e) => {
                setCustomerPhone(e.target.value.replace(/\D/g, '').slice(0, 11));
                if (phoneError) setPhoneError('');
              }}
              placeholder="请输入11位手机号"
              className={`w-full px-4 py-3 rounded-xl border-2 text-lg focus:outline-none transition-all duration-200 ${
                phoneError
                  ? 'border-red-400 focus:border-red-500 bg-red-50'
                  : 'border-gray-200 focus:border-blue-500 focus:bg-blue-50/30'
              }`}
            />
            {phoneError && <p className="mt-2 text-sm text-red-500">{phoneError}</p>}
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center gap-2 mb-5">
            <Calendar className="w-5 h-5 text-blue-600" />
            <h2 className="text-lg font-semibold text-gray-800">约定取衣日期</h2>
          </div>
          <input
            type="date"
            value={pickupDate}
            onChange={(e) => setPickupDate(formatDate(e.target.value))}
            min={formatDate(new Date())}
            className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 text-lg focus:outline-none focus:border-blue-500 focus:bg-blue-50/30 transition-all duration-200"
          />
          <p className="mt-2 text-sm text-gray-400">默认为收衣后第3天，可根据实际情况调整</p>
        </div>

        <div className="bg-gradient-to-r from-blue-50 to-blue-100 rounded-2xl p-6 border border-blue-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-blue-600">应收金额</p>
              <p className="text-4xl font-bold text-blue-800 mt-1">
                ¥{clothingType ? CLOTHING_PRICES[clothingType] : '--'}
              </p>
            </div>
            <button
              type="submit"
              disabled={!clothingType || !customerPhone}
              className={`py-4 px-10 rounded-xl text-lg font-semibold transition-all duration-200 ${
                clothingType && customerPhone
                  ? 'bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-lg hover:from-blue-700 hover:to-blue-800 hover:shadow-xl'
                  : 'bg-gray-300 text-gray-500 cursor-not-allowed'
              }`}
            >
              确认登记
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
