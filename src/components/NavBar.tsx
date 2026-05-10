import React from 'react';
import { Lock, Sparkles } from 'lucide-react';
import { cn } from '../lib/utils';

interface NavBarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export const NavBar: React.FC<NavBarProps> = ({ activeTab, setActiveTab }) => {
  const tabs = [
    { id: 'memories', label: '✦ MEMORIES' },
    { id: 'story', label: '✦ STORY' },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 h-14 bg-[#2C1810]/45 border-b border-[#D4AF37]/30 backdrop-blur-[16px] saturate-180 z-50 flex items-center justify-between px-6 shadow-[0_4px_30px_rgba(0,0,0,0.4)]">
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#8B4513] to-[#7A1C2E] flex items-center justify-center border border-[#D4AF37]/40 shadow-lg">
          <span className="text-[#FFD700] font-serif italic text-lg translate-y-[1px]">M</span>
        </div>
        <span className="font-script text-[#FFD700] text-xl hidden sm:inline-block">For Mom</span>
      </div>

      <div className="flex items-center gap-1 sm:gap-2">
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;

          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={cn(
                "px-3 py-1.5 rounded-full font-sans text-[0.65rem] sm:text-[0.75rem] tracking-[0.15em] uppercase transition-all flex items-center gap-1.5 border relative overflow-hidden",
                isActive 
                  ? "bg-gradient-to-br from-[#8B4513] to-[#5C2E1A] border-[#D4AF37] text-white shadow-[0_0_12px_rgba(212,175,55,0.4)]" 
                  : "bg-transparent border-[#D4AF37]/20 text-[#C8A96E]"
              )}
            >
              {tab.label}
            </button>
          );
        })}
      </div>
    </nav>
  );
};
