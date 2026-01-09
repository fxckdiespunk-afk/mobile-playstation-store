import { Trash2, Plus, Minus, ShoppingBag, AlertCircle } from 'lucide-react';
import { Region, CartItem } from '../App';

interface CartPageProps {
  cart: CartItem[];
  selectedRegion: Region;
  onUpdateQuantity: (productId: string, quantity: number) => void;
  onRemoveFromCart: (productId: string) => void;
}

export function CartPage({
  cart,
  selectedRegion,
  onUpdateQuantity,
  onRemoveFromCart,
}: CartPageProps) {
  const total = cart.reduce(
    (sum, item) => sum + item.product.prices[selectedRegion] * item.quantity,
    0
  );

  const handleCheckout = () => {
    alert('Оформление заказа будет доступно после подключения к базе данных. Используйте Supabase для полной функциональности!');
  };

  if (cart.length === 0) {
    return (
      <div className="space-y-6 pb-24">
        <h1 className="text-2xl font-bold">Корзина</h1>
        
        <div className="text-center py-12">
          <div className="w-20 h-20 bg-[#0a0a0a] border border-[#ff0040]/20 rounded-full flex items-center justify-center mx-auto mb-4">
            <ShoppingBag className="w-10 h-10 text-gray-600" />
          </div>
          <h3 className="text-xl font-semibold mb-2">Корзина пуста</h3>
          <p className="text-gray-500 mb-6">
            Добавьте товары в корзину, чтобы оформить заказ
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 pb-24">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold mb-2">Корзина</h1>
        <p className="text-gray-500 text-sm">
          {cart.length} {cart.length === 1 ? 'товар' : 'товара'}
        </p>
      </div>

      {/* Cart Items */}
      <div className="space-y-3">
        {cart.map((item) => (
          <div
            key={item.product.id}
            className="bg-[#0a0a0a] rounded-xl p-4 border border-[#ff0040]/20"
          >
            <div className="flex gap-4">
              {/* Product Image */}
              <div className="w-20 h-20 rounded-lg overflow-hidden flex-shrink-0 bg-black border border-[#ff0040]/20">
                <img
                  src={item.product.image}
                  alt={item.product.name}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Product Info */}
              <div className="flex-1 min-w-0">
                <h3 className="font-semibold text-sm mb-1 line-clamp-2">
                  {item.product.name}
                </h3>
                <div className="text-xs text-gray-500 mb-2">
                  {item.product.category === 'games' && 'Игра'}
                  {item.product.category === 'gift_codes' && 'Подарочная карта'}
                  {item.product.category === 'accounts' && 'Аккаунт PS Store'}
                </div>
                <div className="text-[#ff0040] font-bold">
                  {item.product.prices[selectedRegion]} ₽
                </div>
              </div>

              {/* Remove Button */}
              <button
                onClick={() => onRemoveFromCart(item.product.id)}
                className="p-2 hover:bg-[#ff0040]/10 rounded-lg transition-colors self-start"
                title="Удалить из корзины"
              >
                <Trash2 className="w-5 h-5 text-[#ff0040]" />
              </button>
            </div>

            {/* Quantity Controls */}
            <div className="flex items-center justify-between mt-4 pt-4 border-t border-[#ff0040]/20">
              <div className="flex items-center gap-3">
                <button
                  onClick={() => onUpdateQuantity(item.product.id, item.quantity - 1)}
                  className="w-8 h-8 bg-[#0a0a0a] hover:bg-[#ff0040]/10 border border-[#ff0040]/20 rounded-lg flex items-center justify-center transition-colors"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="w-8 text-center font-semibold">{item.quantity}</span>
                <button
                  onClick={() => onUpdateQuantity(item.product.id, item.quantity + 1)}
                  className="w-8 h-8 bg-[#0a0a0a] hover:bg-[#ff0040]/10 border border-[#ff0040]/20 rounded-lg flex items-center justify-center transition-colors"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
              <div className="font-bold">
                {item.product.prices[selectedRegion] * item.quantity} ₽
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Warning */}
      <div className="bg-gradient-to-r from-yellow-900/20 to-yellow-800/20 rounded-xl p-4 border border-yellow-700/30">
        <div className="flex items-start gap-3">
          <AlertCircle className="w-5 h-5 text-yellow-500 flex-shrink-0 mt-0.5" />
          <div className="text-sm text-yellow-200/90">
            Убедитесь, что регион товаров совпадает с регионом вашего PlayStation аккаунта
          </div>
        </div>
      </div>

      {/* Total */}
      <div className="bg-gradient-to-br from-[#0a0a0a] to-black rounded-xl p-6 border border-[#ff0040]/30 shadow-[0_0_30px_rgba(255,0,64,0.2)]">
        <div className="flex items-center justify-between mb-4">
          <span className="text-gray-400">Итого:</span>
          <span className="text-2xl font-bold text-[#ff0040]" style={{ textShadow: '0 0 10px rgba(255,0,64,0.5)' }}>{total} ₽</span>
        </div>
        <button
          onClick={handleCheckout}
          className="w-full bg-gradient-to-r from-[#ff0040] to-[#cc0033] hover:from-[#ff3366] hover:to-[#ff0040] text-white py-4 rounded-xl font-semibold transition-all shadow-[0_0_30px_rgba(255,0,64,0.5)]"
        >
          Оформить заказ
        </button>
        <p className="text-xs text-center text-gray-600 mt-3">
          После оплаты вы получите коды мгновенно
        </p>
      </div>
    </div>
  );
}