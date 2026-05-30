import React from 'react';
import { motion } from 'motion/react';
import { Landmark, Trees, ShieldAlert, GitBranch, ArrowUpRight, Zap } from 'lucide-react';
import { ZoomableImage } from './ImageLightbox';

export const GlobalResistance: React.FC = () => {
    return (
        <div className="w-full bg-brand-dark text-white border border-brand-border p-8 md:p-16 shadow-2xl mb-32 relative overflow-hidden">
            {/* Background Texture/Accent */}
            <div className="absolute inset-0 opacity-[0.03] pointer-events-none select-none">
                <Landmark size={600} className="absolute -top-20 -left-20" />
            </div>

            <div className="relative z-10">
                {/* Section Header */}
                <div className="max-w-3xl mb-20 border-l-4 border-brand-red pl-8">
                    <h2 className="text-5xl font-serif tracking-tight uppercase mb-4">The Fractured Empire</h2>
                    <h3 className="text-xl text-brand-red font-serif italic opacity-90">Why the Great Khan Failed Abroad</h3>
                    <p className="mt-6 text-sm leading-relaxed opacity-70 font-sans tracking-wide max-w-2xl">
                        The Mongol war machine, optimized for the open steppe, faltered when confronted with unfavorable terrain, resilient local command structures, and enemies who exploited the bureaucratic weight of a bloated empire.
                    </p>
                </div>

                <div className="grid grid-cols-1 xl:grid-cols-2 gap-16">
                    
                    {/* Diaoyucheng - The Indomitable Fortress */}
                    <motion.div 
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="group flex flex-col gap-8"
                    >
                        <div className="relative aspect-video border border-white/10 group">
                            <ZoomableImage 
                                src="/Diaoyucheng.jpg" 
                                alt="Diaoyu Fortress" 
                                className="h-full grayscale hover:grayscale-0 transition-all duration-700"
                                objectPosition="top"
                            />
                            <div className="absolute top-4 left-4 bg-brand-red text-white text-[10px] font-bold px-3 py-1 uppercase tracking-widest z-10 pointer-events-none">
                                Song Dynasty — Sichuan
                            </div>
                        </div>
                        
                        <div className="space-y-6 px-2">
                            <div className="flex items-center gap-3 text-brand-red">
                                <Landmark size={24} />
                                <h4 className="text-2xl font-serif uppercase tracking-tight">The Defense of Diaoyucheng</h4>
                            </div>
                            <p className="text-sm font-serif italic leading-relaxed opacity-80">
                                Known as 'The Unclimbable Fortress,' Diaoyu was part of a mountainous defense system designed to negate Mongol calvary superiority. Under General Wang Jian, Song forces utilized the altitude advantage to rain explosives and arrows upon the invaders.
                            </p>
                            <div className="p-4 bg-white/5 border border-white/10 flex gap-4 items-start">
                                <GitBranch size={20} className="shrink-0 text-brand-red" />
                                <p className="text-[11px] uppercase tracking-wider leading-relaxed opacity-60">
                                    <strong className="text-white">Autonomous Command:</strong> Remote from the central court in Linan, Wang Jian issued direct, battlefield-specific orders, allowing his garrison to improvise against the siege that eventually claimed the life of Mongke Khan.
                                </p>
                            </div>
                        </div>
                    </motion.div>

                    {/* Vietnam - The Peasant Storm */}
                    <motion.div 
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="group flex flex-col gap-8"
                    >
                        <div className="relative aspect-video border border-white/10 group">
                            <ZoomableImage 
                                src="/Tran_Hung_Dao.jpg" 
                                alt="Tran Hung Dao" 
                                className="h-full grayscale hover:grayscale-0 transition-all duration-700"
                                objectPosition="center 20%"
                            />
                            <div className="absolute top-4 left-4 bg-brand-red text-white text-[10px] font-bold px-3 py-1 uppercase tracking-widest z-10 pointer-events-none">
                                Tran Dynasty — Vietnam
                            </div>
                        </div>

                        <div className="space-y-6 px-2">
                            <div className="flex items-center gap-3 text-brand-red">
                                <Trees size={24} />
                                <h4 className="text-2xl font-serif uppercase tracking-tight">Guerrilla of the Swamps</h4>
                            </div>
                            <p className="text-sm font-serif italic leading-relaxed opacity-80">
                                Prince Tran Hung Dao pioneered asymmetric warfare in Southeast Asia. By transforming peasants into a lethal militia, the Tran Dynasty lured Mongol forces into dense jungles and swamps where their mobility was neutralized by iron-staked riverbeds.
                            </p>
                            <div className="p-4 bg-white/5 border border-white/10 flex gap-4 items-start">
                                <ShieldAlert size={20} className="shrink-0 text-brand-red" />
                                <p className="text-[11px] uppercase tracking-wider leading-relaxed opacity-60">
                                    <strong className="text-white">Battle of Bach Dang:</strong> In a masterstroke of tactical planning, Vietnamese forces trapped the Mongol fleet with hidden stakes at low tide, decimating the trapped warships with smaller, agile raiding boats.
                                </p>
                            </div>
                        </div>
                    </motion.div>
                </div>

                {/* Synthesis Section */}
                <motion.div 
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    className="mt-24 pt-16 border-t border-white/10"
                >
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                        <div className="space-y-4">
                            <div className="flex items-center gap-2 text-brand-red font-bold text-[10px] uppercase tracking-widest">
                                <Zap size={14} /> The Common Thread
                            </div>
                            <p className="text-[11px] font-serif italic opacity-60 leading-relaxed uppercase">
                                Like the Song in Sichuan and the Tran in Vietnam, the Japanese exploited the Mongols' slow bureaucratic decision-making and terrain difficulties in a foreign environment.
                            </p>
                        </div>
                        <div className="md:col-span-2">
                            <h5 className="text-xl font-serif mb-6 flex items-center gap-3">
                                <ArrowUpRight className="text-brand-red" /> 
                                Tactical Confluence
                            </h5>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 text-xs leading-relaxed opacity-70 italic font-serif">
                                <p>
                                    Japanese samurai utilized coastal slopes and stone fortresses (Genkō Bōrui) to isolate and attack Mongol troops at a distance, echoing the altitude-based defenses of the Diaoyu Fortress.
                                </p>
                                <p>
                                    A flatter command hierarchy allowed samurai to execute rapid, autonomous maneuvers. They neutralized Mongol explosives by attacking using small, nocturnal raiding boats where gunpowder would cause friendly fire in the dense Mongol camps.
                                </p>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </div>
    );
};
