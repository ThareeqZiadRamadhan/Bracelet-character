interface PixelBoxProps {
  children: React.ReactNode;
  title?: string;
  color?: string;
}

export function PixelBox({ children, title, color = '#FFEB3B' }: PixelBoxProps) {
  return (
    <div className="relative">
      {title && (
        <div 
          className="inline-block px-6 py-3 border-4 border-black -mb-0.5 relative z-10 ml-8"
          style={{ backgroundColor: color }}
        >
          <h2 className="text-sm tracking-tight">{title}</h2>
        </div>
      )}
      <div className="bg-white border-4 border-black p-8 shadow-[12px_12px_0px_0px_rgba(0,0,0,0.3)]">
        {children}
      </div>
    </div>
  );
}
