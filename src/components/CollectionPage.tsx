import { PixelBox } from './PixelBox';
import { ProductCard } from './ProductCard';
import { StarIcon, HeartIcon } from './PixelIcons';

interface Product {
  id: string;
  name: string;
  price: string;
  image: string;
  isNew?: boolean;
}

interface CollectionPageProps {
  allProducts: Product[];
  onAddToCart: (product: Product) => void;
  onToggleLike: (productId: string) => void;
  likedProducts: Set<string>;
}

export function CollectionPage({ allProducts, onAddToCart, onToggleLike, likedProducts }: CollectionPageProps) {
  return (
    <section className="max-w-7xl mx-auto px-4 py-12 space-y-8">
      {/* Header */}
      <div className="bg-[#FFD700] border-8 border-black p-8 text-center relative shadow-[16px_16px_0px_0px_rgba(0,0,0,0.4)]">
        <div className="absolute -top-4 -left-4">
          <StarIcon className="w-10 h-10 text-[#FF1493]" />
        </div>
        <div className="absolute -top-4 -right-4">
          <StarIcon className="w-10 h-10 text-[#00BFFF]" />
        </div>
        <div className="absolute -bottom-4 -left-4">
          <HeartIcon className="w-10 h-10 text-[#FF69B4]" />
        </div>
        <div className="absolute -bottom-4 -right-4">
          <HeartIcon className="w-10 h-10 text-[#FF69B4]" />
        </div>
        
        <div className="space-y-4">
          <h2 className="text-2xl sm:text-3xl text-black">FULL COLLECTION</h2>
          <p className="text-xs sm:text-sm text-black max-w-2xl mx-auto leading-relaxed">
            EXPLORE ALL OUR MAGICAL BRACELETS AND START YOUR ADVENTURE!
          </p>
        </div>
      </div>

      {/* Stats Bar */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white border-4 border-black p-4 text-center shadow-[6px_6px_0px_0px_rgba(0,0,0,0.2)]">
          <div className="text-xl text-[#FF69B4] mb-1">{allProducts.length}</div>
          <div className="text-[10px]">TOTAL ITEMS</div>
        </div>
        <div className="bg-white border-4 border-black p-4 text-center shadow-[6px_6px_0px_0px_rgba(0,0,0,0.2)]">
          <div className="text-xl text-[#00BFFF] mb-1">{allProducts.filter(p => p.isNew).length}</div>
          <div className="text-[10px]">NEW ARRIVALS</div>
        </div>
        <div className="bg-white border-4 border-black p-4 text-center shadow-[6px_6px_0px_0px_rgba(0,0,0,0.2)]">
          <div className="text-xl text-[#FFD700] mb-1">{likedProducts.size}</div>
          <div className="text-[10px]">FAVORITES</div>
        </div>
        <div className="bg-white border-4 border-black p-4 text-center shadow-[6px_6px_0px_0px_rgba(0,0,0,0.2)]">
          <div className="text-xl text-[#FF1493] mb-1">★★★★★</div>
          <div className="text-[10px]">QUALITY</div>
        </div>
      </div>

      {/* All Products */}
      <PixelBox title="★ ALL BRACELETS ★" color="#00BFFF">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {allProducts.map((product) => (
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

      {/* Bottom CTA */}
      <div className="bg-[#FF69B4] border-8 border-black p-8 text-center shadow-[12px_12px_0px_0px_rgba(0,0,0,0.3)]">
        <div className="space-y-4">
          <div className="flex justify-center gap-3">
            <StarIcon className="w-8 h-8 text-white" />
            <HeartIcon className="w-8 h-8 text-[#FFD700]" />
            <StarIcon className="w-8 h-8 text-white" />
          </div>
          <h3 className="text-lg text-white">LIKE WHAT YOU SEE?</h3>
          <p className="text-xs text-white opacity-90 max-w-xl mx-auto leading-relaxed">
            EACH BRACELET IS HANDCRAFTED WITH LOVE. ADD YOUR FAVORITES TO CART AND LEVEL UP YOUR STYLE!
          </p>
        </div>
      </div>
    </section>
  );
}
