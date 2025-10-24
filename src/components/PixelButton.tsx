interface PixelButtonProps {
  children: React.ReactNode;
  onClick?: (e?: React.MouseEvent<HTMLButtonElement>) => void;
  variant?: 'primary' | 'secondary' | 'accent';
  icon?: React.ReactNode;
  type?: 'button' | 'submit' | 'reset';
}

export function PixelButton({ 
  children, 
  onClick, 
  variant = 'primary', 
  icon,
  type = 'button'
}: PixelButtonProps) {
  const variants = {
    primary: 'bg-[#FFD700] text-black hover:bg-[#FFC700] border-[#CC8800]',
    secondary: 'bg-[#FF69B4] text-white hover:bg-[#FF1493] border-[#C71585]',
    accent: 'bg-[#00BFFF] text-white hover:bg-[#0099CC] border-[#0077AA]',
  };

  return (
    <button
     type={type}
      onClick={onClick}
      className={`
        ${variants[variant]}
        px-4 py-2 border-4 
        shadow-[4px_4px_0px_0px_rgba(0,0,0,0.3)]
        hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,0.3)]
        hover:translate-x-0.5 hover:translate-y-0.5
        transition-all duration-100
        flex items-center gap-2
        pixel-corners
      `}
      style={{ imageRendering: 'pixelated' }}
    >
      {icon && <span className="inline-block">{icon}</span>}
      <span>{children}</span>
    </button>
  );
}
