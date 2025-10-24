import { ImageWithFallback } from './figma/ImageWithFallback';
import { HeartIcon, CartIcon } from './PixelIcons';

interface ProductCardProps {
  name: string;
  price: string;
  image: string;
  isNew?: boolean;
  onAddToCart: () => void;
  onToggleLike: () => void;
  isLiked: boolean;
}

export function ProductCard({ name, price, image, isNew = false, onAddToCart, onToggleLike, isLiked }: ProductCardProps) {
  return (
    <div className="relative bg-white border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,0.3)] hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,0.3)] hover:translate-x-1 hover:translate-y-1 transition-all duration-100">
      {isNew && (
        <div className="absolute -top-3 -left-3 bg-[#FF1493] text-white px-3 py-1 border-4 border-black z-10 rotate-[-5deg]">
          NEW!
        </div>
      )}
      
      <div className="aspect-square overflow-hidden border-b-4 border-black relative">
        <ImageWithFallback
          src={image}
          alt={name}
          className="w-full h-full object-cover"
        />
      </div>
      
      <div className="p-4 space-y-3">
        <h3 className="text-sm tracking-tight">{name}</h3>
        
        <div className="flex items-center justify-between">
          <span className="text-[#FF1493]">{price}</span>
          <button 
            onClick={onToggleLike}
            className={`p-2 border-4 border-black transition-colors ${
              isLiked 
                ? 'bg-[#FF1493] hover:bg-[#C71585]' 
                : 'bg-[#FFD700] hover:bg-[#FFC700]'
            }`}
          >
            <HeartIcon className={`w-4 h-4 ${isLiked ? 'text-white' : 'text-black'}`} />
          </button>
        </div>

        <button 
          onClick={onAddToCart}
          className="w-full bg-[#00BFFF] text-white px-4 py-2 border-4 border-black hover:bg-[#0099CC] transition-colors flex items-center justify-center gap-2 shadow-[4px_4px_0px_0px_rgba(0,0,0,0.3)] hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,0.3)] hover:translate-x-0.5 hover:translate-y-0.5 text-xs"
        >
          <CartIcon className="w-4 h-4" />
          ADD TO CART
        </button>
      </div>
    </div>
  );
}
