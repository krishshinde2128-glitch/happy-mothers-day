import React, { forwardRef } from 'react';
import { Polaroid } from './Polaroid';
import { Heart, Sun, Clock, MapPin, Star } from 'lucide-react';
import { cn } from '../lib/utils';

interface PageProps {
  pageNumber?: number;
}

const RevealedDigit = ({ digit }: { digit: string }) => (
  <div className="absolute bottom-6 left-8 font-script text-[#5C3D1E] text-[1.2rem] select-none pointer-events-none z-30">
    {digit}
  </div>
);

const PageBase = forwardRef<HTMLDivElement, { children: React.ReactNode; pageNumber?: number }>((props, ref) => {
  return (
    <div className="bg-gradient-to-br from-[#F5ECD7] to-[#E8D5B0] w-full h-full relative overflow-hidden" ref={ref} data-density="hard">
      {/* Texture overlay */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.08] bg-repeat" 
        style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` }} 
      />
      {/* Border */}
      <div className="absolute inset-3 border border-[#5C3D1E]/20 pointer-events-none" />
      
      <div className="relative z-10 w-full h-full p-8 flex flex-col">
        {props.children}
        {props.pageNumber !== undefined && props.pageNumber > 0 && (
          <div className="absolute bottom-6 right-8 font-serif italic text-xs text-[#5C3D1E]/60">
            {props.pageNumber}
          </div>
        )}
      </div>
    </div>
  );
});

export const CoverPage = forwardRef<HTMLDivElement, PageProps>((props, ref) => {
  return (
    <div className="bg-gradient-to-br from-[#3D1205] via-[#5C2E1A] to-[#2C1810] w-full h-full relative overflow-hidden flex" ref={ref} data-density="hard">
      {/* Decorative Celtic Border (simplified) */}
      <div className="absolute inset-4 border-2 border-[#8B4513]/60 opacity-60">
        <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-[#8B4513]" />
        <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-[#8B4513]" />
        <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-[#8B4513]" />
        <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-[#8B4513]" />
      </div>

      <div className="flex flex-col items-center justify-between w-full h-full py-16 px-8 relative z-10">
        {/* Moon Symbols */}
        <div className="flex flex-col gap-2 items-center text-[#6B3015]">
          <svg viewBox="0 0 24 24" className="w-6 h-6 rotate-180 fill-current"><path d="M12 3c.132 0 .263 0 .393 0a7.5 7.5 0 0 0 7.92 12.446a9 9 0 1 1-8.313-12.454z"/></svg>
          <div className="w-4 h-4 rounded-full bg-current" />
          <svg viewBox="0 0 24 24" className="w-6 h-6 fill-current"><path d="M12 3c.132 0 .263 0 .393 0a7.5 7.5 0 0 0 7.92 12.446a9 9 0 1 1-8.313-12.454z"/></svg>
        </div>

        {/* Gemstone */}
        <div className="relative group">
            <div className="w-[70px] h-[90px] bg-gradient-to-b from-[#C8860A] via-[#8B5E0A] to-[#4A3000] rounded-[50%_50%_50%_50%_/_60%_60%_40%_40%] border-[3px] border-[#D4AF37] shadow-[inset_0_2px_8px_rgba(255,200,50,0.3),0_0_20px_rgba(212,175,55,0.5)] flex items-center justify-center">
                <span className="font-serif italic text-3xl text-[#FFD700] drop-shadow-[0_2px_4px_rgba(0,0,0,0.5)]">M</span>
            </div>
            <div className="absolute inset-0 bg-[#FFD700]/10 rounded-full blur-xl opacity-0 group-hover:opacity-100 transition-opacity" />
        </div>

        <div className="flex flex-col items-center gap-6 mt-8">
            <p className="font-serif italic text-[#C8A96E] text-sm opacity-90 text-center leading-relaxed px-4">
              From making letters to making a website, your support has brought me a long way.
              <br/><br/>
              Thank you.
            </p>
        </div>
      </div>

      {/* Spine Effect */}
      <div className="absolute right-0 top-0 bottom-0 w-4 bg-gradient-to-r from-[#1A0805] via-[#3D1A0A] to-[#2C1008] shadow-[inset_-4px_0_8px_rgba(0,0,0,0.5)] z-20" />
      {/* Latch */}
      <div className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-12 bg-gradient-to-br from-[#D4AF37] to-[#8B6914] rounded-l-md shadow-lg border-y border-l border-[#FFD700]/40 z-30" />
    </div>
  );
});

export const InnerPage1 = forwardRef<HTMLDivElement, PageProps>((props, ref) => (
  <PageBase ref={ref} pageNumber={1}>
    <div className="flex flex-col items-center justify-center flex-1 text-center">
      <h1 className="text-2xl font-serif italic text-[#1A0F0A] mb-4">A Journey Through<br/>Our Memories</h1>
      <div className="w-24 h-px bg-[#5C3D1E]/30 relative mb-6">
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 bg-[#F5ECD7] border border-[#5C3D1E]/30 rotate-45" />
      </div>
      <p className="font-script text-lg text-[#5C3D1E] mb-2 max-w-[240px]">Crafted with love, for the woman who makes everything possible.</p>
      <p className="font-sans text-[0.7rem] uppercase tracking-widest text-[#5C3D1E]/60 mb-12">2026</p>

      <div className="absolute bottom-10 right-10 text-[#8B4513]/20">
          <svg viewBox="0 0 40 40" className="w-16 h-16 fill-current">
              <path d="M20 5C22 5 24 7 24 10C24 13 22 15 20 15C18 15 16 13 16 10C16 7 18 5 20 5ZM10 16C13 16 15 18 15 20C15 22 13 24 10 24C7 24 5 22 5 20C5 18 7 16 10 16ZM30 16C33 16 35 18 35 20C35 22 33 24 30 24C27 24 25 22 25 20C25 18 27 16 30 16ZM20 25C22 25 24 27 24 30C24 33 22 35 20 35C18 35 16 33 16 30C16 27 18 25 20 25Z" />
          </svg>
      </div>
    </div>
  </PageBase>
));

export const InnerPage2 = forwardRef<HTMLDivElement, PageProps>((props, ref) => {
  return (
    <PageBase ref={ref} pageNumber={2}>
      <h2 className="text-xl font-serif text-[#1A0F0A] mb-8">From Us To The Strongest Woman We Know</h2>
      <div className="flex flex-col items-center flex-1">
        <Polaroid label="The Early Days" rotation={-3} imgSrc="/photo1.jpg" />
        <p className="mt-8 font-script text-[#5C3D1E] text-center max-w-[200px]">Every great story has a beautiful beginning...</p>
        <RevealedDigit digit="3" />
      </div>
    </PageBase>
  );
});

export const InnerPage3 = forwardRef<HTMLDivElement, PageProps>((props, ref) => (
  <PageBase ref={ref} pageNumber={3}>
    <h2 className="text-xl font-serif text-[#1A0F0A] mb-4">The Little Things</h2>
    <svg viewBox="0 0 100 10" className="w-24 text-[#5C3D1E]/20 mb-4"><path d="M0 5 Q25 0, 50 5 T100 5" fill="none" stroke="currentColor" strokeWidth="2" /></svg>
    <div className="flex-1 flex flex-col items-center justify-center w-full pb-8">
      <div className="flex gap-4 justify-center items-start z-0 relative">
        <Polaroid size="sm" label="Beautiful" rotation={2} imgSrc="/photo16.jpg" />
        <Polaroid size="sm" label="Sunny Days" rotation={-4} imgSrc="/photo3.jpg" />
      </div>
      <div className="z-10 -mt-16 ml-4">
        <Polaroid size="sm" label="Sweet Memories" rotation={1} imgSrc="/photo17.jpg" />
      </div>
    </div>
  </PageBase>
));

export const InnerPage4 = forwardRef<HTMLDivElement, PageProps>((props, ref) => {
  return (
    <PageBase ref={ref} pageNumber={4}>
      <h2 className="text-xl font-serif text-[#1A0F0A] mb-8">Favourite</h2>
      <div className="flex flex-col items-center flex-1">
        <Polaroid size="lg" label="Mom's Favourite Child" rotation={2} imgSrc="/photo4.jpg" />
        <p className="mt-auto font-script text-[#5C3D1E] text-center">Finding joy in every destination we discovered together.</p>
        <RevealedDigit digit="7" />
      </div>
    </PageBase>
  );
});

export const InnerPage5 = forwardRef<HTMLDivElement, PageProps>((props, ref) => (
  <PageBase ref={ref} pageNumber={5}>
    <h2 className="text-xl font-serif text-[#1A0F0A] mb-4">What irritates Mom the most? 😂</h2>
    <div className="flex flex-col gap-4 overflow-y-auto pr-2">
      {[
        "“muma shopping la chalna\"",
        "\"mumma aaj kya dete khayla\"",
        "“muma me ghari late yanar aahe come home\"",
        "“khayla kahi tari vegla kar muma make\"",
        "“I’ll do it later.”",
        "“lights and fan chalu aahe saglya room che!”",
        "“mummy khayla de na\"",
        "“mummy kutha aahes\"",
        "“mummy cod kela aaha\"",
        "“mummy ghari kadi yanar??\"",
        "“MODI” 😂"
      ].map((phrase, i) => (
        <div key={i} className="flex gap-3 items-start">
          <span className="text-[#8B4513]/40 text-sm mt-1.5">•</span>
          <p className="text-base font-serif italic text-[#5C3D1E] leading-relaxed">{phrase}</p>
        </div>
      ))}
    </div>
  </PageBase>
));

export const InnerPage6 = forwardRef<HTMLDivElement, PageProps>((props, ref) => (
  <PageBase ref={ref} pageNumber={6}>
    <h2 className="text-xl font-serif text-[#1A0F0A] mb-12">Seasons of Us</h2>
    <div className="grid grid-cols-2 gap-x-2 gap-y-6 relative justify-items-center">
      <Polaroid size="sm" label="Family" rotation={1} imgSrc="/photo5.jpg" />
      <Polaroid size="sm" label="Hugs" rotation={-2} imgSrc="/photo6.jpg" />
      <Polaroid size="sm" label="Lady Don" rotation={-1} imgSrc="/photo7.jpg" />
      <Polaroid size="sm" label="2 Kabir Singh" rotation={3} imgSrc="/photo8.jpg" />
    </div>
    <RevealedDigit digit="1" />
  </PageBase>
));

export const InnerPage9 = forwardRef<HTMLDivElement, PageProps>((props, ref) => {
  return (
    <PageBase ref={ref} pageNumber={7}>
      <h2 className="text-xl font-serif text-[#1A0F0A] mb-6">Things That Remind Me of You</h2>
      <div className="grid grid-cols-2 gap-4 flex-1 relative">
        {[
          { label: "food", color: "bg-[#D2B48C]/20" },
          { label: "comfort", color: "bg-[#556B2F]/20" },
          { label: "safe zone", color: "bg-[#FFD700]/20" },
          { label: "petrol", color: "bg-[#8B0000]/20" },
          { label: "shopping", color: "bg-[#E9967A]/20" },
          { label: "gossip", color: "bg-[#A52A2A]/20" },
        ].map((item, i) => (
          <div key={i} className={cn("flex flex-col items-center justify-center p-2 rounded border border-[#8B4513]/10", item.color)}>
            <span className="text-[0.65rem] font-sans uppercase tracking-widest text-[#5C3D1E]/60">{item.label}</span>
          </div>
        ))}
      </div>
      <RevealedDigit digit="9" />
    </PageBase>
  );
});

export const InnerPage10 = forwardRef<HTMLDivElement, PageProps>((props, ref) => (
  <PageBase ref={ref} pageNumber={8}>
    <h2 className="text-xl font-serif text-[#1A0F0A] mb-12">More Memories</h2>
    <div className="grid grid-cols-2 gap-x-2 gap-y-6 relative justify-items-center">
      <Polaroid size="sm" label="Hair is Hairing" rotation={2} imgSrc="/photo9.jpg" />
      <Polaroid size="sm" label="Laughter" rotation={-3} imgSrc="/photo10.jpg" />
      <Polaroid size="sm" label="Boss's" rotation={1} imgSrc="/photo11.jpg" />
      <Polaroid size="sm" label="Peace" rotation={-1} imgSrc="/photo12.jpg" />
    </div>
  </PageBase>
));

export const InnerPage11 = forwardRef<HTMLDivElement, PageProps>((props, ref) => (
  <PageBase ref={ref} pageNumber={9}>
    <h2 className="text-xl font-serif text-[#1A0F0A] mb-8">A Special Moment</h2>
    <div className="flex flex-col items-center flex-1">
      <Polaroid size="lg" label="Forever" rotation={-2} imgSrc="/photo14.jpg" labelClassName="text-lg" />
      <p className="mt-auto font-script text-[#5C3D1E] text-center italic">Hold onto the moments that make your heart smile.</p>
    </div>
  </PageBase>
));

export const InnerPage12 = forwardRef<HTMLDivElement, PageProps>((props, ref) => (
  <PageBase ref={ref} pageNumber={10}>
    <h2 className="text-xl font-serif text-[#1A0F0A] mb-4">Our Travels</h2>
    <svg viewBox="0 0 100 10" className="w-24 text-[#5C3D1E]/20 mb-12"><path d="M0 5 Q25 0, 50 5 T100 5" fill="none" stroke="currentColor" strokeWidth="2" /></svg>
    <div className="flex gap-2 justify-center items-start mt-4">
      <Polaroid size="sm" label="Snappy" rotation={3} imgSrc="/photo13.jpg" labelStyle={{ height: '17.5938px' }} />
      <Polaroid size="sm" label="Cute" rotation={-2} imgSrc="/photo15.jpg" />
    </div>
  </PageBase>
));







import { useTypewriter } from '../hooks/useTypewriter';
import { AnimatePresence, motion } from 'motion/react';

const LETTER_BODY = `There are moments so quietly beautiful that no photograph could ever capture them — they live only in the heart. You are the author of so many of those moments for me.

Thank you for every cup of tea made without being asked. For every worry carried silently so I wouldn't have to. For teaching me that love isn't always spoken — sometimes it's shown in the way you simply show up, again and again, no matter what.

You are my compass, my comfort, and my greatest inspiration.

With all my love, always,
[Your Name] ♥`;

export const LetterPage = forwardRef<HTMLDivElement, PageProps>((props, ref) => {
  return (
    <PageBase ref={ref} pageNumber={11}>
      <div className="w-full h-full bg-[#F5ECD7] flex flex-col items-center justify-center px-8 text-center">
        <Heart className="w-10 h-10 text-[#8B4513]/30 mb-8" strokeWidth={1} />
        <p className="font-serif text-[#5C3D1E] text-sm leading-relaxed mb-4">
          Happy Mother's Day, Mom! We don't have enough words to tell you how much we love you. You are such a strong, independent, kind, and loving woman. Your journey is truly inspiring in every way.
        </p>
        <p className="font-serif text-[#5C3D1E] text-sm leading-relaxed mb-4">
          From the very beginning, you have worked so hard to achieve everything you wanted without depending on others, and that is something we admire deeply. We can never thank you enough for all your hard work, sacrifices, and love.
        </p>
        <p className="font-serif text-[#5C3D1E] text-sm leading-relaxed italic">
          We are beyond proud of you, and we love you so, so much. ❤️
        </p>
      </div>
    </PageBase>
  );
});

export const BackCover = forwardRef<HTMLDivElement, PageProps>((props, ref) => (
  <div className="bg-gradient-to-br from-[#3D1205] via-[#5C2E1A] to-[#2C1810] w-full h-full relative overflow-hidden flex" ref={ref} data-density="hard">
    <div className="absolute inset-4 border-2 border-[#8B4513]/60 opacity-60">
      <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-[#8B4513]" />
      <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-[#8B4513]" />
      <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-[#8B4513]" />
      <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-[#8B4513]" />
    </div>

    <div className="flex flex-col items-center justify-end w-full h-full p-12 pb-8 relative z-10">
      <p className="font-script text-[#C8A96E] text-xl mb-1 opacity-40">Made with ♥</p>
      <p className="font-sans text-[0.55rem] uppercase tracking-[0.3em] text-[#C8A96E]/30">2026</p>
    </div>
    
    <div className="absolute left-0 top-0 bottom-0 w-4 bg-gradient-to-r from-transparent to-black/30 z-20" />
  </div>
));
