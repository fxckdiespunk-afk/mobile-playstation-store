import { ShoppingCart, Star, Filter } from 'lucide-react';
import { Region, Product, ProductCategory } from '../App';
import { getMockProducts } from './mockData';

interface ProductCatalogProps {
  selectedRegion: Region;
  selectedCategory: ProductCategory | 'all';
  searchQuery: string;
  onNavigateToProduct: (product: Product) => void;
  onAddToCart: (product: Product) => void;
}

const categoryNames: Record<ProductCategory | 'all', string> = {
  all: 'Все товары',
  games: 'Игры',
  gift_codes: 'Подарочные карты',
  accounts: 'Аккаунты PS Store',
};

export function ProductCatalog({
  selectedRegion,
  selectedCategory,
  searchQuery,
  onNavigateToProduct,
  onAddToCart,
}: ProductCatalogProps) {
  const allProducts = getMockProducts();
  
  // Filter products
  const filteredProducts = allProducts.filter(product => {
    const matchesRegion = product.region === selectedRegion;
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
    const matchesSearch = searchQuery === '' || 
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.description.toLowerCase().includes(searchQuery.toLowerCase());
    
    return matchesRegion && matchesCategory && matchesSearch;
  });

  const handleQuickAdd = (e: React.MouseEvent, product: Product) => {
    e.stopPropagation();
    onAddToCart(product);
  };

  return (
    <div className="space-y-6 pb-24">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold mb-2">
          {categoryNames[selectedCategory]}
        </h1>
        <p className="text-gray-500 text-sm">
          Найдено {filteredProducts.length} товаров для региона{' '}
          {selectedRegion === 'turkey' && '🇹🇷 Турция'}
          {selectedRegion === 'poland' && '🇵🇱 Польша'}
          {selectedRegion === 'ukraine' && '🇺🇦 Украина'}
          {selectedRegion === 'india' && '🇮🇳 Индия'}
        </p>
      </div>

      {/* Search Results Info */}
      {searchQuery && (
        <div className="bg-[#0a0a0a] border border-[#ff0040]/30 rounded-lg p-4">
          <p className="text-sm">
            Результаты поиска для: <span className="font-semibold text-[#ff0040]">"{searchQuery}"</span>
          </p>
        </div>
      )}

      {/* Products Grid */}
      {filteredProducts.length === 0 ? (
        <div className="text-center py-12">
          <div className="w-16 h-16 bg-[#0a0a0a] border border-[#ff0040]/20 rounded-full flex items-center justify-center mx-auto mb-4">
            <Filter className="w-8 h-8 text-gray-600" />
          </div>
          <h3 className="text-xl font-semibold mb-2">Товары не найдены</h3>
          <p className="text-gray-500">
            Попробуйте изменить фильтры или поисковый запрос
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-3">
          {filteredProducts.map((product) => (
            <button
              key={product.id}
              onClick={() => onNavigateToProduct(product)}
              className="bg-[#0a0a0a] rounded-xl overflow-hidden border border-[#ff0040]/20 hover:border-[#ff0040] hover:shadow-[0_0_30px_rgba(255,0,64,0.2)] transition-all group"
            >
              {/* Product Image */}
              <div className="aspect-[3/4] bg-black relative overflow-hidden">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
                {/* Category Badge */}
                <div className="absolute top-2 left-2 bg-black/80 backdrop-blur-sm border border-[#ff0040]/30 text-white text-xs px-2 py-1 rounded-full">
                  {product.category === 'games' && '🎮'}
                  {product.category === 'gift_codes' && '🎁'}
                  {product.category === 'accounts' && '👤'}
                </div>
                {/* Quick Add Button */}
                <button
                  onClick={(e) => handleQuickAdd(e, product)}
                  className="absolute bottom-2 right-2 bg-gradient-to-r from-[#ff0040] to-[#cc0033] hover:from-[#ff3366] hover:to-[#ff0040] text-white p-2 rounded-full opacity-0 group-hover:opacity-100 transition-all shadow-[0_0_20px_rgba(255,0,64,0.8)]"
                  title="Добавить в корзину"
                >
                  <ShoppingCart className="w-4 h-4" />
                </button>
              </div>

              {/* Product Info */}
              <div className="p-3">
                <div className="font-semibold text-sm mb-1 line-clamp-2 text-left min-h-[2.5rem]">
                  {product.name}
                </div>
                <div className="flex items-center justify-between mt-2">
                  <div className="text-[#ff0040] font-bold">
                    {product.prices[selectedRegion]} ₽
                  </div>
                  {product.category === 'games' && (
                    <div className="flex items-center gap-1 text-xs text-[#00d9ff]">
                      <Star className="w-3 h-3 fill-current" />
                      <span>4.8</span>
                    </div>
                  )}
                </div>
              </div>
            </button>
          ))}
        </div>
      )}

      {/* Info Banner */}
      <div className="bg-gradient-to-r from-[#0a0a0a] to-black rounded-xl p-4 border border-[#ff0040]/30">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-[#ff0040] to-[#cc0033] rounded-full flex items-center justify-center flex-shrink-0 shadow-[0_0_15px_rgba(255,0,64,0.5)] text-xl">
            ℹ️
          </div>
          <div className="text-sm">
            <div className="font-semibold mb-1">Важная информация</div>
            <div className="text-gray-500">
              Убедитесь, что выбранный регион совпадает с регионом вашего PlayStation аккаунта. 
              После покупки вы получите цифровой код мгновенно.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
