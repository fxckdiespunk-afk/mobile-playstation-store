import { ChevronRight, MapPin, Star, TrendingUp, Zap } from 'lucide-react';
import { Region, Product } from '../App';
import { getMockProducts } from './mockData';

interface HomePageProps {
  selectedRegion: Region;
  onRegionChange: (region: Region) => void;
  onNavigateToProduct: (product: Product) => void;
  onNavigateToCatalog: () => void;
  onAddToCart: (product: Product) => void;
}

const regionNames: Record<Region, string> = {
  turkey: 'Турция',
  poland: 'Польша',
  ukraine: 'Украина',
  india: 'Индия',
};

const regionFlags: Record<Region, string> = {
  turkey: '🇹🇷',
  poland: '🇵🇱',
  ukraine: '🇺🇦',
  india: '🇮🇳',
};

export function HomePage({
  selectedRegion,
  onRegionChange,
  onNavigateToProduct,
  onNavigateToCatalog,
}: HomePageProps) {
  const products = getMockProducts();
  const featuredProducts = products.filter(p => p.region === selectedRegion).slice(0, 6);
  const trendingProducts = products.filter(p => p.category === 'games' && p.region === selectedRegion).slice(0, 4);

  return (
    <div className="space-y-6 pb-24">
      {/* Hero Banner */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#0a0a0a] to-black p-6 border border-[#ff0040]/30">
        <div className="absolute inset-0 opacity-20">
          <img 
            src="https://images.unsplash.com/photo-1644571580854-114d7d8fa383?w=800&h=400&fit=crop" 
            alt="" 
            className="w-full h-full object-cover"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/80 to-transparent" />
        <div className="relative z-10">
          <div className="flex items-center gap-2 mb-3">
            <div className="w-8 h-8 bg-[#ff0040]/20 rounded-full flex items-center justify-center backdrop-blur-sm border border-[#ff0040]/50">
              <MapPin className="w-4 h-4 text-[#ff0040]" />
            </div>
            <span className="text-sm text-gray-400">Магазин PlayStation</span>
          </div>
          <h1 className="text-3xl font-bold mb-2" style={{ textShadow: '0 0 20px rgba(255,0,64,0.5)' }}>
            TOKARNYA STORE
          </h1>
          <p className="text-gray-400 mb-6">
            Игры, подарочные карты и аккаунты PlayStation для всех регионов
          </p>
          <button
            onClick={onNavigateToCatalog}
            className="bg-gradient-to-r from-[#ff0040] to-[#cc0033] text-white px-6 py-3 rounded-lg font-semibold hover:shadow-[0_0_30px_rgba(255,0,64,0.6)] transition-all flex items-center gap-2 group"
          >
            Открыть каталог
            <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>

      {/* Region Selector */}
      <div>
        <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
          <MapPin className="w-5 h-5 text-[#ff0040]" />
          Выберите регион
        </h2>
        <div className="grid grid-cols-2 gap-3">
          {(Object.keys(regionNames) as Region[]).map((region) => (
            <button
              key={region}
              onClick={() => onRegionChange(region)}
              className={`p-4 rounded-xl border-2 transition-all ${
                selectedRegion === region
                  ? 'bg-gradient-to-br from-[#ff0040]/20 to-[#ff0040]/10 border-[#ff0040] shadow-[0_0_30px_rgba(255,0,64,0.3)]'
                  : 'bg-[#0a0a0a] border-[#ff0040]/20 hover:border-[#ff0040]/50'
              }`}
            >
              <div className="text-3xl mb-2">{regionFlags[region]}</div>
              <div className="font-semibold">{regionNames[region]}</div>
              <div className="text-xs text-gray-500 mt-1">
                {products.filter(p => p.region === region && p.category === 'games').length} игр
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-3">
        <div className="bg-gradient-to-br from-[#0a0a0a] to-black p-4 rounded-xl border border-[#ff0040]/20">
          <div className="text-2xl font-bold text-[#ff0040]" style={{ textShadow: '0 0 10px rgba(255,0,64,0.5)' }}>500+</div>
          <div className="text-xs text-gray-500 mt-1">Игр</div>
        </div>
        <div className="bg-gradient-to-br from-[#0a0a0a] to-black p-4 rounded-xl border border-[#00d9ff]/20">
          <div className="text-2xl font-bold text-[#00d9ff]" style={{ textShadow: '0 0 10px rgba(0,217,255,0.5)' }}>10K+</div>
          <div className="text-xs text-gray-500 mt-1">Покупок</div>
        </div>
        <div className="bg-gradient-to-br from-[#0a0a0a] to-black p-4 rounded-xl border border-[#00ff88]/20">
          <div className="text-2xl font-bold text-[#00ff88]" style={{ textShadow: '0 0 10px rgba(0,255,136,0.5)' }}>24/7</div>
          <div className="text-xs text-gray-500 mt-1">Поддержка</div>
        </div>
      </div>

      {/* Trending Games */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-[#ff0040]" />
            Популярные игры
          </h2>
          <button
            onClick={onNavigateToCatalog}
            className="text-sm text-[#ff0040] hover:text-[#ff3366] flex items-center gap-1 transition-colors"
          >
            Все игры
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
        <div className="grid grid-cols-2 gap-3">
          {trendingProducts.map((product) => (
            <button
              key={product.id}
              onClick={() => onNavigateToProduct(product)}
              className="bg-[#0a0a0a] rounded-xl overflow-hidden border border-[#ff0040]/20 hover:border-[#ff0040] hover:shadow-[0_0_30px_rgba(255,0,64,0.2)] transition-all group"
            >
              <div className="aspect-[3/4] bg-black relative overflow-hidden">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
                <div className="absolute top-2 right-2 bg-[#ff0040] text-white text-xs px-2 py-1 rounded-full flex items-center gap-1 shadow-[0_0_15px_rgba(255,0,64,0.8)]">
                  <Star className="w-3 h-3 fill-current" />
                  TOP
                </div>
              </div>
              <div className="p-3">
                <div className="font-semibold text-sm mb-1 line-clamp-2 text-left">
                  {product.name}
                </div>
                <div className="text-[#ff0040] font-bold text-sm">
                  {product.prices[selectedRegion]} ₽
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Featured Products */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold flex items-center gap-2">
            <Star className="w-5 h-5 text-[#ff0040]" />
            Рекомендуем
          </h2>
          <button
            onClick={onNavigateToCatalog}
            className="text-sm text-[#ff0040] hover:text-[#ff3366] flex items-center gap-1 transition-colors"
          >
            Все товары
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
        <div className="space-y-3">
          {featuredProducts.slice(0, 4).map((product) => (
            <button
              key={product.id}
              onClick={() => onNavigateToProduct(product)}
              className="w-full bg-[#0a0a0a] rounded-xl p-4 border border-[#ff0040]/20 hover:border-[#ff0040] hover:shadow-[0_0_20px_rgba(255,0,64,0.2)] transition-all flex gap-4 group"
            >
              <div className="w-20 h-20 rounded-lg overflow-hidden flex-shrink-0 bg-black border border-[#ff0040]/20">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
              </div>
              <div className="flex-1 text-left">
                <div className="font-semibold mb-1 line-clamp-2">
                  {product.name}
                </div>
                <div className="text-xs text-gray-500 mb-2">
                  {product.category === 'games' && 'Игра'}
                  {product.category === 'gift_codes' && 'Подарочная карта'}
                  {product.category === 'accounts' && 'Аккаунт PS Store'}
                </div>
                <div className="text-[#ff0040] font-bold">
                  {product.prices[selectedRegion]} ₽
                </div>
              </div>
              <ChevronRight className="w-5 h-5 text-[#ff0040] self-center flex-shrink-0 group-hover:translate-x-1 transition-transform" />
            </button>
          ))}
        </div>
      </div>

      {/* Benefits */}
      <div className="bg-gradient-to-br from-[#0a0a0a] to-black rounded-xl p-6 border border-[#ff0040]/30 shadow-[0_0_30px_rgba(255,0,64,0.1)]">
        <h2 className="text-xl font-bold mb-4">Почему выбирают нас?</h2>
        <div className="space-y-3">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-[#ff0040] to-[#cc0033] rounded-lg flex items-center justify-center flex-shrink-0 shadow-[0_0_15px_rgba(255,0,64,0.5)]">
              <Zap className="w-5 h-5" />
            </div>
            <div>
              <div className="font-semibold mb-1">Мгновенная доставка</div>
              <div className="text-sm text-gray-500">
                Получите коды сразу после оплаты
              </div>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-[#00d9ff] to-[#0099cc] rounded-lg flex items-center justify-center flex-shrink-0 shadow-[0_0_15px_rgba(0,217,255,0.5)]">
              <Star className="w-5 h-5" />
            </div>
            <div>
              <div className="font-semibold mb-1">Гарантия качества</div>
              <div className="text-sm text-gray-500">
                Все товары проверены и работают
              </div>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-[#00ff88] to-[#00cc66] rounded-lg flex items-center justify-center flex-shrink-0 shadow-[0_0_15px_rgba(0,255,136,0.5)]">
              <TrendingUp className="w-5 h-5" />
            </div>
            <div>
              <div className="font-semibold mb-1">Бонусы и скидки</div>
              <div className="text-sm text-gray-500">
                Реферальная программа и акции
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
