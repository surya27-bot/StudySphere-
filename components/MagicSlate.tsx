
import React, { useRef, useState, useEffect } from 'react';

const MagicSlate: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isPainting, setIsPainting] = useState(false);
  const [penColor, setPenColor] = useState('#000000');
  const [penSize, setPenSize] = useState('5');

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const resize = () => {
      const parent = canvas.parentElement;
      if (parent) {
        // Save current content
        const tempImage = canvas.toDataURL();
        canvas.width = parent.clientWidth;
        canvas.height = 400;
        
        // Restore content after resize
        const ctx = canvas.getContext('2d');
        if (ctx) {
          const img = new Image();
          img.src = tempImage;
          img.onload = () => ctx.drawImage(img, 0, 0);
        }
      }
    };

    resize();
    window.addEventListener('resize', resize);
    return () => window.removeEventListener('resize', resize);
  }, []);

  const startPosition = (e: React.MouseEvent | React.TouchEvent) => {
    setIsPainting(true);
    draw(e);
  };

  const finishedPosition = () => {
    setIsPainting(false);
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (ctx) ctx.beginPath();
  };

  const draw = (e: React.MouseEvent | React.TouchEvent) => {
    if (!isPainting) return;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;

    ctx.lineWidth = parseInt(penSize);
    ctx.lineCap = 'round';
    ctx.strokeStyle = penColor;

    let clientX, clientY;
    if ('touches' in e) {
      clientX = e.touches[0].clientX;
      clientY = e.touches[0].clientY;
    } else {
      clientX = e.clientX;
      clientY = e.clientY;
    }

    const rect = canvas.getBoundingClientRect();
    const x = clientX - rect.left;
    const y = clientY - rect.top;

    ctx.lineTo(x, y);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(x, y);
  };

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (canvas && ctx) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
  };

  return (
    <div className="space-y-4">
      <p className="text-slate-600 text-sm">Practice writing alphabets, numbers, or just draw for fun! ✏️</p>
      
      <div className="bg-slate-100 p-3 rounded-xl flex flex-wrap items-center gap-4 border border-slate-200 shadow-sm">
        <div className="flex items-center gap-2">
          <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Color:</label>
          <input 
            type="color" 
            value={penColor}
            onChange={(e) => setPenColor(e.target.value)}
            className="cursor-pointer h-8 w-10 rounded border-none bg-transparent"
          />
        </div>

        <div className="flex items-center gap-2">
          <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Size:</label>
          <select 
            value={penSize}
            onChange={(e) => setPenSize(e.target.value)}
            className="themed-input text-xs font-bold p-1 rounded border border-slate-300"
          >
            <option value="2">Thin</option>
            <option value="5">Normal</option>
            <option value="10">Thick</option>
          </select>
        </div>

        <button 
          onClick={clearCanvas}
          className="ml-auto bg-red-500 text-white px-4 py-1.5 rounded-lg text-xs font-bold hover:bg-red-600 transition-colors shadow-sm"
        >
          🗑️ Clear Slate
        </button>
      </div>

      <div className="border-2 border-slate-300 rounded-xl bg-white cursor-crosshair overflow-hidden touch-none shadow-inner">
        <canvas 
          ref={canvasRef}
          onMouseDown={startPosition}
          onMouseUp={finishedPosition}
          onMouseMove={draw}
          onMouseLeave={finishedPosition}
          onTouchStart={(e) => { e.preventDefault(); startPosition(e); }}
          onTouchEnd={finishedPosition}
          onTouchMove={(e) => { e.preventDefault(); draw(e); }}
          className="block w-full h-[400px]"
        />
      </div>
    </div>
  );
};

export default MagicSlate;
