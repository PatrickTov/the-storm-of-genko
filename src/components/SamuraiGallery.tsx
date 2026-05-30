import React from 'react';
import { motion } from 'motion/react';
import { Sword, Shield, User } from 'lucide-react';
import { ZoomableImage, ImageLightbox } from './ImageLightbox';

interface Samurai {
    name: string;
    description: string;
    imageSrc: string;
    role: string;
    objectPosition?: string;
}

const samuraiData: Samurai[] = [
    {
        name: "Shōni Kagesuke",
        role: "Commander-in-Chief",
        imageSrc: "/Shōni_Kagesuke.jpg",
        description: "The overall field commander at Hakata Bay during the first invasion (1274). A tactician of the Shōni clan, he is legendary for shooting a Mongol general in the face with a longbow arrow during the heat of battle, a feat that allegedly forced the Mongol fleet to halt their advance and reconsider their strategy."
    },
    {
        name: "Kikuchi Takefusa",
        role: "The Higo Stalwart",
        imageSrc: "/Kikuchi_Takefusa.jpg",
        description: "The Lord of the Kikuchi clan and a veteran of both invasions. As the high-ranking superior to Takezaki Suenaga, he provided the heavy-calvary backbone for the Japanese defense. His disciplined units were among the first to strike the Mongol beachheads, and his administrative witness was crucial for his subordinates' battlefield recognition. The Mongol Invasions were not the last time the Kikuchi clan would shape history; his descendants, such as Taketoki and Takemitsu, would later lead armies in even bloodier clashes in Kyushu during the Nanbokuchou era (1336–1392), often pioneering military tactics just as Takefusa did."
    },
    {
        name: "Takezaki Suenaga",
        role: "The Chronicle Commissionist",
        imageSrc: "/Takezaki_suenaga portrait.jpg",
        description: "A low-ranking samurai who achieved immortality not just through combat, but by commissioning the 'Mōko Shūrai Ekotoba' scrolls. Driven by a relentless need for reward, he famously charged alone into the Mongol lines to ensure his deeds were documented by witnesses, providing us with the most detailed visual record of the conflict."
    },
    {
        name: "Kawano Michiari",
        role: "Marine Vanguard",
        imageSrc: "/Kawano Michiari.jpg",
        objectPosition: "60% center",
        description: "A pirate-samurai from Shikoku who led a daring 'Night Raid' on the Mongol fleet in 1281. Navigating small, nimble boats through the massive enemy armada, he boarded a giant Yuan vessel, engaged in brutal hand-to-hand combat, and captured a Mongol commander—vindicating the lethality of Japanese naval guerilla tactics. As a 'pirate-samurai', he was famously depicted without an Eboshi cap, an unorthodox break from the customs of adult men of his era that reflected his fierce, independent spirit."
    }
];

export const SamuraiGallery: React.FC = () => {
    const [selectedSamurai, setSelectedSamurai] = React.useState<Samurai | null>(null);

    return (
        <div className="w-full bg-white border border-brand-border p-8 md:p-12 shadow-sm mb-32">
            <div className="border-l-4 border-brand-red pl-6 mb-12">
                <h2 className="text-4xl font-serif text-brand-dark tracking-tight mb-2 uppercase">Lords of the Storm</h2>
                <p className="text-brand-dark/50 text-sm italic">Individual feats that shaped the defense of the realm</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
                {samuraiData.map((samurai, index) => (
                    <motion.div 
                        key={index}
                        initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: index * 0.1 }}
                        className="flex flex-col sm:flex-row gap-6 p-6 bg-brand-bg-cream/30 border border-brand-border/50 rounded-sm hover:translate-y-[-4px] transition-transform"
                    >
                        {/* Portrait */}
                        <div 
                            className="w-full sm:w-[45%] aspect-[4/5] border border-brand-border grayscale hover:grayscale-0 transition-all duration-500 cursor-pointer overflow-hidden group relative"
                            onClick={() => setSelectedSamurai(samurai)}
                        >
                            <img 
                                src={samurai.imageSrc} 
                                alt={samurai.name} 
                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                style={{ objectPosition: samurai.objectPosition || 'center' }}
                                referrerPolicy="no-referrer"
                            />
                            <div className="absolute inset-0 bg-brand-heavy/0 group-hover:bg-brand-heavy/20 transition-all flex items-center justify-center">
                                <motion.div 
                                    initial={{ opacity: 0, scale: 0.8 }}
                                    whileHover={{ opacity: 1, scale: 1 }}
                                    className="bg-brand-red text-white p-3 rounded-full shadow-2xl"
                                >
                                    <Sword size={18} />
                                </motion.div>
                            </div>
                        </div>

                        {/* Text */}
                        <div className="w-full sm:w-[55%] flex flex-col">
                            <div className="flex items-center justify-between mb-2">
                                <span className="text-[10px] font-bold uppercase tracking-widest text-brand-red py-1 px-2 border border-brand-red/30 rounded-sm">
                                    {samurai.role}
                                </span>
                                <User size={14} className="text-brand-dark/20" />
                            </div>
                            <h3 className="text-2xl font-serif text-brand-dark mb-3 tracking-tight border-b border-brand-border pb-1">
                                {samurai.name}
                            </h3>
                            <p className="text-sm leading-relaxed text-brand-dark/70 font-serif italic">
                                {samurai.description}
                            </p>
                        </div>
                    </motion.div>
                ))}
            </div>

            <ImageLightbox 
                isOpen={!!selectedSamurai} 
                onClose={() => setSelectedSamurai(null)} 
                src={selectedSamurai?.imageSrc || ""} 
                alt={selectedSamurai?.name || ""} 
            />
        </div>
    );
};
