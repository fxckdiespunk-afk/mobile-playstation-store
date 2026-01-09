import { useState, useEffect } from 'react';
import { ShoppingCart, Search, User, Menu, X, Gift, Gamepad2, Users, CreditCard, ChevronRight } from 'lucide-react';
import { HomePage } from './components/HomePage';
import { ProductCatalog } from './components/ProductCatalog';
import { CartPage } from './components/CartPage';
import { ProfilePage } from './components/ProfilePage';
import { ProductDetail } from './components/ProductDetail';
import { ReferralPage } from './components/ReferralPage';

export type Region = 'turkey' | 'poland' | 'ukraine' | 'india';
export type ProductCategory = 'games' | 'gift_codes' | 'accounts';

export interface Product {
  id: string;
  name: string;
  category: ProductCategory;
  image: string;
  prices: Record<Region, number>;
  description: string;
  region: Region;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface UserProfile {
  nickname: string;
  avatar: string;
  referralCode: string;
  referredBy?: string;
}

export type Page = 'home' | 'catalog' | 'cart' | 'profile' | 'product' | 'referral';

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [selectedRegion, setSelectedRegion] = useState<Region>('turkey');
  const [selectedCategory, setSelectedCategory] = useState<ProductCategory | 'all'>('all');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);

  // Load data from localStorage on mount
  useEffect(() => {
    const savedCart = localStorage.getItem('tokarnya_cart');
    if (savedCart) {
      setCart(JSON.parse(savedCart));
    }

    const savedProfile = localStorage.getItem('tokarnya_profile');
    if (savedProfile) {
      setUserProfile(JSON.parse(savedProfile));
    } else {
      // Create default profile (in real app, would come from Telegram)
      const defaultProfile: UserProfile = {
        nickname: 'PlayStation Игрок',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=user1',
        referralCode: generateReferralCode(),
      };
      setUserProfile(defaultProfile);
      localStorage.setItem('tokarnya_profile', JSON.stringify(defaultProfile));
    }

    const savedRegion = localStorage.getItem('tokarnya_region');
    if (savedRegion) {
      setSelectedRegion(savedRegion as Region);
    }
  }, []);

  // Save cart to localStorage when it changes
  useEffect(() => {
    localStorage.setItem('tokarnya_cart', JSON.stringify(cart));
  }, [cart]);

  // Save region to localStorage when it changes
  useEffect(() => {
    localStorage.setItem('tokarnya_region', selectedRegion);
  }, [selectedRegion]);

  function generateReferralCode(): string {
    return 'REF' + Math.random().toString(36).substring(2, 10).toUpperCase();
  }

  const addToCart = (product: Product) => {
    setCart(prevCart => {
      const existingItem = prevCart.find(item => item.product.id === product.id);
      if (existingItem) {
        return prevCart.map(item =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prevCart, { product, quantity: 1 }];
    });
  };

  const removeFromCart = (productId: string) => {
    setCart(prevCart => prevCart.filter(item => item.product.id !== productId));
  };

  const updateQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    setCart(prevCart =>
      prevCart.map(item =>
        item.product.id === productId ? { ...item, quantity } : item
      )
    );
  };

  const cartItemsCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const navigateToProduct = (product: Product) => {
    setSelectedProduct(product);
    setCurrentPage('product');
    setShowMobileMenu(false);
  };

  const navigateTo = (page: Page) => {
    setCurrentPage(page);
    setShowMobileMenu(false);
    if (page !== 'product') {
      setSelectedProduct(null);
    }
  };

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-black/95 border-b border-[#ff0040]/20 backdrop-blur-xl shadow-[0_0_30px_rgba(255,0,64,0.1)]">
        <div className="container mx-auto px-4">
          {/* Top Bar */}
          <div className="flex items-center justify-between py-3">
            {/* Logo */}
            <button
              onClick={() => navigateTo('home')}
              className="flex items-center gap-2 group"
            >
              <div className="w-10 h-10 bg-gradient-to-br from-[#ff0040] to-[#cc0033] rounded-lg flex items-center justify-center shadow-[0_0_20px_rgba(255,0,64,0.5)] group-hover:shadow-[0_0_30px_rgba(255,0,64,0.8)] transition-all">
                <Gamepad2 className="w-6 h-6 text-white" />
              </div>
              <div className="flex flex-col items-start">
                <span className="text-lg font-bold text-[#ff0040] tracking-wider" style={{ textShadow: '0 0 10px rgba(255,0,64,0.5)' }}>TOKARNYA</span>
                <span className="text-xs text-[#ff0040]/60">STORE</span>
              </div>
            </button>

            {/* Right Icons */}
            <div className="flex items-center gap-3">
              <button
                onClick={() => navigateTo('cart')}
                className="relative p-2 hover:bg-[#ff0040]/10 rounded-lg transition-all hover:shadow-[0_0_15px_rgba(255,0,64,0.3)]"
              >
                <ShoppingCart className="w-5 h-5" />
                {cartItemsCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-[#ff0040] text-white text-xs rounded-full w-5 h-5 flex items-center justify-center shadow-[0_0_10px_rgba(255,0,64,0.8)]">
                    {cartItemsCount}
                  </span>
                )}
              </button>
              <button
                onClick={() => navigateTo('profile')}
                className="p-2 hover:bg-[#ff0040]/10 rounded-lg transition-all hover:shadow-[0_0_15px_rgba(255,0,64,0.3)]"
              >
                <User className="w-5 h-5" />
              </button>
              <button
                onClick={() => setShowMobileMenu(!showMobileMenu)}
                className="p-2 hover:bg-[#ff0040]/10 rounded-lg transition-all hover:shadow-[0_0_15px_rgba(255,0,64,0.3)] lg:hidden"
              >
                {showMobileMenu ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>

          {/* Search Bar */}
          <div className="pb-3">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
              <input
                type="text"
                placeholder="Поиск игр, подарочных карт..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-[#0a0a0a] border border-[#ff0040]/20 rounded-lg pl-10 pr-4 py-2.5 text-sm placeholder:text-gray-600 focus:outline-none focus:border-[#ff0040] focus:shadow-[0_0_20px_rgba(255,0,64,0.2)] transition-all"
              />
            </div>
          </div>

          {/* Categories */}
          <div className="flex gap-2 pb-3 overflow-x-auto scrollbar-hide">
            <button
              onClick={() => {
                setSelectedCategory('all');
                navigateTo('catalog');
              }}
              className={`px-4 py-2 rounded-lg text-sm whitespace-nowrap transition-all ${
                selectedCategory === 'all'
                  ? 'bg-[#ff0040] text-white shadow-[0_0_20px_rgba(255,0,64,0.5)]'
                  : 'bg-[#0a0a0a] text-gray-400 hover:bg-[#ff0040]/10 border border-[#ff0040]/20'
              }`}
            >
              Все товары
            </button>
            <button
              onClick={() => {
                setSelectedCategory('games');
                navigateTo('catalog');
              }}
              className={`px-4 py-2 rounded-lg text-sm whitespace-nowrap transition-all flex items-center gap-2 ${
                selectedCategory === 'games'
                  ? 'bg-[#ff0040] text-white shadow-[0_0_20px_rgba(255,0,64,0.5)]'
                  : 'bg-[#0a0a0a] text-gray-400 hover:bg-[#ff0040]/10 border border-[#ff0040]/20'
              }`}
            >
              <Gamepad2 className="w-4 h-4" />
              Игры
            </button>
            <button
              onClick={() => {
                setSelectedCategory('gift_codes');
                navigateTo('catalog');
              }}
              className={`px-4 py-2 rounded-lg text-sm whitespace-nowrap transition-all flex items-center gap-2 ${
                selectedCategory === 'gift_codes'
                  ? 'bg-[#ff0040] text-white shadow-[0_0_20px_rgba(255,0,64,0.5)]'
                  : 'bg-[#0a0a0a] text-gray-400 hover:bg-[#ff0040]/10 border border-[#ff0040]/20'
              }`}
            >
              <Gift className="w-4 h-4" />
              Подарочные карты
            </button>
            <button
              onClick={() => {
                setSelectedCategory('accounts');
                navigateTo('catalog');
              }}
              className={`px-4 py-2 rounded-lg text-sm whitespace-nowrap transition-all flex items-center gap-2 ${
                selectedCategory === 'accounts'
                  ? 'bg-[#ff0040] text-white shadow-[0_0_20px_rgba(255,0,64,0.5)]'
                  : 'bg-[#0a0a0a] text-gray-400 hover:bg-[#ff0040]/10 border border-[#ff0040]/20'
              }`}
            >
              <CreditCard className="w-4 h-4" />
              Аккаунты PS Store
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      {showMobileMenu && (
        <div className="fixed inset-0 z-40 bg-black pt-[180px]">
          <div className="container mx-auto px-4">
            <nav className="flex flex-col gap-2">
              <button
                onClick={() => navigateTo('home')}
                className="flex items-center gap-3 p-4 bg-[#0a0a0a] rounded-lg hover:bg-[#ff0040]/10 border border-[#ff0040]/20 transition-all"
              >
                <Gamepad2 className="w-5 h-5 text-[#ff0040]" />
                <span>Главная</span>
              </button>
              <button
                onClick={() => navigateTo('catalog')}
                className="flex items-center gap-3 p-4 bg-[#0a0a0a] rounded-lg hover:bg-[#ff0040]/10 border border-[#ff0040]/20 transition-all"
              >
                <Search className="w-5 h-5 text-[#ff0040]" />
                <span>Каталог</span>
              </button>
              <button
                onClick={() => navigateTo('referral')}
                className="flex items-center gap-3 p-4 bg-[#0a0a0a] rounded-lg hover:bg-[#ff0040]/10 border border-[#ff0040]/20 transition-all"
              >
                <Users className="w-5 h-5 text-[#ff0040]" />
                <span>Реферальная программа</span>
              </button>
            </nav>
          </div>
        </div>
      )}

      {/* Main Content */}
      <main className="container mx-auto px-4 py-6">
        {currentPage === 'home' && (
          <HomePage
            selectedRegion={selectedRegion}
            onRegionChange={setSelectedRegion}
            onNavigateToProduct={navigateToProduct}
            onNavigateToCatalog={() => navigateTo('catalog')}
            onAddToCart={addToCart}
          />
        )}
        {currentPage === 'catalog' && (
          <ProductCatalog
            selectedRegion={selectedRegion}
            selectedCategory={selectedCategory}
            searchQuery={searchQuery}
            onNavigateToProduct={navigateToProduct}
            onAddToCart={addToCart}
          />
        )}
        {currentPage === 'cart' && (
          <CartPage
            cart={cart}
            selectedRegion={selectedRegion}
            onUpdateQuantity={updateQuantity}
            onRemoveFromCart={removeFromCart}
          />
        )}
        {currentPage === 'profile' && (
          <ProfilePage
            userProfile={userProfile}
            onUpdateProfile={(profile) => {
              setUserProfile(profile);
              localStorage.setItem('tokarnya_profile', JSON.stringify(profile));
            }}
            onNavigateToReferral={() => navigateTo('referral')}
          />
        )}
        {currentPage === 'product' && selectedProduct && (
          <ProductDetail
            product={selectedProduct}
            selectedRegion={selectedRegion}
            onAddToCart={addToCart}
            onBack={() => navigateTo('catalog')}
          />
        )}
        {currentPage === 'referral' && (
          <ReferralPage userProfile={userProfile} />
        )}
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-black/95 border-t border-[#ff0040]/20 backdrop-blur-xl shadow-[0_0_30px_rgba(255,0,64,0.1)] pb-safe">
        <div className="container mx-auto px-4">
          <div className="flex justify-around py-3">
            <button
              onClick={() => navigateTo('home')}
              className={`flex flex-col items-center gap-1 p-2 rounded-lg transition-all ${
                currentPage === 'home' ? 'text-[#ff0040]' : 'text-gray-500 hover:text-gray-300'
              }`}
            >
              <Gamepad2 className="w-5 h-5" />
              <span className="text-xs">Главная</span>
            </button>
            <button
              onClick={() => navigateTo('catalog')}
              className={`flex flex-col items-center gap-1 p-2 rounded-lg transition-all ${
                currentPage === 'catalog' ? 'text-[#ff0040]' : 'text-gray-500 hover:text-gray-300'
              }`}
            >
              <Search className="w-5 h-5" />
              <span className="text-xs">Каталог</span>
            </button>
            <button
              onClick={() => navigateTo('cart')}
              className={`flex flex-col items-center gap-1 p-2 rounded-lg transition-all relative ${
                currentPage === 'cart' ? 'text-[#ff0040]' : 'text-gray-500 hover:text-gray-300'
              }`}
            >
              <ShoppingCart className="w-5 h-5" />
              <span className="text-xs">Корзина</span>
              {cartItemsCount > 0 && (
                <span className="absolute top-0 right-0 bg-[#ff0040] text-white text-xs rounded-full w-4 h-4 flex items-center justify-center shadow-[0_0_10px_rgba(255,0,64,0.8)]">
                  {cartItemsCount}
                </span>
              )}
            </button>
            <button
              onClick={() => navigateTo('profile')}
              className={`flex flex-col items-center gap-1 p-2 rounded-lg transition-all ${
                currentPage === 'profile' ? 'text-[#ff0040]' : 'text-gray-500 hover:text-gray-300'
              }`}
            >
              <User className="w-5 h-5" />
              <span className="text-xs">Профиль</span>
            </button>
          </div>
        </div>
      </nav>
    </div>
  );
}