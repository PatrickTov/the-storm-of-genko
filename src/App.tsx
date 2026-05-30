/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, useScroll, useSpring } from 'motion/react';
import { ScrollDetail } from './components/ScrollDetail';
import { ZoomableImage } from './components/ImageLightbox';
import { Timeline } from './components/Timeline';
import { StrategySection } from './components/StrategySection';
import { SamuraiGallery } from './components/SamuraiGallery';
import { ArmorComparison } from './components/ArmorComparison';
import { GlobalResistance } from './components/GlobalResistance';
import { Epilogue } from './components/Epilogue';
import { Conclusion } from './components/Conclusion';
import { TableOfContents } from './components/TableOfContents';
import { Scroll, History, Waves, Calendar, Info, ChevronDown } from 'lucide-react';

export default function App() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <div className="min-h-screen bg-brand-bg-paper text-brand-dark font-sans selection:bg-brand-red/20 selection:text-brand-red border-8 border-brand-heavy">
      {/* Scroll Progress Indicator */}
      <motion.div 
        className="fixed top-0 left-0 right-0 h-1 bg-brand-red z-50 origin-left"
        style={{ scaleX }}
      />

      {/* Theme Header */}
      <header className="h-20 border-b border-brand-border flex items-center justify-between px-10 bg-brand-bg-cream sticky top-0 z-40">
        <div className="flex flex-col">
          <span className="text-[10px] uppercase tracking-widest text-brand-red font-bold">Imperial Archive — 13th Century</span>
          <h1 className="text-2xl font-bold tracking-tight italic flex items-center gap-2">THE DIVINE WIND: <span className="font-serif not-italic">蒙古襲来</span></h1>
        </div>
        <div className="hidden md:flex gap-8 text-[10px] uppercase tracking-widest font-bold">
          <span className="opacity-50">1274: Bun'ei War</span>
          <span className="text-brand-red border-b-2 border-brand-red">1281: Kōan War</span>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative h-[70vh] flex flex-col items-center justify-center text-center p-6 border-b border-brand-border bg-brand-bg-cream overflow-hidden">
        {/* Background Accents */}
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <div className="absolute top-10 left-10 w-64 h-64 border border-brand-border rounded-full" />
          <div className="absolute bottom-10 right-10 w-96 h-96 border border-brand-border rounded-full" />
        </div>

        <motion.div
           initial={{ opacity: 0, y: 30 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ duration: 1 }}
           className="relative z-10"
        >
          <h1 className="text-7xl md:text-9xl font-serif text-brand-dark mb-4 tracking-tighter">
            元寇
          </h1>
          <h2 className="text-2xl md:text-3xl font-serif text-brand-red uppercase tracking-[0.3em] mb-8">
            The Mongol Storm
          </h2>
          <div className="max-w-2xl mx-auto space-y-4">
            <p className="text-xl italic font-serif text-brand-dark/70 leading-relaxed">
               "The year was 1274. The Great Khan's eyes turned East—beyond the horizon where the sun rose."
            </p>
          </div>
        </motion.div>
      </section>

      <main className="max-w-6xl mx-auto px-4 mt-24">
        
        {/* Intro Section */}
        <section className="max-w-3xl mx-auto text-center mb-32">
            <div className="space-y-6">
                <div className="flex items-center justify-center gap-2 text-brand-red text-xs uppercase tracking-widest font-bold">
                    <History size={16} /> Imperial Archive — Prelude
                </div>
                <h2 className="text-5xl font-serif py-2 uppercase tracking-tight">A Collision of Empires</h2>
                <p className="text-lg leading-relaxed text-brand-dark/80 font-serif italic">
                    Kublai Khan, the founder of the Yuan Dynasty, sent multiple envoys to Japan demanding tribute. The Kamakura Shogunate, dominated by the Hōjō clan, ignored these demands or executed the messengers. This stubborn resistance set the stage for two of the most significant naval invasions in pre-modern history.
                </p>
            </div>
        </section>

        <TableOfContents />

        {/* TIMELINE SECTION */}
        <section id="timeline" className="mb-32">
            <div className="flex items-center gap-2 text-brand-red text-xs uppercase tracking-widest font-bold mb-8">
                <Calendar size={16} /> Invasion Timeline (1268—1281)
            </div>
            <Timeline />
        </section>

        {/* IMAGE SCROLLS SECTION */}
        <section id="scrolls" className="space-y-32 mb-32">
            <div className="text-center mb-16">
                <div className="flex justify-center items-center gap-2 text-brand-red text-xs uppercase tracking-widest font-bold mb-4">
                    <Scroll size={16} /> Scroll Volume XI
                </div>
                <h2 className="text-5xl font-serif mb-4">Mōko Shūrai Ekotoba</h2>
                <p className="text-brand-dark/60 max-w-3xl mx-auto italic leading-relaxed">
                    Historical reconstructions from the Museum of Imperial Collections in Tokyo. The scroll is a work by an anonymous artist on commission from Takezaki Suenaga. Who wanted to prove his achievements on the battlefield. The scroll was often regarded as a detailed primary source on the Mongol invasions of Japan.
                </p>
            </div>

            {/* Scroll 1: The Defense behind the Wall */}
            <ScrollDetail 
                imageSrc="/Takezaki_suenaga_ekotoba_bourui.jpg" 
                title="The Wall at Hakata Bay (1281)"
                description="A depiction of the Japanese high command and calvary stationed behind the Genkō Bōrui (stone defensive wall). This massive engineering feat was constructed to neutralize Mongol numerical superiority and naval mobility."
                details={[
                    { x: 45, y: 35, label: "The Genkō Bōrui", text: "A 20-kilometer stone wall built along the coast of Hakata Bay. It effectively prevented the Mongol fleet from establishing a beachhead during the second invasion." },
                    { x: 65, y: 65, label: "Samurai Calvary", text: "Japanese regional warriors wait behind the wall for the opportune moment to strike. The fortifications forced the Mongols into prolonged naval skirmishes." },
                    { x: 18, y: 22, label: "Clan Banners", text: "The variety of banners indicates the large-scale mobilization of samurai clans from across Japan to repel the Great Khan's armada." }
                ]}
            />

            {/* Scroll 2: Gunpowder and Fire */}
            <ScrollDetail 
                imageSrc="/Mōko_Shūrai_Ekotoba.jpg" 
                title="The Explosion of Tetsuhou"
                description="A pivotal moment showing the Japanese encounter with Mongol gunpowder weapons—the first time explosives were used on Japanese soil."
                details={[
                    { x: 70, y: 25, label: "The Tetsuhou", text: "Primitive bombs filled with porcelain shards and gunpowder. The noise and smoke terrified Japanese horses." },
                    { x: 20, y: 60, label: "Mongol Soldiers", text: "Despite also being experienced on horseback, the Mongol fleet couldn't unleash calvary on Japanese soil. Instead foot soldiers went to the battlefield and faced onslaught of highly mobile samurai." }
                ]}
            />

             {/* Scroll 3: Naval Warfare */}
             <ScrollDetail 
                imageSrc="/Takezaki_suenaga_ekotoba3.jpg" 
                title="Boarding the Giant Fleet (1281)"
                description="Small Japanese boats raiding the massive Mongol fleet. This was the turning point that prevented a successful bridgehead."
                details={[
                    { x: 30, y: 50, label: "Samurai Boarding Parties", text: "Taking advantage of the Mongols' lack of naval mobility in the bay, Japanese small boats used nocturnal raids to burn ships." },
                    { x: 85, y: 40, label: "Mongol Ship Design", text: "Sturdy ocean-going vessels, but vulnerable to the agile 'sekibune' and smaller raiding craft in shallow waters." }
                ]}
            />

             {/* Scroll 4: The Might of the Samurai Horse */}
             <ScrollDetail 
                imageSrc="/Mōko_Shūrai_Japanese Calvary.jpg" 
                title="The Samurai Horse: Mobile Archery"
                description="Elite samurai calvary utilizing the 'Yumi' (asymmetrical longbow). This highly mobile 'horse archery' was a tactical counter to the Mongols' massed light infantry. The long range and piercing power of these bows were decisive in open-field skirmishes."
                details={[
                    { x: 45, y: 35, label: "The Yumi Longbow", text: "The Japanese asymmetrical bow was incredibly powerful. Fired with elite precision, it could pierce armor with force comparable to modern high-powered projectiles at optimal range." },
                    { x: 25, y: 60, label: "Nagare-me Tactics", text: "Japanese archers could fire accurately while moving at high speeds, allowing them to skirmish against Mongol formations without being pinned down." },
                    { x: 80, y: 65, label: "Heavy Calvary Shock", text: "After thinning the enemy with arrows, these heavy calvary units would trample through Mongol infantry lines, breaking their close-order formations." }
                ]}
            />

            {/* Scroll 5: The Mongol Multi-Ethnic Armada */}
            <ScrollDetail 
                imageSrc="/Mōko_Shūrai_panicked mongol troops.jpg" 
                title="The Multi-Ethnic Mongol Frontline"
                description="The Mongol forces were not a monolithic group but a massive multi-ethnic army. This scroll depicts the chaos on the frontline as infantry retreat from the Japanese calvary charge, while the rear reveals the diverse ethnicities within the Great Khan's ranks."
                details={[
                    { x: 80, y: 65, label: "Panic at the Front", text: "Mongol frontline troops are shown in disarray, retreating before the Japanese calvary. It appears the Mongols utilized 'Tetsuhou' (gunpowder bombs) for a fighting retreat—using the explosions to deter and disorient the charging samurai horses, a tactic first encountered in the earlier Bun'ei invasion." },
                    { x: 18, y: 45, label: "The Rear Guard Officer", text: "A mounted officer at the rear. His presence was likely intended to boost morale or strictly prevent desertion among the multi-ethnic ranks of the frontline infantry." },
                    { x: 35, y: 25, label: "Diverse Conscripts", text: "Different facial complexions and armors signify the inclusion of Korean, Han Chinese, and Jurchen soldiers, reflecting the vast reach of the Mongol Empire across Asia." }
                ]}
            />
        </section>

        {/* NOTED SAMURAI SECTION */}
        <section id="samurai">
             <SamuraiGallery />
        </section>

        {/* ARMOR EVOLUTION SECTION */}
        <section id="armor">
             <ArmorComparison />
        </section>
        
        {/* GLOBAL RESISTANCE SECTION */}
        <section id="resistance">
             <GlobalResistance />
        </section>

        {/* STRATEGY SECTION */}
        <section id="strategy" className="mb-32">
             <StrategySection />
        </section>

        {/* KAMIKAZE SECTION */}
        <section id="kamikaze" className="bg-brand-heavy text-white rounded-sm p-12 overflow-hidden relative border-t-8 border-brand-red shadow-2xl mb-24">
            <div className="absolute inset-0 opacity-10 pointer-events-none">
                 <Waves size={400} className="absolute -bottom-20 -right-20 text-white/10 rotate-12" />
            </div>
            
            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                <div>
                    <h2 className="text-6xl font-serif mb-6 leading-tight">THE DIVINE WIND<br/><span className="text-brand-red italic uppercase text-4xl tracking-widest">Kamikaze</span></h2>
                    <p className="text-lg opacity-90 leading-relaxed font-serif mb-6 italic">
                        The Japanese people, from royalty to priests, from nobility to commoners and even the samurai themselves performed Shinto and Buddhist rituals to pray for the defeat of the Mongols. Miraculously enough, the Mongol fleets were decimated in November 1274 and again in August 1281 by typhoons which were later known as the Kamikaze. The Wind of Gods.
                    </p>
                    <p className="text-sm opacity-70 leading-relaxed font-serif mb-8 border-l-2 border-brand-red pl-4">
                        However, divine intervention alone didn't save Japan. It was more likely that perseverance and ingenuity of the samurai, coupled with logistical and bureaucratic weaknesses of the Mongols, caused their eventual defeat.
                    </p>
                </div>
                <div className="relative aspect-square rounded-sm bg-brand-heavy overflow-hidden">
                     <div className="absolute inset-0 bg-gradient-to-t from-brand-heavy via-transparent to-transparent z-10 pointer-events-none" />
                     <ZoomableImage 
                        src="/Kikuchi_Yoosai_Kamikaze.jpg" 
                        alt="Kamikaze" 
                        className="w-full h-full opacity-60"
                     />
                     <div className="absolute inset-0 flex items-center justify-center z-20 pointer-events-none">
                         <div className="text-center p-8 bg-black/40 backdrop-blur-sm rounded-sm border border-white/20">
                            <span className="block text-5xl font-serif text-white animate-pulse">神風</span>
                            <span className="text-[10px] uppercase tracking-widest text-brand-red font-bold">Divine Wind</span>
                         </div>
                     </div>
                </div>
            </div>
        </section>

        {/* EPILOGUE SECTION */}
        <section id="epilogue">
             <Epilogue />
        </section>

      </main>

      <Conclusion />

      <footer className="h-16 border-t border-brand-border bg-brand-dark text-white flex items-center justify-between px-10 text-[10px] uppercase tracking-[0.2em] relative z-40">
        <span>Historical Reconstruction: Conflict Zone 42.1</span>
        <div className="flex gap-6 opacity-60">
          <span>Imperial Archive</span>
          <span>Volume XI</span>
          <span>Section: Defense</span>
        </div>
      </footer>
    </div>
  );
}
