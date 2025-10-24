import { PixelBox } from './PixelBox';
import { StarIcon, HeartIcon, CloudIcon } from './PixelIcons';

export function AboutPage() {
  return (
    <section className="max-w-7xl mx-auto px-4 py-12 space-y-8">
      {/* Main About */}
      <PixelBox title="★ ABOUT US ★" color="#FFD700">
        <div className="space-y-6">
          <div className="flex justify-center mb-6">
            <div className="flex gap-4">
              <HeartIcon className="w-12 h-12 text-[#FF69B4]" />
              <StarIcon className="w-12 h-12 text-[#FFD700]" />
              <HeartIcon className="w-12 h-12 text-[#00BFFF]" />
            </div>
          </div>

          <h3 className="text-center text-lg mb-4">WELCOME TO BRACELET QUEST!</h3>
          
          <p className="text-xs leading-relaxed text-center max-w-3xl mx-auto mb-6">
            EMBARK ON AN EPIC ADVENTURE TO COLLECT THE RAREST AND MOST STYLISH BRACELETS 
            IN THE PIXEL REALM! SINCE 2025, WE'VE BEEN CRAFTING UNIQUE ACCESSORIES THAT 
            COMBINE RETRO GAMING NOSTALGIA WITH MODERN FASHION.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
            <div className="bg-[#FF69B4] border-4 border-black p-6 text-center space-y-3 shadow-[8px_8px_0px_0px_rgba(0,0,0,0.2)]">
              <HeartIcon className="w-8 h-8 mx-auto text-white" />
              <h4 className="text-white text-xs">HANDCRAFTED</h4>
              <p className="text-white text-[10px] leading-relaxed opacity-90">
                EACH BRACELET IS CAREFULLY MADE WITH LOVE AND PIXEL PERFECT PRECISION
              </p>
            </div>

            <div className="bg-[#00BFFF] border-4 border-black p-6 text-center space-y-3 shadow-[8px_8px_0px_0px_rgba(0,0,0,0.2)]">
              <StarIcon className="w-8 h-8 mx-auto text-white" />
              <h4 className="text-white text-xs">UNIQUE DESIGNS</h4>
              <p className="text-white text-[10px] leading-relaxed opacity-90">
                DISCOVER EXCLUSIVE PATTERNS INSPIRED BY CLASSIC 8-BIT ADVENTURES
              </p>
            </div>

            <div className="bg-[#FFD700] border-4 border-black p-6 text-center space-y-3 shadow-[8px_8px_0px_0px_rgba(0,0,0,0.2)]">
              <CloudIcon className="w-10 h-8 mx-auto text-black" />
              <h4 className="text-black text-xs">QUALITY FIRST</h4>
              <p className="text-black text-[10px] leading-relaxed opacity-90">
                PREMIUM MATERIALS THAT LEVEL UP YOUR STYLE AND STAND THE TEST OF TIME
              </p>
            </div>
          </div>
        </div>
      </PixelBox>

      {/* Our Story */}
      <PixelBox title="♥ OUR STORY ♥" color="#FF69B4">
        <div className="space-y-4 text-xs leading-relaxed max-w-3xl mx-auto">
          <p>
            ONCE UPON A TIME IN THE PIXEL REALM, A GROUP OF GAMING ENTHUSIASTS 
            AND JEWELRY ARTISANS JOINED FORCES TO CREATE SOMETHING MAGICAL. 
            THEY DREAMED OF BRINGING THE JOY AND NOSTALGIA OF CLASSIC VIDEO 
            GAMES TO THE WORLD OF FASHION.
          </p>
          
          <p>
            AFTER COUNTLESS HOURS OF CRAFTING, EXPERIMENTING, AND PIXEL PUSHING, 
            BRACELET QUEST WAS BORN! WE BELIEVE THAT ACCESSORIES SHOULD BE MORE 
            THAN JUST DECORATIONS - THEY SHOULD TELL A STORY, SPARK JOY, AND 
            REMIND YOU OF THE SIMPLE PLEASURES OF PLAY.
          </p>

          <p>
            TODAY, WE CONTINUE OUR QUEST TO BRING UNIQUE, HIGH-QUALITY BRACELETS 
            TO COLLECTORS AND FASHION ADVENTURERS AROUND THE WORLD. EACH PIECE 
            IS A TRIBUTE TO THE GOLDEN AGE OF GAMING AND A CELEBRATION OF 
            INDIVIDUAL STYLE.
          </p>

          <div className="text-center mt-6 pt-6 border-t-4 border-black">
            <p className="text-[#FF1493]">THANK YOU FOR JOINING US ON THIS ADVENTURE!</p>
          </div>
        </div>
      </PixelBox>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white border-4 border-black p-6 text-center shadow-[6px_6px_0px_0px_rgba(0,0,0,0.2)]">
          <div className="text-2xl text-[#FF69B4] mb-2">1000+</div>
          <div className="text-[10px]">HAPPY CUSTOMERS</div>
        </div>
        <div className="bg-white border-4 border-black p-6 text-center shadow-[6px_6px_0px_0px_rgba(0,0,0,0.2)]">
          <div className="text-2xl text-[#00BFFF] mb-2">50+</div>
          <div className="text-[10px]">UNIQUE DESIGNS</div>
        </div>
        <div className="bg-white border-4 border-black p-6 text-center shadow-[6px_6px_0px_0px_rgba(0,0,0,0.2)]">
          <div className="text-2xl text-[#FFD700] mb-2">100%</div>
          <div className="text-[10px]">HANDCRAFTED</div>
        </div>
        <div className="bg-white border-4 border-black p-6 text-center shadow-[6px_6px_0px_0px_rgba(0,0,0,0.2)]">
          <div className="text-2xl text-[#FF1493] mb-2">★★★★★</div>
          <div className="text-[10px]">5-STAR RATED</div>
        </div>
      </div>
    </section>
  );
}
