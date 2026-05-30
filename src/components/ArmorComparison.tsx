import React from 'react';
import { motion } from 'motion/react';
import { Shield, Swords, Zap, ExternalLink } from 'lucide-react';
import { ZoomableImage } from './ImageLightbox';

export const ArmorComparison: React.FC = () => {
    return (
        <div className="w-full bg-brand-bg-cream rounded-sm border border-brand-border p-8 md:p-12 shadow-sm mb-32 relative overflow-hidden">
            {/* Header */}
            <div className="border-l-4 border-brand-red pl-6 mb-16 relative z-10">
                <h2 className="text-4xl font-serif text-brand-dark tracking-tight mb-2 uppercase italic">The Evolution of Steel</h2>
                <p className="text-brand-dark/50 text-sm italic font-serif">From the bulky Ō-yoroi of the Genkō War to the agile Tousei Guzoku of the Sengoku era</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 relative z-10">
                
                {/* Kamakura Section */}
                <motion.div 
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    className="flex flex-col bg-white border border-brand-border p-6 shadow-md"
                >
                    <div className="flex items-center justify-between mb-6">
                        <h3 className="text-2xl font-serif font-bold uppercase tracking-tighter">Ō-yoroi (Great Armor)</h3>
                        <span className="text-[10px] font-bold bg-brand-red text-white px-3 py-1 rounded-sm tracking-widest uppercase">1189 — 1333</span>
                    </div>

                    <div className="aspect-[4/5] w-full mb-6">
                        <ZoomableImage 
                            src="/Oyoroi.jpg" 
                            alt="Kamakura Era Ō-yoroi Armor" 
                            className="h-full border border-brand-border grayscale hover:grayscale-0 transition-all duration-700"
                        />
                    </div>

                    <div className="space-y-4">
                        <div className="flex gap-4">
                            <div className="flex-shrink-0 w-8 h-8 rounded-full border border-brand-red flex items-center justify-center text-brand-red">
                                <Shield size={16} />
                            </div>
                            <p className="text-sm font-serif leading-relaxed text-brand-dark/80 italic">
                                Weighing roughly <strong className="text-brand-red">20KG</strong>, the Ō-yoroi and box-shaped Kabuto (helmet) gave Kamakura samurai a bulky, formidable silhouette. This heavy protection allowed calvary to switch seamlessly between the Yumi (longbow) and Katana.
                            </p>
                        </div>
                        <div className="flex gap-4">
                            <div className="flex-shrink-0 w-8 h-8 rounded-full border border-brand-red flex items-center justify-center text-brand-red">
                                <Zap size={16} />
                            </div>
                            <p className="text-sm font-serif leading-relaxed text-brand-dark/80 italic">
                                Specifically designed to withstand multiple arrow shots as documented in the Mongol scrolls, it provided an absolute advantage against lighter infantry, provided they weren't disoriented by <strong className="text-brand-red">Tetsuhou</strong> explosives.
                            </p>
                        </div>
                    </div>
                </motion.div>

                {/* Sengoku Section */}
                <motion.div 
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    className="flex flex-col bg-white border border-brand-border p-6 shadow-md"
                >
                    <div className="flex items-center justify-between mb-6">
                        <h3 className="text-2xl font-serif font-bold uppercase tracking-tighter">Tousei Guzoku (Modern Armor)</h3>
                        <span className="text-[10px] font-bold bg-brand-dark text-white px-3 py-1 rounded-sm tracking-widest uppercase">1467 — 1615</span>
                    </div>

                    <div className="aspect-[4/5] w-full mb-6">
                        <ZoomableImage 
                            src="/Tousei Guzoku.jpg" 
                            alt="Sengoku Era Tousei Guzoku Armor" 
                            className="h-full border border-brand-border grayscale hover:grayscale-0 transition-all duration-700"
                        />
                    </div>

                    <div className="space-y-4">
                        <div className="flex gap-4">
                            <div className="flex-shrink-0 w-8 h-8 rounded-full border border-brand-dark flex items-center justify-center text-brand-dark">
                                <Swords size={16} />
                            </div>
                            <p className="text-sm font-serif leading-relaxed text-brand-dark/80 italic">
                                Lighter and more form-fitting than its predecessors, the <strong className="text-brand-dark">Tousei Guzoku</strong> was built for mobility. It allowed samurai to navigate dense battlefields populated by swarms of massed <strong className="text-brand-red">Ashigaru</strong> (foot soldiers).
                            </p>
                        </div>
                        <div className="flex gap-4">
                            <div className="flex-shrink-0 w-8 h-8 rounded-full border border-brand-dark flex items-center justify-center text-brand-dark">
                                <ExternalLink size={16} />
                            </div>
                            <p className="text-sm font-serif leading-relaxed text-brand-dark/80 italic">
                                Influenced by Spanish and Dutch armors, it provided the speed needed to close gaps before matchlock riflemen could reload. Unlike the Ō-yoroi, which a single matchlock shot could pierce, this armor prioritized survival through movement.
                            </p>
                        </div>
                    </div>
                </motion.div>

            </div>

            {/* Aesthetic Background Element */}
            <div className="absolute bottom-[-50px] right-[-50px] opacity-[0.03] select-none pointer-events-none">
                 <Shield size={400} />
            </div>
        </div>
    );
};
