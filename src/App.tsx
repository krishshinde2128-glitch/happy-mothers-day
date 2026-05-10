import React, { useState, useRef, useCallback, useEffect } from 'react';
import HTMLFlipBook from 'react-pageflip';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight, Sparkles, Heart } from 'lucide-react';
import { NavBar } from './components/NavBar';
import { 
  CoverPage, InnerPage1, InnerPage2, InnerPage3, InnerPage4, 
  InnerPage5, InnerPage6, InnerPage9, 
  InnerPage10, InnerPage11, InnerPage12, LetterPage, BackCover 
} from './components/Pages';
import { useTypewriter } from './hooks/useTypewriter';
import { cn } from './lib/utils';

const LETTER_BODY = `to the woman who means the world to us,
Happy Mother’s Day ❤️

You are more than just our mother,
You are our safest place,
Our biggest supporter,
And truly, our best friend.

We share our laughter, secrets, stories,
And every little part of our lives with you,
Because talking to you has always felt
Like talking to home.

You are funny in ways that brighten our hardest days,
Intelligent in ways that inspire us,
Smart and practical in everything you do,
And strong in ways we admire every single day.

You work so hard,
Yet still come home with love in your hands,
Cooking meals for us,
Making sure we are cared for,
Even when you must be tired yourself.

The little things you do every day
May seem ordinary to the world,
But to us, they mean everything.

We are so lucky and grateful
To have a mother like you.
No words will ever truly be enough
To explain how much we love you.

Thank you for being our mother,
Our comfort,
And our forever best friend. ❤️`;

const CORRECT_CODE = ['3', '7', '1', '9'];
const LAST_PAGE_INDEX = 11;

