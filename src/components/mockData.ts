import { Product } from '../App';

// Mock data for products - properly structured with all regions
export function getMockProducts(): Product[] {
  const baseProducts = [
    // Games
    {
      id: 'game-1',
      name: 'God of War Ragnarök',
      category: 'games' as const,
      image: 'https://images.unsplash.com/photo-1609166806809-5f7728648dfd?w=400&h=600&fit=crop',
      prices: { turkey: 1299, poland: 1899, ukraine: 1699, india: 1599 },
      description: 'Эпическое продолжение приключений Кратоса и Атрея в мире скандинавской мифологии.',
    },
    {
      id: 'game-2',
      name: 'Spider-Man 2',
      category: 'games' as const,
      image: 'https://images.unsplash.com/photo-1698122522573-51cd66fde0ad?w=400&h=600&fit=crop',
      prices: { turkey: 1499, poland: 2099, ukraine: 1899, india: 1799 },
      description: 'Станьте двумя Человеками-пауками в захватывающем приключении по Нью-Йорку.',
    },
    {
      id: 'game-3',
      name: 'The Last of Us Part II',
      category: 'games' as const,
      image: 'https://images.unsplash.com/photo-1762217235246-4235328d882b?w=400&h=600&fit=crop',
      prices: { turkey: 999, poland: 1499, ukraine: 1299, india: 1199 },
      description: 'Продолжение культовой истории выживания в постапокалиптическом мире.',
    },
    {
      id: 'game-4',
      name: 'Horizon Forbidden West',
      category: 'games' as const,
      image: 'https://images.unsplash.com/photo-1760114333167-7f254ca9f3c4?w=400&h=600&fit=crop',
      prices: { turkey: 1199, poland: 1699, ukraine: 1499, india: 1399 },
      description: 'Исследуйте захватывающий открытый мир, полный машин и тайн.',
    },
    {
      id: 'game-5',
      name: 'Gran Turismo 7',
      category: 'games' as const,
      image: 'https://images.unsplash.com/photo-1723360480597-d21deccaf3d0?w=400&h=600&fit=crop',
      prices: { turkey: 1099, poland: 1599, ukraine: 1399, india: 1299 },
      description: 'Самый реалистичный гоночный симулятор для PlayStation.',
    },
    {
      id: 'game-6',
      name: 'Demon\'s Souls',
      category: 'games' as const,
      image: 'https://images.unsplash.com/photo-1762217235246-4235328d882b?w=400&h=600&fit=crop',
      prices: { turkey: 1399, poland: 1999, ukraine: 1799, india: 1699 },
      description: 'Ремейк легендарной игры с невероятной графикой на PS5.',
    },
    {
      id: 'game-7',
      name: 'Ratchet & Clank: Rift Apart',
      category: 'games' as const,
      image: 'https://images.unsplash.com/photo-1664092815283-19c6196f5319?w=400&h=600&fit=crop',
      prices: { turkey: 1199, poland: 1699, ukraine: 1499, india: 1399 },
      description: 'Межпространственное приключение с потрясающей графикой.',
    },
    {
      id: 'game-8',
      name: 'Returnal',
      category: 'games' as const,
      image: 'https://images.unsplash.com/photo-1707312900236-12d6fefd2bbb?w=400&h=600&fit=crop',
      prices: { turkey: 999, poland: 1499, ukraine: 1299, india: 1199 },
      description: 'Рогалик от третьего лица с захватывающим сюжетом.',
    },
    {
      id: 'game-9',
      name: 'Ghost of Tsushima Director\'s Cut',
      category: 'games' as const,
      image: 'https://images.unsplash.com/photo-1644571580854-114d7d8fa383?w=400&h=600&fit=crop',
      prices: { turkey: 1299, poland: 1899, ukraine: 1699, india: 1599 },
      description: 'Путешествие самурая по феодальной Японии.',
    },
    {
      id: 'game-10',
      name: 'Final Fantasy XVI',
      category: 'games' as const,
      image: 'https://images.unsplash.com/photo-1762217235246-4235328d882b?w=400&h=600&fit=crop',
      prices: { turkey: 1499, poland: 2099, ukraine: 1899, india: 1799 },
      description: 'Новая глава в легендарной серии японских RPG.',
    },
    {
      id: 'game-11',
      name: 'Resident Evil 4 Remake',
      category: 'games' as const,
      image: 'https://images.unsplash.com/photo-1762217235246-4235328d882b?w=400&h=600&fit=crop',
      prices: { turkey: 1199, poland: 1699, ukraine: 1499, india: 1399 },
      description: 'Ремейк культового хоррора с улучшенной графикой.',
    },
    {
      id: 'game-12',
      name: 'Tekken 8',
      category: 'games' as const,
      image: 'https://images.unsplash.com/photo-1759171053096-e7dbe7c36eb6?w=400&h=600&fit=crop',
      prices: { turkey: 1399, poland: 1999, ukraine: 1799, india: 1699 },
      description: 'Новая часть легендарного файтинга.',
    },
    {
      id: 'game-13',
      name: 'Elden Ring',
      category: 'games' as const,
      image: 'https://images.unsplash.com/photo-1762217235246-4235328d882b?w=400&h=600&fit=crop',
      prices: { turkey: 899, poland: 1299, ukraine: 1099, india: 999 },
      description: 'Эпическая action-RPG от создателей Dark Souls.',
    },
    {
      id: 'game-14',
      name: 'Hogwarts Legacy',
      category: 'games' as const,
      image: 'https://images.unsplash.com/photo-1760114333167-7f254ca9f3c4?w=400&h=600&fit=crop',
      prices: { turkey: 1099, poland: 1599, ukraine: 1399, india: 1299 },
      description: 'Исследуйте мир Гарри Поттера в открытой RPG.',
    },
    {
      id: 'game-15',
      name: 'Street Fighter 6',
      category: 'games' as const,
      image: 'https://images.unsplash.com/photo-1759171053096-e7dbe7c36eb6?w=400&h=600&fit=crop',
      prices: { turkey: 1199, poland: 1699, ukraine: 1499, india: 1399 },
      description: 'Новая глава в легендарной серии файтингов.',
    },

    // Gift Cards
    {
      id: 'gift-1',
      name: 'PlayStation Store 1000₽',
      category: 'gift_codes' as const,
      image: 'https://images.unsplash.com/photo-1585314062528-0c3742fa6102?w=400&h=600&fit=crop',
      prices: { turkey: 1050, poland: 1150, ukraine: 1100, india: 1080 },
      description: 'Подарочная карта PlayStation Store номиналом 1000 рублей.',
    },
    {
      id: 'gift-2',
      name: 'PlayStation Store 2000₽',
      category: 'gift_codes' as const,
      image: 'https://images.unsplash.com/photo-1542730251-bacb0e880133?w=400&h=600&fit=crop',
      prices: { turkey: 2100, poland: 2300, ukraine: 2200, india: 2150 },
      description: 'Подарочная карта PlayStation Store номиналом 2000 рублей.',
    },
    {
      id: 'gift-3',
      name: 'PlayStation Store 3000₽',
      category: 'gift_codes' as const,
      image: 'https://images.unsplash.com/photo-1585314062528-0c3742fa6102?w=400&h=600&fit=crop',
      prices: { turkey: 3150, poland: 3450, ukraine: 3300, india: 3225 },
      description: 'Подарочная карта PlayStation Store номиналом 3000 рублей.',
    },
    {
      id: 'gift-4',
      name: 'PlayStation Store 5000₽',
      category: 'gift_codes' as const,
      image: 'https://images.unsplash.com/photo-1542730251-bacb0e880133?w=400&h=600&fit=crop',
      prices: { turkey: 5250, poland: 5750, ukraine: 5500, india: 5375 },
      description: 'Подарочная карта PlayStation Store номиналом 5000 рублей.',
    },

    // PS Store Accounts
    {
      id: 'acc-1',
      name: 'Аккаунт PS Store - Пустой',
      category: 'accounts' as const,
      image: 'https://images.unsplash.com/photo-1622349851524-890cc3641b87?w=400&h=600&fit=crop',
      prices: { turkey: 299, poland: 399, ukraine: 349, india: 329 },
      description: 'Новый аккаунт PlayStation Store. Готов к использованию.',
    },
    {
      id: 'acc-2',
      name: 'Аккаунт PS Store - С играми',
      category: 'accounts' as const,
      image: 'https://images.unsplash.com/photo-1622349851524-890cc3641b87?w=400&h=600&fit=crop',
      prices: { turkey: 2499, poland: 2999, ukraine: 2749, india: 2649 },
      description: 'Аккаунт PlayStation Store с несколькими играми.',
    },
  ];

  // Create products for each region
  const allProducts: Product[] = [];
  const regions = ['turkey', 'poland', 'ukraine', 'india'] as const;

  regions.forEach((region) => {
    baseProducts.forEach((product) => {
      allProducts.push({
        ...product,
        id: `${product.id}-${region}`,
        region,
      });
    });
  });

  return allProducts;
}
