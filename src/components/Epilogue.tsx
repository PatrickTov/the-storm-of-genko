import React from 'react';
import { motion } from 'motion/react';
import { History, Swords, Landmark, Skull } from 'lucide-react';
import { ZoomableImage } from './ImageLightbox';

export const Epilogue: React.FC = () => {
    return (
        <div className="w-full bg-brand-bg-cream border border-brand-border p-8 md:p-16 shadow-lg mb-32 relative overflow-hidden">
            <div className="relative z-10">
                {/* Header */}
                <div className="flex items-center gap-2 text-brand-red text-xs uppercase tracking-widest font-bold mb-8">
                    <History size={16} /> AFTERMATH & LEGACY
                </div>
                <h2 className="text-4xl md:text-5xl font-serif text-brand-dark mb-12 uppercase italic">Echoes of the Storm</h2>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
                    {/* The Mongols' Sunset */}
                    <motion.div 
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="space-y-8"
                    >
                        <div className="flex items-center gap-4 border-b border-brand-border pb-4">
                            <Landmark className="text-brand-red" size={24} />
                            <h3 className="text-2xl font-serif uppercase tracking-tight">The Mongols' Sunset</h3>
                        </div>
                        <div className="space-y-6 text-sm font-serif leading-relaxed text-brand-dark/80 italic">
                            <p>
                                The failed invasion of Japan, combined with similar defeats in Vietnam and Java, marked the end of the Mongol Empire's maritime expansion. A nonchalant attitude toward the plight of native Chinese populations led to early rebellions as early as the 1280s, fueled by heavy taxation and cultural alienation.
                            </p>
                            <div className="aspect-video w-full">
                                <ZoomableImage 
                                    src="/Red Turbans.jpg" 
                                    alt="Red Turban Rebellion" 
                                    className="h-full grayscale hover:grayscale-0 transition-all duration-700"
                                />
                            </div>
                            <p>
                                Internal coups and messy succession rites plagued the Yuan regime. While they eventually adopted Han governance customs, the damage to the central authority was irreparable. By the 1350s, the <strong className="text-brand-red">Red Turban Rebellion</strong> surged across China.
                            </p>
                            <div className="p-4 bg-brand-dark text-white rounded-sm border-l-4 border-brand-red">
                                <p className="text-xs uppercase tracking-widest leading-loose">
                                    The chaos paved the way for <strong className="text-white underline decoration-brand-red">Zhu Yuanzhang</strong>, who drove the Mongols from Dadu (Beijing) and proclaimed the foundation of the Ming Dynasty.
                                </p>
                            </div>
                        </div>
                    </motion.div>

                    {/* The Samurai's Metamorphosis */}
                    <motion.div 
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="space-y-8"
                    >
                        <div className="flex items-center gap-4 border-b border-brand-border pb-4">
                            <Swords className="text-brand-red" size={24} />
                            <h3 className="text-2xl font-serif uppercase tracking-tight">The Samurai's Metamorphosis</h3>
                        </div>
                        <div className="space-y-6 text-sm font-serif leading-relaxed text-brand-dark/80 italic">
                            <p>
                                For Japan, the experience shifted the very nature of combat. The era of the heavy calvary centerpiece began to fade, replaced by organized infantry made up of lower-ranking samurai, vagabonds, and aspiring peasants.
                            </p>
                            <div className="space-y-8">
                                <div className="space-y-2">
                                    <div className="aspect-video w-full">
                                        <ZoomableImage 
                                            src="/Siege of Chihaya Castle.jpg" 
                                            alt="Siege of Chihaya Castle" 
                                            className="h-full grayscale hover:grayscale-0 transition-all duration-700"
                                        />
                                    </div>
                                    <p className="text-[10px] uppercase tracking-tighter opacity-60 text-center">Siege of Chihaya Castle</p>
                                </div>
                                <div className="space-y-2">
                                    <div className="aspect-video w-full">
                                        <ZoomableImage 
                                            src="/Battle of Chikugogawa.jpg" 
                                            alt="Battle of Chikugogawa" 
                                            className="h-full grayscale hover:grayscale-0 transition-all duration-700"
                                        />
                                    </div>
                                    <p className="text-[10px] uppercase tracking-tighter opacity-60 text-center">Battle of Chikugogawa</p>
                                </div>
                            </div>
                            <p>
                                This evolution defined the <strong className="text-brand-red">Nanbokuchō era (1333–1392)</strong>, where warfare emphasized grueling sieges—like at Chihaya Castle—and large-scale tactical engagements such as the <strong className="text-brand-dark">Battle of Chikugogawa (1359)</strong>. Heavy calvary remained, but they were now the executors of the final <strong className="text-brand-dark italic">coup de grace</strong> rather than the primary force.
                            </p>
                            <div className="p-4 bg-brand-red/5 border border-brand-red/20 rounded-sm space-y-4">
                                <div className="flex items-center gap-2 text-brand-red">
                                    <Skull size={14} />
                                    <span className="text-[10px] font-bold uppercase tracking-widest">Future Outlook</span>
                                </div>
                                <div className="aspect-[21/9] w-full">
                                    <ZoomableImage 
                                        src="/matchlock.jpg" 
                                        alt="Sengoku Matchlock" 
                                        className="h-full grayscale hover:grayscale-0 transition-all duration-700"
                                    />
                                </div>
                                <p className="text-xs leading-relaxed">
                                    Explosive-based projectiles and firearms would reach their zenith during the <strong className="text-brand-red">Sengoku era</strong>. The introduction of matchlock volley fire finally rendered the traditional heavy calvary charge obsolete as the deciding factor on the Japanese battlefield.
                                </p>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>

            {/* Background Accent */}
            <div className="absolute right-[-100px] bottom-[-100px] opacity-[0.05] pointer-events-none select-none rotate-12">
                 <History size={600} />
            </div>
        </div>
    );
};