export default function App() {
  const [activeTab, setActiveTab] = useState('memories');
  const [currentPage, setCurrentPage] = useState(0);
  const [codeInput, setCodeInput] = useState(['', '', '', '']);
  const [showLetter, setShowLetter] = useState(false);
  const [inputError, setInputError] = useState(false);
  
  const bookRef = useRef<any>(null);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  const { displayedText, isDone } = useTypewriter(showLetter ? LETTER_BODY : '', 15);

  const handleReset = () => {
    setActiveTab('memories');
    setCurrentPage(0);
    setShowLetter(false);
    setCodeInput(['', '', '', '']);
    setInputError(false);
    bookRef.current?.pageFlip()?.turnToPage(0);
  };

  const onFlip = useCallback((e: any) => {
    setCurrentPage(e.data);
  }, []);

  const handleInput = (index: number, value: string) => {
    const digit = value.slice(-1);
    if (digit !== '' && !/^[0-9]$/.test(digit)) return;

    const next = [...codeInput];
    next[index] = digit;
    setCodeInput(next);
    if (digit !== '' && index < 3) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleSubmitCode = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (codeInput.join('') === CORRECT_CODE.join('')) {
      setShowLetter(true);
    } else {
      setInputError(true);
      setTimeout(() => {
        setInputError(false);
        setCodeInput(['', '', '', '']);
        inputRefs.current[0]?.focus();
      }, 2500);
    }
  };

  useEffect(() => {
    if (currentPage >= LAST_PAGE_INDEX && activeTab === 'memories' && !showLetter) {
       // Focus first input when on the last page
       const timer = setTimeout(() => inputRefs.current[0]?.focus(), 1000);
       return () => clearTimeout(timer);
    }
  }, [currentPage, activeTab, showLetter]);

  return (
    <div className="min-h-screen relative overflow-hidden font-sans select-none">
      <div className="noise-overlay" />
      
      {/* Background Watermarks */}
      <div className="watermark top-10 left-10">M</div>
      <div className="watermark bottom-10 right-10">♡</div>

      <NavBar activeTab={activeTab} setActiveTab={setActiveTab} />

      <main className="pt-20 pb-10 px-4 min-h-screen flex items-center justify-center relative z-10">
        <AnimatePresence mode="wait">
          {activeTab === 'memories' ? (
            <motion.div
              key="memories"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative flex flex-col items-center"
            >
              {/* Halo Effect */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-gradient-radial from-[rgba(139,69,19,0.2)] to-transparent blur-[60px] pointer-events-none" />

              <div className="relative z-20">
                <HTMLFlipBook
                  width={420}
                  height={560}
                  size="fixed"
                  minWidth={280}
                  maxWidth={500}
                  drawShadow={true}
                  flippingTime={900}
                  usePortrait={false}
                  startPage={0}
                  showCover={true}
                  mobileScrollSupport={false}
                  onFlip={onFlip}
                  className="book-shadow"
                  ref={bookRef}
                >
                  <CoverPage />
                  <InnerPage1 />
                  <InnerPage2 />
                  <InnerPage3 />
                  <InnerPage4 />
                  <InnerPage5 />
                  <InnerPage6 />
                  <InnerPage9 />
                  <InnerPage10 />
                  <InnerPage11 />
                  <InnerPage12 />
                  <LetterPage />
                  <BackCover />
                </HTMLFlipBook>

                {/* Code Entry — Positioned on the right page */}
                <AnimatePresence>
                  {currentPage >= LAST_PAGE_INDEX && (
                    <motion.div 
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      className="absolute left-[75%] -translate-x-1/2 top-[45%] -translate-y-1/2 w-[280px] z-[999] flex flex-col items-center gap-5 pointer-events-auto"
                    >
                      {/* 1. Small Wax Seal */}
                      <div className="relative mb-2">
                        <svg viewBox="0 0 100 100" className="w-[45px] h-[45px]">
                          <circle cx="50" cy="50" r="40" fill="#7A1C2E" stroke="#D4AF37" strokeWidth="1.5" />
                          <text x="50" y="58" fontSize="26" textAnchor="middle" fill="#D4AF37" className="font-serif italic font-bold">M</text>
                        </svg>
                      </div>

                      {/* 2. Heading */}
                      <div className="flex flex-col items-center gap-2">
                        <h2 className="font-script text-[1.6rem] text-[#D4AF37] text-center m-0 leading-tight">Open the final letter</h2>
                        
                        {/* 3. Subtext */}
                        <p className="font-sans text-[0.65rem] uppercase tracking-[0.15em] text-[#C8A96E] opacity-70 text-center m-0">
                          Enter the four numbers you found
                        </p>
                      </div>
                      
                      {/* 4. Input Row & Autofill Nuclear Option */}
                      <form 
                        autoComplete="off" 
                        onSubmit={e => e.preventDefault()}
                        className="flex flex-col items-center gap-4 mt-2"
                      >
                        <input type="text" style={{ display: 'none' }} autoComplete="username" />
                        
                        <div className="flex gap-3">
                          {[0, 1, 2, 3].map(i => (
                            <input
                              key={i}
                              ref={el => (inputRefs.current[i] = el)}
                              type="tel"
                              inputMode="numeric"
                              maxLength={1}
                              value={codeInput[i]}
                              onChange={e => handleInput(i, e.target.value)}
                              onKeyDown={e => {
                                if (e.key === 'Backspace' && !codeInput[i] && i > 0) {
                                  inputRefs.current[i - 1]?.focus();
                                }
                              }}
                              autoComplete="off"
                              autoCorrect="off"
                              autoCapitalize="off"
                              spellCheck={false}
                              data-form-type="other"
                              data-lpignore="true"
                              // @ts-ignore
                              data-1p-ignore="true"
                              className="w-[52px] h-[64px] bg-white/[0.08] border border-[#D4AF37]/40 rounded-[4px] text-center font-serif font-bold text-[2rem] text-[#FFD700] focus:outline-none focus:border-[#D4AF37] focus:bg-white/[0.15] caret-[#D4AF37] transition-all shadow-inner"
                            />
                          ))}
                        </div>

                        {/* 5. Error Message */}
                        <div className="h-4">
                          <AnimatePresence>
                            {inputError && (
                              <motion.p 
                                initial={{ opacity: 0, y: -5 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: 5 }}
                                className="font-script italic text-[0.9rem] text-[#E07070] text-center m-0"
                              >
                                Not quite, dear... 💫
                              </motion.p>
                            )}
                          </AnimatePresence>
                        </div>

                        {/* 6. Submit Link */}
                        <button
                          type="button"
                          onClick={handleSubmitCode}
                          className="font-script text-[1.2rem] text-[#D4AF37] tracking-[0.05em] hover:text-white hover:scale-105 active:scale-95 transition-all bg-transparent border-none p-0 cursor-pointer"
                        >
                          ✦ Open the letter ✦
                        </button>
                      </form>

                      {/* 7. Back Hint */}
                      {codeInput.every(d => d === '') && (
                        <p className="font-sans text-[0.55rem] text-[#C8A96E] opacity-40 text-center m-0">
                          ← flip back to find the numbers
                        </p>
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Controls */}
              <div className="mt-8 flex flex-col items-center gap-4 z-30">
                <div className="flex items-center gap-8">
                  <button
                    onClick={() => bookRef.current?.pageFlip()?.flipPrev()}
                    className="flex items-center gap-2 px-4 py-2 rounded-full border border-[#D4AF37]/30 bg-[#2C1810]/40 backdrop-blur-md text-[#C8A96E] text-[0.7rem] uppercase tracking-wider hover:border-[#D4AF37] hover:shadow-[0_0_10px_rgba(212,175,55,0.3)] transition-all"
                  >
                    <ChevronLeft className="w-4 h-4" /> PREV
                  </button>
                  <span className="text-[#C8A96E]/60 text-xs font-serif italic">
                    Page {currentPage} of 14
                  </span>
                  <button
                    onClick={() => bookRef.current?.pageFlip()?.flipNext()}
                    className="flex items-center gap-2 px-4 py-2 rounded-full border border-[#D4AF37]/30 bg-[#2C1810]/40 backdrop-blur-md text-[#C8A96E] text-[0.7rem] uppercase tracking-wider hover:border-[#D4AF37] hover:shadow-[0_0_10px_rgba(212,175,55,0.3)] transition-all"
                  >
                    NEXT <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
                
                {currentPage > 0 && currentPage < LAST_PAGE_INDEX && (
                  <p className="font-sans text-[0.6rem] uppercase tracking-[0.2em] text-[#C8A96E]/50 animate-pulse">
                    Keep flipping to the very end ✦
                  </p>
                )}
              </div>

              {/* Final Letter Reveal Modal */}
              <AnimatePresence>
                {showLetter && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="fixed inset-0 z-[10000] bg-[#F5ECD7] flex sm:items-start md:items-center justify-center p-8 sm:p-20 overflow-y-auto"
                  >
                    <div className="max-w-2xl w-full flex flex-col py-12 m-auto">
                      <div className="w-full flex justify-center mb-12">
                         <Heart className="w-10 h-10 text-[#8B4513]/30" strokeWidth={1} />
                      </div>

                      <p className="font-serif text-lg text-[#1A0F0A] leading-[1.8] whitespace-pre-wrap">
                        {displayedText}
                        {!isDone && <span className="animate-pulse inline-block ml-1">|</span>}
                      </p>

                      {isDone && (
                        <motion.div
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          transition={{ delay: 0.5 }}
                          className="mt-16 flex flex-col items-center gap-6"
                        >
                          <div className="w-14 h-14 bg-[#7A1C2E] rounded-full flex items-center justify-center border border-[#D4AF37] shadow-lg">
                            <span className="text-[#D4AF37] font-serif italic text-xl">M</span>
                          </div>
                          <p className="font-serif italic text-[#5C3D1E] text-base tracking-wide">Happy Mother's Day ♥</p>
                          <button
                            onClick={handleReset}
                            className="font-sans text-[0.7rem] uppercase tracking-[0.3em] text-[#5C3D1E]/40 hover:text-[#5C3D1E] transition-colors mt-8"
                          >
                            Read again
                          </button>
                        </motion.div>
                      )}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ) : (
            <motion.div
              key="story"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="max-w-xl w-full bg-[#2C1810]/40 backdrop-blur-xl border border-[#D4AF37]/30 p-12 rounded-2xl shadow-2xl text-center"
            >
              <h2 className="text-3xl font-serif italic text-[#F5ECD7] mb-6">Our Eternal Bond</h2>
              <div className="w-16 h-px bg-[#D4AF37]/40 mx-auto mb-8" />
              <p className="text-[#C8A96E] font-sans leading-relaxed mb-8">
                Every story has a heart, and you are the heart of ours. This journal is a small collection of the vast universe of love you've created for us. 
              </p>
              <p className="text-[#C8A96E] font-script text-xl italic mb-10">
                "A mother's love is the fuel that enables a normal human being to do the <span className="text-[#FFD700]">impossible</span>."
              </p>
              <button 
                onClick={() => setActiveTab('memories')}
                className="text-[#FFD700] border-b border-[#FFD700]/40 pb-1 text-sm tracking-widest uppercase hover:text-white hover:border-white transition-all"
              >
                Back to Memories
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}
