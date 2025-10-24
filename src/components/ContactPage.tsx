import { useState } from 'react';
import { PixelBox } from './PixelBox';
import { PixelButton } from './PixelButton';
import { StarIcon, HeartIcon } from './PixelIcons';
import { toast } from 'sonner';

export function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name || !formData.email || !formData.message) {
      toast.error('Please fill in all required fields!', {
        style: { fontFamily: '"Press Start 2P", cursive', fontSize: '10px' }
      });
      return;
    }

    toast.success('Message sent! We\'ll get back to you soon! ♥', {
      style: { fontFamily: '"Press Start 2P", cursive', fontSize: '10px' }
    });
    
    // Reset form
    setFormData({
      name: '',
      email: '',
      subject: '',
      message: '',
    });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      {/* Header */}
      <div className="text-center mb-12">
        <div className="flex justify-center gap-4 mb-6">
          <StarIcon className="w-10 h-10 text-[#FFD700]" />
          <HeartIcon className="w-10 h-10 text-[#FF69B4]" />
          <StarIcon className="w-10 h-10 text-[#00BFFF]" />
        </div>
        <h1 className="text-2xl sm:text-3xl text-black mb-4">CONTACT US</h1>
        <p className="text-xs sm:text-sm text-black max-w-2xl mx-auto">
          GOT QUESTIONS? WE'D LOVE TO HEAR FROM YOU!
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Contact Form */}
        <PixelBox title="★ SEND MESSAGE ★" color="#FF69B4">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-xs text-black mb-2">NAME *</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-white border-4 border-black text-xs"
                placeholder="ENTER YOUR NAME"
                style={{ 
                  imageRendering: 'pixelated',
                  fontFamily: '"Press Start 2P", cursive'
                }}
              />
            </div>

            <div>
              <label className="block text-xs text-black mb-2">EMAIL *</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-white border-4 border-black text-xs"
                placeholder="YOUR@EMAIL.COM"
                style={{ 
                  imageRendering: 'pixelated',
                  fontFamily: '"Press Start 2P", cursive'
                }}
              />
            </div>

            <div>
              <label className="block text-xs text-black mb-2">SUBJECT</label>
              <input
                type="text"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-white border-4 border-black text-xs"
                placeholder="WHAT'S THIS ABOUT?"
                style={{ 
                  imageRendering: 'pixelated',
                  fontFamily: '"Press Start 2P", cursive'
                }}
              />
            </div>

            <div>
              <label className="block text-xs text-black mb-2">MESSAGE *</label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                rows={6}
                className="w-full px-4 py-3 bg-white border-4 border-black text-xs resize-none"
                placeholder="TYPE YOUR MESSAGE HERE..."
                style={{ 
                  imageRendering: 'pixelated',
                  fontFamily: '"Press Start 2P", cursive'
                }}
              />
            </div>

            <PixelButton variant="accent" type="submit">
              SEND MESSAGE ★
            </PixelButton>
          </form>
        </PixelBox>

        {/* Contact Info */}
        <div className="space-y-8">
          <PixelBox title="♥ GET IN TOUCH ♥" color="#00BFFF">
            <div className="space-y-6">
              <div className="p-4 bg-white border-4 border-black">
                <h3 className="text-xs text-black mb-2">📧 EMAIL</h3>
                <p className="text-[10px] text-black">
                  HELLO@BRACELETQUEST.COM
                </p>
              </div>

              <div className="p-4 bg-white border-4 border-black">
                <h3 className="text-xs text-black mb-2">📱 PHONE</h3>
                <p className="text-[10px] text-black">
                  1-800-BRACELET
                </p>
              </div>

              <div className="p-4 bg-white border-4 border-black">
                <h3 className="text-xs text-black mb-2">📍 ADDRESS</h3>
                <p className="text-[10px] text-black">
                  123 PIXEL AVENUE<br />
                  RETRO CITY, RC 80085<br />
                  8-BIT WORLD
                </p>
              </div>

              <div className="p-4 bg-white border-4 border-black">
                <h3 className="text-xs text-black mb-2">⏰ HOURS</h3>
                <p className="text-[10px] text-black">
                  MON-FRI: 9AM - 6PM<br />
                  SAT-SUN: 10AM - 4PM<br />
                  (PIXEL TIME ZONE)
                </p>
              </div>
            </div>
          </PixelBox>

          <PixelBox title="★ FAQ ★" color="#FFD700">
            <div className="space-y-4">
              <div className="p-4 bg-white border-4 border-black">
                <h3 className="text-xs text-black mb-2">Q: HOW LONG IS SHIPPING?</h3>
                <p className="text-[10px] text-black">
                  A: 3-5 BUSINESS DAYS FOR STANDARD!
                </p>
              </div>

              <div className="p-4 bg-white border-4 border-black">
                <h3 className="text-xs text-black mb-2">Q: CAN I RETURN ITEMS?</h3>
                <p className="text-[10px] text-black">
                  A: YES! 30 DAY RETURN POLICY!
                </p>
              </div>

              <div className="p-4 bg-white border-4 border-black">
                <h3 className="text-xs text-black mb-2">Q: DO YOU SHIP WORLDWIDE?</h3>
                <p className="text-[10px] text-black">
                  A: YES! WE SHIP TO ALL REALMS!
                </p>
              </div>
            </div>
          </PixelBox>
        </div>
      </div>
    </div>
  );
}
