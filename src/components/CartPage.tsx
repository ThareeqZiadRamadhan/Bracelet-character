import { PixelButton } from './PixelButton';
import { PixelBox } from './PixelBox';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { StarIcon } from './PixelIcons';

interface CartItem {
  id: string;
  name: string;
  price: string;
  image: string;
  quantity: number;
}

interface CartPageProps {
  cartItems: CartItem[];
  onUpdateQuantity: (id: string, quantity: number) => void;
  onRemoveItem: (id: string) => void;
}

export function CartPage({ cartItems, onUpdateQuantity, onRemoveItem }: CartPageProps) {
  const calculateTotal = () => {
    return cartItems.reduce((total, item) => {
      const price = parseFloat(item.price.replace('$', ''));
      return total + (price * item.quantity);
    }, 0).toFixed(2);
  };

  if (cartItems.length === 0) {
    return (
      <section className="max-w-7xl mx-auto px-4 py-12">
        <PixelBox title="♥ YOUR CART ♥" color="#FF69B4">
          <div className="text-center py-16 space-y-6">
            <div className="flex justify-center">
              <StarIcon className="w-16 h-16 text-[#FFD700]" />
            </div>
            <h3 className="text-xl">YOUR CART IS EMPTY!</h3>
            <p className="text-xs opacity-70">ADD SOME BRACELETS TO START YOUR COLLECTION</p>
          </div>
        </PixelBox>
      </section>
    );
  }

  return (
    <section className="max-w-7xl mx-auto px-4 py-12">
      <PixelBox title="♥ YOUR CART ♥" color="#FF69B4">
        <div className="space-y-6">
          {cartItems.map((item) => (
            <div 
              key={item.id} 
              className="bg-[#FFF5E1] border-4 border-black p-4 flex gap-4 flex-col sm:flex-row items-start sm:items-center shadow-[4px_4px_0px_0px_rgba(0,0,0,0.2)]"
            >
              <div className="w-24 h-24 border-4 border-black overflow-hidden shrink-0">
                <ImageWithFallback
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover"
                />
              </div>
              
              <div className="flex-1 space-y-2">
                <h3 className="text-sm">{item.name}</h3>
                <p className="text-xs text-[#FF1493]">{item.price}</p>
              </div>

              <div className="flex items-center gap-2 flex-wrap">
                <button
                  onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                  className="bg-[#00BFFF] text-white px-3 py-1 border-4 border-black hover:bg-[#0099CC] transition-colors"
                  disabled={item.quantity <= 1}
                >
                  -
                </button>
                <span className="px-4 py-1 bg-white border-4 border-black min-w-12 text-center text-xs">
                  {item.quantity}
                </span>
                <button
                  onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                  className="bg-[#00BFFF] text-white px-3 py-1 border-4 border-black hover:bg-[#0099CC] transition-colors"
                >
                  +
                </button>
                <button
                  onClick={() => onRemoveItem(item.id)}
                  className="bg-[#FF1493] text-white px-3 py-1 border-4 border-black hover:bg-[#C71585] transition-colors ml-2 text-xs"
                >
                  REMOVE
                </button>
              </div>
            </div>
          ))}

          <div className="border-t-4 border-black pt-6 mt-6">
            <div className="flex justify-between items-center mb-6 bg-[#FFD700] p-4 border-4 border-black">
              <span className="text-xl">TOTAL:</span>
              <span className="text-xl text-[#FF1493]">${calculateTotal()}</span>
            </div>
            
            <div className="flex gap-4 flex-wrap justify-end">
              <PixelButton variant="accent">
                CONTINUE SHOPPING
              </PixelButton>
              <PixelButton variant="secondary">
                CHECKOUT
              </PixelButton>
            </div>
          </div>
        </div>
      </PixelBox>
    </section>
  );
}
