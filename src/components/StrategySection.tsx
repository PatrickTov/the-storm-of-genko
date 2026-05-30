import React from 'react';
import { Sword, Shield, Zap, Globe, Users, TrendingUp } from 'lucide-react';

export const StrategySection: React.FC = () => {
  return (
    <div className="mt-32 space-y-16">
      <div className="text-center border-b border-brand-border pb-12">
        <h2 className="text-5xl font-serif text-brand-dark mb-4 italic">Tactics & Strategies</h2>
        <p className="text-lg text-brand-dark/50 max-w-2xl mx-auto italic">
          High-contrast military doctrines: The individual honor of the Samurai against the disciplined industrial power of the Mongol Empire.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 px-4">
        {/* Mongol Tactics */}
        <div className="bg-brand-dark text-white p-10 rounded-sm border-t-8 border-brand-red shadow-2xl overflow-hidden relative">
            <div className="absolute top-0 right-0 w-32 h-32 bg-brand-red/10 rounded-full -mr-16 -mt-16 blur-2xl" />
            <span className="text-[10px] uppercase tracking-[0.3em] font-bold text-brand-red mb-2 block">Yuan Forces</span>
            <h3 className="text-3xl font-serif mb-8 border-b border-white/10 pb-4 flex items-center gap-3">
                The Mongol Machine
            </h3>
            
            <div className="space-y-8">
                <div className="flex gap-5">
                    <div className="mt-1 p-2 bg-brand-red flex items-center justify-center rounded-sm"><Zap size={20} /></div>
                    <div>
                        <h4 className="text-sm font-bold uppercase tracking-wider mb-2">Advanced Technology</h4>
                        <p className="text-xs leading-relaxed opacity-70 italic font-serif">Introduced gunpowder bombs (Tetsuhou) and leveraged elite ship-making skills from surrendered Southern Song shipmen to build a massive, advanced invasion fleet.</p>
                    </div>
                </div>

                <div className="flex gap-5">
                    <div className="mt-1 p-2 bg-brand-red flex items-center justify-center rounded-sm"><Users size={20} /></div>
                    <div>
                        <h4 className="text-sm font-bold uppercase tracking-wider mb-2">Centralized Command</h4>
                        <p className="text-xs leading-relaxed opacity-70 italic font-serif">A highly disciplined, centralized structure where massive formations were coordinated via gongs, drums, and flags, allowing for unified tactical maneuvers across the battlefield.</p>
                    </div>
                </div>

                <div className="flex gap-5">
                    <div className="mt-1 p-2 bg-brand-red flex items-center justify-center rounded-sm"><TrendingUp size={20} /></div>
                    <div>
                        <h4 className="text-sm font-bold uppercase tracking-wider mb-2">Industrial War Machine</h4>
                        <p className="text-xs leading-relaxed opacity-70 italic font-serif">The Yuan empire operated at a scale of mass production, from massed archer volleys to standardized equipment for varied ethnic conscripts.</p>
                    </div>
                </div>
            </div>
        </div>

        {/* Japanese Defense */}
        <div className="bg-brand-bg-cream text-brand-dark p-10 rounded-sm border-t-8 border-brand-dark shadow-2xl overflow-hidden relative">
            <div className="absolute top-0 right-0 w-32 h-32 bg-brand-dark/5 rounded-full -mr-16 -mt-16 blur-2xl" />
            <span className="text-[10px] uppercase tracking-[0.3em] font-bold text-brand-dark opacity-50 mb-2 block">Kamakura Shogunate</span>
            <h3 className="text-3xl font-serif mb-8 border-b border-brand-border pb-4 flex items-center gap-3">
                The Sun's Bastion
            </h3>
            
            <div className="space-y-8">
                <div className="flex gap-5">
                    <div className="mt-1 p-2 bg-brand-dark text-white flex items-center justify-center rounded-sm"><Shield size={20} /></div>
                    <div>
                        <h4 className="text-sm font-bold uppercase tracking-wider mb-2">Heavy Calvary Archery</h4>
                        <p className="text-xs leading-relaxed text-brand-dark/70 italic font-serif">Elite samurai warbands acted as a lethal vanguard. Clad in heavy Ō-yoroi armor that resisted Mongol arrows, they could charge directly into enemy lines while firing powerful Yumi bows.</p>
                    </div>
                </div>

                <div className="flex gap-5">
                    <div className="mt-1 p-2 bg-brand-dark text-white flex items-center justify-center rounded-sm"><Users size={20} /></div>
                    <div>
                        <h4 className="text-sm font-bold uppercase tracking-wider mb-2">Decentralized Autonomy</h4>
                        <p className="text-xs leading-relaxed text-brand-dark/70 italic font-serif">A loose command structure organized around local lords and battalion-sized units. This allowed samurai to make autonomous, rapid battlefield decisions based on shifting local conditions.</p>
                    </div>
                </div>

                <div className="flex gap-5">
                    <div className="mt-1 p-2 bg-brand-dark text-white flex items-center justify-center rounded-sm"><Zap size={20} /></div>
                    <div>
                        <h4 className="text-sm font-bold uppercase tracking-wider mb-2">Asymmetric Naval Raids</h4>
                        <p className="text-xs leading-relaxed text-brand-dark/70 italic font-serif">Using small, fast boats to board giant Mongol ships at night, samurai neutralized the enemy's numerical superiority through brutal, close-quarters combat.</p>
                    </div>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};
