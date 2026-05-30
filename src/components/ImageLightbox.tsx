import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ZoomIn, ZoomOut, Move, X, Maximize2 } from 'lucide-react';

interface ImageLightboxProps {
    src: string;
    alt: string;
    isOpen: boolean;
    onClose: () => void;
}

export const ImageLightbox: React.FC<ImageLightboxProps> = ({ src, alt, isOpen, onClose }) => {
    const [isZoomed, setIsZoomed] = useState(false);
    const containerRef = useRef<HTMLDivElement>(null);
    const imgRef = useRef<HTMLImageElement>(null);
    const [dragConstraints, setDragConstraints] = useState({ top: 0, left: 0, right: 0, bottom: 0 });

    useEffect(() => {
        if (!isOpen) {
            setIsZoomed(false);
        }
    }, [isOpen]);

    const calculateConstraints = () => {
        if (containerRef.current && imgRef.current) {
            const containerRect = containerRef.current.getBoundingClientRect();
            // Get the actual displayed size of the image within its contained bounds
            // We use properties that are less likely to be affected by the scale transform itself
            const imgWidth = imgRef.current.offsetWidth || imgRef.current.clientWidth;
            const imgHeight = imgRef.current.offsetHeight || imgRef.current.clientHeight;
            
            const scale = 2.5;
            const scaledWidth = imgWidth * scale;
            const scaledHeight = imgHeight * scale;
            
            // Allow dragging so edges can reach the container borders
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

    useEffect(() => {
        if (isZoomed) {
            // Initial calculation
            calculateConstraints();
            // Recalculate on window resize
            window.addEventListener('resize', calculateConstraints);
            return () => window.removeEventListener('resize', calculateConstraints);
        }
    }, [isZoomed]);

    const toggleZoom = (e: React.MouseEvent) => {
        e.stopPropagation();
        setIsZoomed(!isZoomed);
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="fixed inset-0 z-[100] bg-brand-heavy/98 h-screen w-screen flex flex-col items-center justify-center backdrop-blur-xl p-0"
                >
                    {/* Header */}
                    <div className="absolute top-0 left-0 w-full p-6 flex justify-between items-start z-50 pointer-events-none">
                        <div className="flex flex-col bg-brand-dark/40 p-4 backdrop-blur-md border-l-2 border-brand-red">
                            <span className="text-brand-red text-[10px] font-bold uppercase tracking-widest">Masterwork Observation</span>
                            <h3 className="text-white font-serif text-2xl italic tracking-tight">{alt}</h3>
                        </div>
                        <div className="flex gap-4 pointer-events-auto">
                            <button 
                                onClick={toggleZoom}
                                className="p-4 bg-white/10 hover:bg-white/20 text-white rounded-full transition-colors backdrop-blur-md border border-white/10 shadow-2xl"
                                title={isZoomed ? "Zoom Out" : "Zoom In"}
                            >
                                {isZoomed ? <ZoomOut size={24} /> : <ZoomIn size={24} />}
                            </button>
                            <button 
                                onClick={onClose}
                                className="p-4 bg-brand-red hover:bg-red-700 text-white rounded-full transition-colors shadow-2xl scale-110"
                            >
                                <X size={28} />
                            </button>
                        </div>
                    </div>

                    {/* Image Container */}
                    <div 
                        ref={containerRef}
                        className={`w-full h-full flex items-center justify-center overflow-hidden relative ${isZoomed ? 'cursor-grab active:cursor-grabbing' : 'cursor-zoom-in'}`}
                        onClick={(e) => {
                            if (!isZoomed) {
                                toggleZoom(e);
                            } else if (e.target === containerRef.current) {
                                onClose();
                            }
                        }}
                    >
                        <motion.div 
                            className="relative flex items-center justify-center touch-none"
                            animate={{ 
                                scale: isZoomed ? 2.5 : 1,
                                x: !isZoomed ? 0 : undefined,
                                y: !isZoomed ? 0 : undefined
                            }}
                            drag={isZoomed}
                            dragConstraints={dragConstraints}
                            dragElastic={0.2}
                            dragMomentum={true}
                            transition={{ type: 'spring', stiffness: 200, damping: 30 }}
                            onClick={(e) => {
                                if (isZoomed) {
                                    e.stopPropagation();
                                }
                            }}
                        >
                            <img 
                                ref={imgRef}
                                src={src} 
                                alt={alt}
                                draggable="false"
                                onDragStart={(e) => e.preventDefault()}
                                className="max-w-[70vw] max-h-[70vh] md:max-w-[85vw] md:max-h-[85vh] w-auto h-auto object-contain select-none shadow-[0_0_100px_rgba(0,0,0,0.5)] rounded-sm border border-white/5 pointer-events-none"
                                style={{ transformOrigin: 'center' }}
                                onLoad={calculateConstraints}
                                referrerPolicy="no-referrer"
                            />
                        </motion.div>

                        {isZoomed && (
                            <div className="absolute bottom-12 left-1/2 -translate-x-1/2 px-6 py-3 bg-brand-dark/90 text-white text-[10px] rounded-full flex items-center gap-3 shadow-2xl border border-white/10 uppercase tracking-[0.2em] backdrop-blur-sm pointer-events-none">
                                <Move size={14} className="text-brand-red animate-pulse" /> Use Mouse/Touch to Explore
                            </div>
                        )}
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};

interface ZoomableImageProps {
    src: string;
    alt: string;
    className?: string;
    objectPosition?: string;
}

export const ZoomableImage: React.FC<ZoomableImageProps> = ({ src, alt, className, objectPosition }) => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <>
            <div 
                className={`relative group cursor-pointer overflow-hidden ${className}`}
                onClick={() => setIsOpen(true)}
            >
                <img 
                    src={src} 
                    alt={alt} 
                    draggable="false"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    style={{ objectPosition }}
                    referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-brand-heavy/0 group-hover:bg-brand-heavy/20 transition-all flex items-center justify-center">
                    <motion.div 
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileHover={{ opacity: 1, scale: 1 }}
                        className="bg-brand-red text-white p-3 rounded-full shadow-2xl"
                    >
                        <Maximize2 size={20} />
                    </motion.div>
                </div>
            </div>
            <ImageLightbox src={src} alt={alt} isOpen={isOpen} onClose={() => setIsOpen(false)} />
        </>
    );
};
