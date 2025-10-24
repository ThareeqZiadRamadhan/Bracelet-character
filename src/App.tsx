import { useState } from 'react';
import { Toaster, toast } from 'sonner';
import { PixelButton } from './components/PixelButton';
import { HomePage } from './components/HomePage';
import { CartPage } from './components/CartPage';
import { AboutPage } from './components/AboutPage';
import { AccountPage } from './components/AccountPage';
import { CollectionPage } from './components/CollectionPage';
import { 
  HomeIcon, 
  CartIcon, 
  UserIcon, 
  InfoIcon, 
  StarIcon, 
  CloudIcon, 
  HeartIcon,
} from './components/PixelIcons';

interface Product {
  id: string;
  name: string;
  price: string;
  image: string;
  isNew?: boolean;
}

interface CartItem extends Product {
  quantity: number;
}

type Page = 'home' | 'cart' | 'about' | 'account' | 'collection';

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [likedProducts, setLikedProducts] = useState<Set<string>>(new Set());

  const allProducts: Product[] = [
    {
      id: '1',
      name: 'RAINBOW BEADS',
      price: '$24.99',
      image: 'https://images.unsplash.com/photo-1760726744405-b955b568ba3e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2xvcmZ1bCUyMGJlYWRlZCUyMGJyYWNlbGV0fGVufDF8fHx8MTc2MTE0MzMxNHww&ixlib=rb-4.1.0&q=80&w=1080',
      isNew: true,
    },
    {
      id: '2',
      name: 'FRIENDSHIP STACK',
      price: '$19.99',
      image: 'https://images.unsplash.com/photo-1607013408726-ca84bdace8a4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmcmllbmRzaGlwJTIwYnJhY2VsZXRzfGVufDF8fHx8MTc2MTE0MzMxNHww&ixlib=rb-4.1.0&q=80&w=1080',
      isNew: true,
    },
    {
      id: '3',
      name: 'CHARM DELUXE',
      price: '$34.99',
      image: 'https://images.unsplash.com/photo-1758995115643-1e8348bfde39?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaGFybSUyMGJyYWNlbGV0JTIwamV3ZWxyeXxlbnwxfHx8fDE3NjExNDMzMTV8MA&ixlib=rb-4.1.0&q=80&w=1080',
      isNew: true,
    },
    {
      id: '4',
      name: 'GOLD CLASSIC',
      price: '$49.99',
      image: 'https://images.unsplash.com/photo-1611107683227-e9060eccd846?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnb2xkJTIwYnJhY2VsZXR8ZW58MXx8fHwxNzYxMTQzMzE1fDA&ixlib=rb-4.1.0&q=80&w=1080',
    },
    {
      id: '5',
      name: 'SILVER SHINE',
      price: '$39.99',
      image: 'https://images.unsplash.com/photo-1676291055501-286c48bb186f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzaWx2ZXIlMjBicmFjZWxldHxlbnwxfHx8fDE3NjEwNjc3ODJ8MA&ixlib=rb-4.1.0&q=80&w=1080',
    },
    {
      id: '6',
      name: 'PEARL BEAUTY',
      price: '$44.99',
      image: 'https://images.unsplash.com/photo-1704203355458-b36cb43eacf8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwZWFybCUyMGJyYWNlbGV0fGVufDF8fHx8MTc2MTA5OTA2OXww&ixlib=rb-4.1.0&q=80&w=1080',
    },
  ];

  const newArrivals = allProducts.filter(p => p.isNew);
  const popularProducts = allProducts.filter(p => !p.isNew);

  const handleAddToCart = (product: Product) => {
    setCartItems(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        toast.success(`Added another ${product.name} to cart! ★`, {
          style: { fontFamily: '"Press Start 2P", cursive', fontSize: '10px' }
        });
        return prev.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      toast.success(`${product.name} added to cart! ♥`, {
        style: { fontFamily: '"Press Start 2P", cursive', fontSize: '10px' }
      });
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const handleToggleLike = (productId: string) => {
    setLikedProducts(prev => {
      const newSet = new Set(prev);
      if (newSet.has(productId)) {
        newSet.delete(productId);
        toast.info('Removed from favorites', {
          style: { fontFamily: '"Press Start 2P", cursive', fontSize: '10px' }
        });
      } else {
        newSet.add(productId);
        toast.success('Added to favorites! ♥', {
          style: { fontFamily: '"Press Start 2P", cursive', fontSize: '10px' }
        });
      }
      return newSet;
    });
  };

  const handleUpdateQuantity = (id: string, quantity: number) => {
    if (quantity <= 0) {
      handleRemoveItem(id);
      return;
    }
    setCartItems(prev =>
      prev.map(item =>
        item.id === id ? { ...item, quantity } : item
      )
    );
  };

  const handleRemoveItem = (id: string) => {
    setCartItems(prev => prev.filter(item => item.id !== id));
    toast.info('Item removed from cart', {
      style: { fontFamily: '"Press Start 2P", cursive', fontSize: '10px' }
    });
  };

  const totalCartItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div 
      className="min-h-screen relative overflow-x-hidden"
      style={{
        background: 'linear-gradient(180deg, #87CEEB 0%, #E0F6FF 50%, #FFF5E1 100%)',
        fontFamily: '"Press Start 2P", cursive',
        imageRendering: 'pixelated',
      }}
    >
      {/* Load pixel font */}
      <link href="https://fonts.googleapis.com/css2?family=Press+Start+2P&display=swap" rel="stylesheet" />
      
      {/* Toaster for notifications */}
      <Toaster position="top-center" />
      
      {/* Floating decorative elements */}
      <div className="fixed top-10 left-10 text-white opacity-80 animate-bounce pointer-events-none">
        <CloudIcon className="w-16 h-12" />
      </div>
      <div className="fixed top-20 right-20 text-[#FFD700] opacity-80 animate-pulse pointer-events-none">
        <StarIcon className="w-8 h-8" />
      </div>
      <div className="fixed bottom-32 left-16 text-[#FF69B4] opacity-80 animate-bounce pointer-events-none" style={{ animationDelay: '0.5s' }}>
        <HeartIcon className="w-8 h-8" />
      </div>
      <div className="fixed top-40 right-40 text-white opacity-80 animate-bounce pointer-events-none" style={{ animationDelay: '1s' }}>
        <CloudIcon className="w-12 h-9" />
      </div>
      <div className="fixed bottom-48 right-24 text-[#FFD700] opacity-80 animate-pulse pointer-events-none" style={{ animationDelay: '0.3s' }}>
        <StarIcon className="w-6 h-6" />
      </div>
      
      {/* Navigation */}
      <nav className="bg-[#FF69B4] border-b-8 border-black p-4 sticky top-0 z-50 shadow-lg">
        <div className="max-w-7xl mx-auto flex items-center justify-between flex-wrap gap-4">
          <button 
            onClick={() => setCurrentPage('home')}
            className="flex items-center gap-2 hover:scale-105 transition-transform"
          >
            <HeartIcon className="w-8 h-8 text-[#FFD700]" />
            <h1 className="text-sm text-white">BRACELET QUEST</h1>
          </button>
          
          <div className="flex flex-wrap gap-3">
            <PixelButton 
              variant="primary" 
              icon={<HomeIcon className="w-4 h-4" />}
              onClick={() => setCurrentPage('home')}
            >
              HOME
            </PixelButton>
            <div className="relative">
              <PixelButton 
                variant="accent" 
                icon={<CartIcon className="w-4 h-4" />}
                onClick={() => setCurrentPage('cart')}
              >
                CART
              </PixelButton>
              {totalCartItems > 0 && (
                <div className="absolute -top-2 -right-2 bg-[#FF1493] text-white text-[10px] w-6 h-6 flex items-center justify-center border-2 border-black rounded-full">
                  {totalCartItems}
                </div>
              )}
            </div>
            <PixelButton 
              variant="secondary" 
              icon={<InfoIcon className="w-4 h-4" />}
              onClick={() => setCurrentPage('about')}
            >
              ABOUT
            </PixelButton>
            <PixelButton 
              variant="primary" 
              icon={<UserIcon className="w-4 h-4" />}
              onClick={() => setCurrentPage('account')}
            >
              ACCOUNT
            </PixelButton>
          </div>
        </div>
      </nav>

      {/* Page Content */}
      <main>
        {currentPage === 'home' && (
          <HomePage
            newArrivals={newArrivals}
            popularProducts={popularProducts}
            onAddToCart={handleAddToCart}
            onToggleLike={handleToggleLike}
            likedProducts={likedProducts}
            onNavigateToCollection={() => setCurrentPage('collection')}
          />
        )}
        {currentPage === 'cart' && (
          <CartPage
            cartItems={cartItems}
            onUpdateQuantity={handleUpdateQuantity}
            onRemoveItem={handleRemoveItem}
          />
        )}
        {currentPage === 'about' && <AboutPage />}
        {currentPage === 'account' && <AccountPage />}
        {currentPage === 'collection' && (
          <CollectionPage
            allProducts={allProducts}
            onAddToCart={handleAddToCart}
            onToggleLike={handleToggleLike}
            likedProducts={likedProducts}
          />
        )}
      </main>

      {/* Footer */}
      <footer className="mt-16 bg-black text-white border-t-8 border-[#FFD700]">
        <div className="max-w-7xl mx-auto px-4 py-12 text-center space-y-4">
          <div className="flex justify-center gap-3 mb-6">
            <HeartIcon className="w-6 h-6 text-[#FF69B4]" />
            <StarIcon className="w-6 h-6 text-[#FFD700]" />
            <HeartIcon className="w-6 h-6 text-[#00BFFF]" />
          </div>
          <p className="text-xs">© 2025 BRACELET QUEST</p>
          <p className="text-xs opacity-80">MADE WITH ♥ IN THE PIXEL REALM</p>
        </div>
      </footer>
    </div>
  );
}
