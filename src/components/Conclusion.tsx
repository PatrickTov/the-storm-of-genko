import React from 'react';
import { motion } from 'motion/react';
import { Landmark, ScrollText } from 'lucide-react';

export const Conclusion: React.FC = () => {
    return (
        <section className="relative min-h-[80vh] bg-brand-heavy py-32 px-6 flex flex-col items-center justify-center overflow-hidden">
            <motion.div 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 1, ease: "easeOut" }}
                className="max-w-3xl w-full text-center relative z-10"
            >
                <div className="flex justify-center mb-8">
                    <div className="p-5 rounded-full bg-brand-red text-white shadow-2xl shadow-brand-red/20 border border-brand-red/50">
                        <Landmark size={32} />
                    </div>
                </div>

                <h2 className="text-4xl md:text-5xl font-serif text-white mb-8 tracking-tight">
                    Legacy of the <span className="text-brand-red italic">Divine Storms</span>
                </h2>

                <div className="space-y-6 text-white/90 text-lg leading-relaxed font-light">
                    <p>
                        The Mongol Invasions of Japan represent a pivotal moment where the unstoppable force of a continental empire met the immovable resolve of an island nation. While the "Kamikaze" is often remembered as a lucky stroke of weather, the ten years of grueling fortification, the tactical evolution of the samurai, and the extreme logistical strain on the Mongol fleet tell a much more complex story of survival.
                    </p>
                    <p>
                        This conflict did more than just preserve Japan's independence; it solidified the "national identity" of the samurai class and left an indelible mark on the political landscape of East Asia—accelerating the decline of the Yuan Dynasty and centralizing military power in Japan for centuries to come.
                    </p>
                </div>

                <motion.div 
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.5, duration: 1.5 }}
                    className="mt-20 flex flex-col items-center"
                >
                    <div className="w-16 h-[1px] bg-brand-red mb-12"></div>
                    
                    <div className="relative group">
                         <div className="absolute -inset-8 bg-brand-red/20 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-1000"></div>
                         <span className="text-8xl md:text-9xl font-serif text-white relative">終</span>
                    </div>

                    <div className="mt-8 flex items-center gap-3 text-[10px] text-brand-red font-bold uppercase tracking-[0.5em] opacity-80">
                        <ScrollText size={14} />
                        The End
                    </div>
                </motion.div>
            </motion.div>

            {/* Footer-like credit */}
            <div className="absolute bottom-12 w-full text-center">
                <span className="text-[10px] text-white/20 uppercase tracking-[0.3em]">
                    A Digital Presentation of Kamakura Era History
                </span>
            </div>
        </section>
    );
};
