export function RetroGrid() {
  return (
    <div 
      className="absolute inset-0 overflow-hidden pointer-events-none"
      style={{ 
        perspective: '490px',
        // ماسک برای محو کردن 15 درصد بالا و 15 درصد پایین
        WebkitMaskImage: "linear-gradient(to bottom, transparent 0%, black 15%, black 85%, transparent 100%)",
        maskImage: "linear-gradient(to bottom, transparent 0%, black 15%, black 85%, transparent 100%)"
      }}
    >
      {/* لایه چرخیده گرید */}
      <div 
        className="absolute inset-0 w-full h-full"
        style={{ transform: 'rotateX(63deg)' }}
      >
        {/* لایه حرکت‌کننده گرید با رنگ بسیار روشن */}
        <div 
          className="absolute inset-0 w-full h-full animate-[grid-move_4s_linear_infinite] 
                     [background-image:linear-gradient(to_right,rgba(0,0,0,0.1)_1px,transparent_1px),linear-gradient(to_bottom,rgba(0,0,0,0.1)_1px,transparent_1px)] 
                     dark:[background-image:linear-gradient(to_right,rgba(255,255,255,0.1)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.1)_1px,transparent_1px)] 
                     [background-size:62px_62px]"
        />
      </div>
    </div>
  );
}