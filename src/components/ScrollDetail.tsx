import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, ZoomIn, ZoomOut, Move, Info, X } from 'lucide-react';

interface ScrollSectionProps {
  imageSrc: string;
  title: string;
  description: string;
  details: {
    x: number;
    y: number;
    label: string;
    text: string;
  }[];
}

export const ScrollDetail: React.FC<ScrollSectionProps> = ({ imageSrc, title, description, details }) => {
  const [isZoomed, setIsZoomed] = useState(false);
  const [selectedPoint, setSelectedPoint] = useState<typeof details[0] | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const [dragConstraints, setDragConstraints] = useState({ top: 0, left: 0, right: 0, bottom: 0 });

  const calculateConstraints = () => {
    if (containerRef.current && imgRef.current) {
        const containerRect = containerRef.current.getBoundingClientRect();
        const imgRect = imgRef.current.getBoundingClientRect();
        
        // At 2.5x scale, the image is much larger
        const scale = 2.5;
        const scaledWidth = imgRect.width * scale;
        const scaledHeight = imgRect.height * scale;
        
        // We allow dragging up to the edges of the scaled image
        // The constraint is relative to the original center position
        const limitX = Math.max(0, (scaledWidth - containerRect.width) / 2);
        const limitY = Math.max(0, (scaledHeight - containerRect.height) / 2);
        
        setDragConstraints({
            left: -limitX,
            right: limitX,
            top: -limitY,
            bottom: limitY
        });
    }
  };

  const toggleZoom = () => {
    const nextZoom = !isZoomed;
    setIsZoomed(nextZoom);
    if (nextZoom) {
        // Delay calculation slightly to allow re-render/ref check if needed, 
        // though framer-motion helps handle layout sync.
        setTimeout(calculateConstraints, 50);
    }
  };

  return (
    <div className="my-16 p-8 border border-brand-border bg-brand-bg-cream shadow-sm relative overflow-hidden rounded-sm hover:shadow-md transition-shadow uppercase tracking-tight">
      <div className="mb-8 border-l-4 border-brand-red pl-6">
        <h3 className="text-3xl font-serif text-brand-dark mb-4 tracking-tight italic normal-case">
          {title}
        </h3>
        <p className="text-brand-dark/70 leading-relaxed italic text-sm normal-case">
          {description}
        </p>
      </div>

      <div 
        ref={containerRef}
        className={`relative group overflow-hidden flex items-center justify-center ${isZoomed ? 'cursor-grab active:cursor-grabbing' : 'cursor-crosshair'}`}
        style={{ height: '550px' }}
      >
        <motion.div 
          className="relative inline-flex items-center justify-center p-4"
          animate={{ 
            scale: isZoomed ? 2.5 : 1,
            x: isZoomed ? undefined : 0,
            y: isZoomed ? undefined : 0
          }}
          drag={isZoomed}
          dragConstraints={dragConstraints}
          dragElastic={0.05}
          dragMomentum={false}
          transition={{ type: 'spring', stiffness: 300, damping: 30 }}
        >
          <div className="relative inline-block border border-white/10 shadow-2xl">
            <img 
              ref={imgRef}
              src={imageSrc} 
              alt={title}
              className="block max-w-[85vw] max-h-[500px] w-auto h-auto select-none pointer-events-none"
              onLoad={() => {
                if (isZoomed) calculateConstraints();
              }}
              referrerPolicy="no-referrer"
            />
            
            {/* Interactive Hotspots */}
            {details.map((point, idx) => (
              <motion.button
                key={idx}
                className={`absolute w-8 h-8 rounded-full bg-brand-red text-white flex items-center justify-center shadow-xl border border-white/20 hover:scale-125 transition-transform z-20 ${isZoomed ? 'opacity-40 hover:opacity-100' : 'opacity-100'}`}
                style={{ top: `${point.y}%`, left: `${point.x}%`, transform: 'translate(-50%, -50%)' }}
                onClick={(e) => {
                    e.stopPropagation();
                    setSelectedPoint(point);
                }}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.5 + idx * 0.1 }}
              >
                <Search size={14} />
              </motion.button>
            ))}
          </div>
        </motion.div>

        <div className="absolute top-4 right-4 flex gap-2 z-30">
            <button 
                onClick={toggleZoom}
                className="p-2 bg-brand-dark text-white rounded-sm shadow-xl hover:bg-brand-heavy transition-colors border border-white/10"
                title={isZoomed ? "Zoom Out" : "Zoom In"}
            >
                {isZoomed ? <ZoomOut size={16} /> : <ZoomIn size={16} />}
            </button>
        </div>
        
        {isZoomed && (
             <div className="absolute bottom-4 left-1/2 -translate-x-1/2 px-4 py-2 bg-brand-dark/90 text-white text-[10px] rounded-full flex items-center gap-2 shadow-2xl border border-white/10 uppercase tracking-widest backdrop-blur-sm pointer-events-none">
                <Move size={12} className="text-brand-red" /> Hold and move to explore details
             </div>
        )}
      </div>

      <AnimatePresence>
        {selectedPoint && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="mt-6 p-6 bg-white border-l-4 border-brand-red shadow-xl relative rounded-sm"
          >
            <button 
                onClick={() => setSelectedPoint(null)}
                className="absolute top-2 right-2 text-brand-dark/30 hover:text-brand-red transition-colors"
            >
                <X size={20} />
            </button>
            <h4 className="text-lg font-bold text-brand-dark mb-2 tracking-widest">{selectedPoint.label}</h4>
            <div className="text-brand-dark/80 leading-relaxed font-serif text-sm normal-case underline decoration-brand-border/30 underline-offset-4">
                {selectedPoint.text}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
