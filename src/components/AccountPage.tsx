import { PixelBox } from './PixelBox';
import { PixelButton } from './PixelButton';
import { HeartIcon, StarIcon } from './PixelIcons';

export function AccountPage() {
  return (
    <section className="max-w-7xl mx-auto px-4 py-12 space-y-8">
      <PixelBox title="★ MY ACCOUNT ★" color="#00BFFF">
        <div className="space-y-8">
          {/* Profile Section */}
          <div className="bg-[#FFF5E1] border-4 border-black p-6 space-y-4">
            <div className="flex items-center gap-4 flex-wrap">
              <div className="w-20 h-20 bg-[#FF69B4] border-4 border-black flex items-center justify-center">
                <span className="text-3xl text-white">P1</span>
              </div>
              <div>
                <h3 className="text-lg">PLAYER ONE</h3>
                <p className="text-xs opacity-70">LEVEL 5 COLLECTOR</p>
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-white border-4 border-black p-6 text-center space-y-2 shadow-[6px_6px_0px_0px_rgba(0,0,0,0.2)]">
              <HeartIcon className="w-8 h-8 mx-auto text-[#FF69B4]" />
              <div className="text-2xl text-[#FF1493]">12</div>
              <div className="text-xs">FAVORITES</div>
            </div>

            <div className="bg-white border-4 border-black p-6 text-center space-y-2 shadow-[6px_6px_0px_0px_rgba(0,0,0,0.2)]">
              <StarIcon className="w-8 h-8 mx-auto text-[#FFD700]" />
              <div className="text-2xl text-[#FFD700]">8</div>
              <div className="text-xs">PURCHASES</div>
            </div>

            <div className="bg-white border-4 border-black p-6 text-center space-y-2 shadow-[6px_6px_0px_0px_rgba(0,0,0,0.2)]">
              <div className="text-2xl text-[#00BFFF]">★★★★★</div>
              <div className="text-2xl text-[#00BFFF]">500</div>
              <div className="text-xs">XP POINTS</div>
            </div>
          </div>

          {/* Account Actions */}
          <div className="space-y-4">
            <h3 className="text-sm mb-4">ACCOUNT SETTINGS</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <button className="bg-white border-4 border-black p-4 text-left hover:bg-[#FFF5E1] transition-colors shadow-[4px_4px_0px_0px_rgba(0,0,0,0.2)] text-xs">
                ► EDIT PROFILE
              </button>
              <button className="bg-white border-4 border-black p-4 text-left hover:bg-[#FFF5E1] transition-colors shadow-[4px_4px_0px_0px_rgba(0,0,0,0.2)] text-xs">
                ► ORDER HISTORY
              </button>
              <button className="bg-white border-4 border-black p-4 text-left hover:bg-[#FFF5E1] transition-colors shadow-[4px_4px_0px_0px_rgba(0,0,0,0.2)] text-xs">
                ► SAVED ADDRESSES
              </button>
              <button className="bg-white border-4 border-black p-4 text-left hover:bg-[#FFF5E1] transition-colors shadow-[4px_4px_0px_0px_rgba(0,0,0,0.2)] text-xs">
                ► PAYMENT METHODS
              </button>
            </div>
          </div>

          {/* Achievements */}
          <div className="bg-[#FFD700] border-4 border-black p-6 space-y-4">
            <h3 className="text-sm">ACHIEVEMENTS UNLOCKED</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              <div className="bg-white border-4 border-black p-3 text-center space-y-2">
                <StarIcon className="w-6 h-6 mx-auto text-[#FFD700]" />
                <div className="text-[10px]">FIRST PURCHASE</div>
              </div>
              <div className="bg-white border-4 border-black p-3 text-center space-y-2">
                <HeartIcon className="w-6 h-6 mx-auto text-[#FF69B4]" />
                <div className="text-[10px]">STYLE MASTER</div>
              </div>
              <div className="bg-white border-4 border-black p-3 text-center space-y-2">
                <StarIcon className="w-6 h-6 mx-auto text-[#00BFFF]" />
                <div className="text-[10px]">COLLECTOR</div>
              </div>
              <div className="bg-gray-300 border-4 border-black p-3 text-center space-y-2 opacity-50">
                <div className="text-[10px]">LOCKED</div>
              </div>
            </div>
          </div>

          <div className="flex justify-center pt-4">
            <PixelButton variant="secondary">
              SIGN OUT
            </PixelButton>
          </div>
        </div>
      </PixelBox>
    </section>
  );
}
