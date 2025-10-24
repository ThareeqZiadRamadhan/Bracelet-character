import { PixelButton } from './PixelButton';
import { PixelBox } from './PixelBox';
import { ProductCard } from './ProductCard';
import { StarIcon, ArrowIcon } from './PixelIcons';

interface Product {
  id: string;
  name: string;
  price: string;
  image: string;
  isNew?: boolean;
}

interface HomePageProps {
  newArrivals: Product[];
  popularProducts: Product[];
  onAddToCart: (product: Product) => void;
  onToggleLike: (productId: string) => void;
  likedProducts: Set<string>;
  onNavigateToCollection: () => void;
}

export function HomePage({ newArrivals, popularProducts, onAddToCart, onToggleLike, likedProducts, onNavigateToCollection }: HomePageProps) {
  return (
    <>
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 py-12">
        <div className="bg-[#FFD700] border-8 border-black p-12 text-center relative shadow-[16px_16px_0px_0px_rgba(0,0,0,0.4)]">
          <div className="absolute -top-4 -left-4">
            <StarIcon className="w-10 h-10 text-[#FF1493]" />
          </div>
          <div className="absolute -top-4 -right-4">
            <StarIcon className="w-10 h-10 text-[#00BFFF]" />
          </div>
          <div className="absolute -bottom-4 -left-4">
            <StarIcon className="w-10 h-10 text-[#00BFFF]" />
          </div>
          <div className="absolute -bottom-4 -right-4">
            <StarIcon className="w-10 h-10 text-[#FF1493]" />
          </div>
          
          <div className="space-y-6">
            <h2 className="text-2xl sm:text-3xl text-black">LEVEL UP YOUR STYLE!</h2>
            <p className="text-xs sm:text-sm text-black max-w-2xl mx-auto leading-relaxed">
              COLLECT RARE BRACELETS AND UNLOCK NEW LOOKS
            </p>
            <div className="flex justify-center gap-4 flex-wrap pt-4">
              <PixelButton variant="secondary" onClick={onNavigateToCollection}>
                SHOP NOW <ArrowIcon className="w-4 h-4 inline ml-1 animate-[bounce-horizontal_1s_ease-in-out_infinite]" />
              </PixelButton>
              <PixelButton variant="accent" onClick={onNavigateToCollection}>
                VIEW COLLECTION
              </PixelButton>
            </div>
          </div>
        </div>
      </section>

      {/* New Arrivals */}
      <section className="max-w-7xl mx-auto px-4 py-8">
        <PixelBox title="★ NEW ARRIVALS ★" color="#FF69B4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {newArrivals.map((product) => (
              <ProductCard 
                key={product.id} 
                {...product}
                onAddToCart={() => onAddToCart(product)}
                onToggleLike={() => onToggleLike(product.id)}
                isLiked={likedProducts.has(product.id)}
              />
            ))}
          </div>
        </PixelBox>
      </section>

      {/* Decorative separator */}
      <div className="max-w-7xl mx-auto px-4 py-6 flex items-center justify-center gap-4">
        <StarIcon className="w-6 h-6 text-[#FFD700]" />
        <StarIcon className="w-6 h-6 text-[#FF69B4]" />
        <StarIcon className="w-6 h-6 text-[#00BFFF]" />
        <StarIcon className="w-6 h-6 text-[#FFD700]" />
        <StarIcon className="w-6 h-6 text-[#FF69B4]" />
      </div>

      {/* Popular Products */}
      <section className="max-w-7xl mx-auto px-4 py-8">
        <PixelBox title="♥ POPULAR PRODUCTS ♥" color="#00BFFF">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {popularProducts.map((product) => (
              <ProductCard 
                key={product.id} 
                {...product}
                onAddToCart={() => onAddToCart(product)}
                onToggleLike={() => onToggleLike(product.id)}
                isLiked={likedProducts.has(product.id)}
              />
            ))}
          </div>
        </PixelBox>
      </section>
    </>
  );
}
