import { ArrowLeft, ShoppingCart, Star, Shield, Zap, Package } from 'lucide-react';
import { Region, Product } from '../App';

interface ProductDetailProps {
  product: Product;
  selectedRegion: Region;
  onAddToCart: (product: Product) => void;
  onBack: () => void;
}

export function ProductDetail({
  product,
  selectedRegion,
  onAddToCart,
  onBack,
}: ProductDetailProps) {
  const handleAddToCart = () => {
    onAddToCart(product);
    alert('Товар добавлен в корзину!');
  };

  return (
    <div className="space-y-6 pb-24">
      {/* Back Button */}
      <button
        onClick={onBack}
        className="flex items-center gap-2 text-red-400 hover:text-red-300 transition-colors"
      >
        <ArrowLeft className="w-5 h-5" />
        Назад к каталогу
      </button>

      {/* Product Image */}
      <div className="aspect-[3/4] max-h-[500px] rounded-2xl overflow-hidden bg-gradient-to-br from-red-900/20 to-red-950/40">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover"
        />
      </div>

      {/* Product Info */}
      <div>
        <div className="flex items-start justify-between gap-4 mb-3">
          <h1 className="text-2xl font-bold flex-1">{product.name}</h1>
          {product.category === 'games' && (
            <div className="flex items-center gap-1 bg-red-900/50 px-3 py-1.5 rounded-full">
              <Star className="w-4 h-4 text-yellow-500 fill-current" />
              <span className="font-semibold">4.8</span>
            </div>
          )}
        </div>

        {/* Category Badge */}
        <div className="inline-flex items-center gap-2 bg-red-950/50 border border-red-900/50 px-3 py-1.5 rounded-lg text-sm mb-4">
          {product.category === 'games' && (
            <>
              <span>🎮</span>
              <span>Игра</span>
            </>
          )}
          {product.category === 'gift_codes' && (
            <>
              <span>🎁</span>
              <span>Подарочная карта</span>
            </>
          )}
          {product.category === 'accounts' && (
            <>
              <span>👤</span>
              <span>Аккаунт PS Store</span>
            </>
          )}
        </div>

        {/* Description */}
        <p className="text-red-300/80 leading-relaxed">
          {product.description}
        </p>
      </div>

      {/* Features */}
      <div className="space-y-3">
        <h3 className="font-bold">Преимущества покупки:</h3>
        <div className="space-y-2">
          <div className="flex items-center gap-3 bg-gradient-to-r from-red-950/50 to-red-900/30 p-3 rounded-lg border border-red-900/30">
            <div className="w-8 h-8 bg-red-600 rounded-lg flex items-center justify-center flex-shrink-0">
              <Zap className="w-4 h-4" />
            </div>
            <div>
              <div className="font-semibold text-sm">Мгновенная доставка</div>
              <div className="text-xs text-red-300/60">Получите код сразу после оплаты</div>
            </div>
          </div>
          <div className="flex items-center gap-3 bg-gradient-to-r from-red-950/50 to-red-900/30 p-3 rounded-lg border border-red-900/30">
            <div className="w-8 h-8 bg-red-600 rounded-lg flex items-center justify-center flex-shrink-0">
              <Shield className="w-4 h-4" />
            </div>
            <div>
              <div className="font-semibold text-sm">Гарантия качества</div>
              <div className="text-xs text-red-300/60">100% работоспособность товара</div>
            </div>
          </div>
          <div className="flex items-center gap-3 bg-gradient-to-r from-red-950/50 to-red-900/30 p-3 rounded-lg border border-red-900/30">
            <div className="w-8 h-8 bg-red-600 rounded-lg flex items-center justify-center flex-shrink-0">
              <Package className="w-4 h-4" />
            </div>
            <div>
              <div className="font-semibold text-sm">Поддержка 24/7</div>
              <div className="text-xs text-red-300/60">Готовы помочь в любое время</div>
            </div>
          </div>
        </div>
      </div>

      {/* Prices by Region */}
      <div>
        <h3 className="font-bold mb-3">Цены по регионам:</h3>
        <div className="grid grid-cols-2 gap-2">
          {(Object.entries(product.prices) as [Region, number][]).map(([region, price]) => (
            <div
              key={region}
              className={`p-3 rounded-lg border transition-all ${
                region === selectedRegion
                  ? 'bg-gradient-to-br from-red-900/50 to-red-800/30 border-red-600'
                  : 'bg-red-950/30 border-red-900/30'
              }`}
            >
              <div className="text-sm text-red-300/60 mb-1">
                {region === 'turkey' && '🇹🇷 Турция'}
                {region === 'poland' && '🇵🇱 Польша'}
                {region === 'ukraine' && '🇺🇦 Украина'}
                {region === 'india' && '🇮🇳 Индия'}
              </div>
              <div className="font-bold text-lg">{price} ₽</div>
            </div>
          ))}
        </div>
      </div>

      {/* Add to Cart Button - Fixed at bottom */}
      <div className="fixed bottom-20 left-0 right-0 p-4 bg-gradient-to-t from-[#0a0118] via-[#0a0118] to-transparent">
        <div className="container mx-auto">
          <div className="bg-gradient-to-br from-red-900/50 to-red-800/30 rounded-xl p-4 border border-red-800/50">
            <div className="flex items-center justify-between mb-3">
              <span className="text-red-300/80">Цена:</span>
              <span className="text-2xl font-bold text-red-500">
                {product.prices[selectedRegion]} ₽
              </span>
            </div>
            <button
              onClick={handleAddToCart}
              className="w-full bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white py-4 rounded-xl font-semibold transition-all shadow-lg shadow-red-900/50 flex items-center justify-center gap-2"
            >
              <ShoppingCart className="w-5 h-5" />
              Добавить в корзину
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
