import React from 'react';
import { motion } from 'motion/react';
import { List } from 'lucide-react';

interface ToCEntry {
    id: string;
    label: string;
}

const entries: ToCEntry[] = [
    { id: 'timeline', label: '1. Invasion Timeline (1268—1281)' },
    { id: 'scrolls', label: '2. Mōko Shūrai Ekotoba (The Scrolls)' },
    { id: 'samurai', label: '3. Lords of the Storm (Key Figures)' },
    { id: 'armor', label: '4. The Evolution of Steel (Armor)' },
    { id: 'resistance', label: '5. The Fractured Empire (Global resistance)' },
    { id: 'strategy', label: '6. Battlefield Strategies' },
    { id: 'kamikaze', label: '7. The Divine Wind (Kamikaze)' },
    { id: 'epilogue', label: '8. Epilogue: Echoes of the Storm' }
];

export const TableOfContents: React.FC = () => {
    const scrollToSection = (id: string) => {
        const element = document.getElementById(id);
        if (element) {
            const offset = 100; // Account for sticky header
            const bodyRect = document.body.getBoundingClientRect().top;
            const elementRect = element.getBoundingClientRect().top;
            const elementPosition = elementRect - bodyRect;
            const offsetPosition = elementPosition - offset;

            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        }
    };

    return (
        <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-xs mx-auto mb-32 bg-white border border-brand-border p-4 shadow-sm font-sans"
        >
            <div className="flex items-center gap-2 mb-4 border-b border-brand-border pb-2">
                <List size={16} className="text-brand-red" />
                <h3 className="text-sm font-bold uppercase tracking-widest">Contents</h3>
            </div>
            <nav className="space-y-2">
                {entries.map((entry, index) => (
                    <button
                        key={entry.id}
                        onClick={() => scrollToSection(entry.id)}
                        className="block w-full text-left text-xs text-brand-dark/70 hover:text-brand-red hover:underline decoration-brand-red/30 transition-colors"
                    >
                        {entry.label}
                    </button>
                ))}
            </nav>
        </motion.div>
    );
};
