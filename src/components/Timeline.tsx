import React from 'react';
import { motion } from 'motion/react';
import { Calendar, Sword, Shield, Waves, Scroll, Flag, Ship, Skull } from 'lucide-react';

interface TimelineEvent {
    year: string;
    title: string;
    description: string;
    icon: React.ReactNode;
    type: 'diplomacy' | 'warfare' | 'preparation';
}

const timelineData: TimelineEvent[] = [
    {
        year: '1268',
        title: 'The First Ultimatum',
        description: 'Kublai Khan sends an embassy to Japan demanding tribute and a "fraternal" relationship. The Kamakura Shogunate, under Hōjō Tokimune, refuses to respond, beginning a period of diplomatic silence.',
        icon: <Scroll size={20} />,
        type: 'diplomacy'
    },
    {
        year: '1271',
        title: 'Yuan Dynasty Established',
        description: 'Kublai Khan officially proclaims the Yuan Dynasty in China. His ambitions for a pan-Asian empire grow, and Japan remains a primary objective on his eastern frontier.',
        icon: <Flag size={20} />,
        type: 'diplomacy'
    },
    {
        year: '1272',
        title: 'Preparation & Defiance',
        description: 'Second and third Mongol embassies arrive in Japan. Hōjō Tokimune remains silent, instead ordering the mobilization of samurai clans and the strengthening of coastal defenses.',
        icon: <Shield size={20} />,
        type: 'preparation'
    },
    {
        year: '1274',
        title: "Bun'ei Invasion (First Wave)",
        description: "The Mongol-led fleet invades Tsushima, Iki, and lands at Hakata Bay. After a day of fierce combat, the invaders withdraw to their ships. A storm or tactical decision leads to a full retreat.",
        icon: <Sword size={20} />,
        type: 'warfare'
    },
    {
        year: '1275',
        title: 'Execution & The Stone Wall',
        description: "Mongol envoys are executed to signal absolute defiance. Construction begins on the 'Genkō Bōrui', a 20-kilometer stone wall meant to prevent Mongol beach landings in Hakata Bay.",
        icon: <Skull size={20} />,
        type: 'preparation'
    },
    {
        year: '1279',
        title: 'The Fall of Southern Song',
        description: 'The Mongols defeat the Southern Song Dynasty at the Battle of Yamen. This grants Kublai Khan access to a massive navy and veteran Chinese sailors for a second, larger invasion of Japan.',
        icon: <Ship size={20} />,
        type: 'diplomacy'
    },
    {
        year: '1281',
        title: 'Kōan Invasion (The Great Armada)',
        description: "Two fleets—the Eastern and the Southern—converge on Japan with over 140,000 men. The stone wall successfully stalls the invasion at Hakata Bay, forcing the Mongols into prolonged naval skirmishes.",
        icon: <Sword size={20} />,
        type: 'warfare'
    },
    {
        year: '1281',
        title: 'The Divine Wind (Kamikaze)',
        description: "In August, a massive typhoon strikes the Tsushima Strait. The majority of the Mongol fleet is smashed against the coast or sunk. The remnant forces retreat, ending the Mongol threat forever.",
        icon: <Waves size={20} />,
        type: 'warfare'
    }
];

export const Timeline: React.FC = () => {
    return (
        <div className="w-full bg-brand-bg-cream rounded-sm border border-brand-border p-8 md:p-12 shadow-sm relative overflow-hidden">
            <div className="border-l-4 border-brand-red pl-6 mb-16">
                <h2 className="text-4xl font-serif text-brand-dark tracking-tight mb-2 uppercase">Chronicle of Conflict</h2>
                <p className="text-brand-dark/50 text-sm italic">Historical timeline from the first embassy to the final storm</p>
            </div>

            <div className="relative">
                {/* Vertical Line */}
                <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-brand-border md:-translate-x-1/2 opacity-50" />

                <div className="space-y-12">
                    {timelineData.map((event, index) => (
                        <motion.div 
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className={`relative flex flex-col md:flex-row items-start md:items-center ${index % 2 === 0 ? 'md:flex-row-reverse' : ''}`}
                        >
                            {/* Year Marker */}
                            <div className="absolute left-4 md:left-1/2 w-8 h-8 -translate-x-1/2 bg-white border-2 border-brand-red rounded-full flex items-center justify-center z-10 shadow-sm">
                                <div className="text-brand-red">
                                    {event.icon}
                                </div>
                            </div>

                            {/* Content Card */}
                            <div className={`w-full md:w-[45%] mt-10 md:mt-0 ${index % 2 === 0 ? 'md:pr-12' : 'md:pl-12'}`}>
                                <div className="bg-white p-6 rounded-sm border border-brand-border shadow-md hover:shadow-lg transition-shadow relative group">
                                    <div className="absolute -top-3 left-4 md:left-auto md:right-4 bg-brand-red text-white text-[10px] font-bold px-3 py-1 uppercase tracking-widest rounded-sm">
                                        {event.year}
                                    </div>
                                    <h3 className="text-xl font-bold uppercase tracking-tight mb-2 pr-6">
                                        {event.title}
                                    </h3>
                                    <p className="text-sm text-brand-dark/70 font-serif leading-relaxed italic">
                                        {event.description}
                                    </p>
                                    
                                    {/* Type Indicator */}
                                    <div className="mt-4 pt-4 border-t border-brand-border/30 flex items-center gap-2">
                                        <div className={`w-2 h-2 rounded-full ${
                                            event.type === 'warfare' ? 'bg-brand-red' : 
                                            event.type === 'diplomacy' ? 'bg-blue-500' : 'bg-brand-heavy'
                                        }`} />
                                        <span className="text-[9px] uppercase tracking-widest font-bold opacity-40">
                                            {event.type}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>

            {/* Background Texture */}
            <div className="absolute top-0 right-0 p-4 opacity-5 pointer-events-none select-none">
                 <Calendar size={200} />
            </div>
        </div>
    );
};
