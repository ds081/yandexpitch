import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// --- COMPONENTS ---

const TitleSlide = () => {
  return (
    <motion.div 
      className="w-full h-full flex flex-col items-center justify-center relative z-10"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.1, filter: "blur(10px)" }}
      transition={{ duration: 0.8 }}
    >
        <motion.div
            initial={{ y: 40, opacity: 0, filter: "blur(20px)" }}
            animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="relative"
        >
            <h1 className="text-[12vw] font-extrabold tracking-tighter leading-none text-white select-none">
                SANCE <span className="text-red-600">AI</span>
            </h1>
            
            {/* Subtle decorative elements matching the system theme */}
            <motion.div 
              initial={{ width: 0, opacity: 0 }}
              animate={{ width: "100%", opacity: 1 }}
              transition={{ delay: 0.8, duration: 1.2, ease: "circOut" }}
              className="absolute -bottom-8 left-0 w-full flex justify-between items-center"
            >
               <span className="font-mono text-xs tracking-[0.3em] text-neutral-600 uppercase">System Online</span>
               <div className="h-px bg-neutral-800 flex-grow mx-4"></div>
               <div className="w-1.5 h-1.5 bg-red-600 rounded-full animate-pulse"></div>
            </motion.div>
        </motion.div>
    </motion.div>
  );
};

const ProblemSlide = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.1 }
    }
  };

  const textVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] }
    }
  };

  return (
    <motion.div 
      className="relative z-10 w-full h-full max-w-[2400px] mx-auto p-8 lg:p-12 flex flex-col"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      exit={{ opacity: 0, y: -20, transition: { duration: 0.5 } }}
    >
        <div className="flex-1 flex flex-col h-full w-full">
          {/* HEADER */}
          <div className="mb-8 relative shrink-0">
            <motion.div variants={textVariants}>
              <span className="block text-red-600 font-mono text-sm tracking-[0.2em] uppercase mb-3 flex items-center gap-3 font-semibold">
                <span className="w-2.5 h-2.5 bg-red-600 rounded-sm animate-pulse"></span>
                Критический сбой системы
              </span>
              <h1 className="text-7xl xl:text-[7.5rem] leading-[0.8] font-extrabold tracking-tighter text-white uppercase">
                Продажи <span className="opacity-40">Сломаны.</span>
              </h1>
            </motion.div>
          </div>

          {/* DATA GRID */}
          <div className="flex-grow grid grid-cols-2 border-t border-neutral-800 border-l border-r border-b">
            {/* Cell 1 */}
            <motion.div 
              className="border-b border-r border-neutral-800 p-8 xl:p-12 flex flex-col justify-center group hover:bg-neutral-900/30 transition-colors"
              variants={textVariants}
            >
              <div className="font-mono text-sm xl:text-base text-neutral-500 uppercase tracking-widest mb-4">Текучка кадров</div>
              <div>
                <div className="text-[6rem] xl:text-[9rem] leading-[0.9] font-semibold tracking-tighter mb-4 text-white group-hover:text-red-500 transition-colors duration-300">
                  30%<span className="text-5xl xl:text-7xl align-top text-neutral-500 ml-3">+</span>
                </div>
                <p className="text-2xl xl:text-4xl text-neutral-300 font-normal leading-tight max-w-2xl">
                  В отделах продаж. <span className="text-white font-semibold">90%+</span> в колл-центрах.
                </p>
              </div>
            </motion.div>

            {/* Cell 2 */}
            <motion.div 
              className="border-b border-neutral-800 p-8 xl:p-12 flex flex-col justify-center group hover:bg-neutral-900/30 transition-colors"
              variants={textVariants}
            >
              <div className="font-mono text-sm xl:text-base text-neutral-500 uppercase tracking-widest mb-4">Эффективность</div>
              <div>
                <div className="text-[6rem] xl:text-[9rem] leading-[0.9] font-semibold tracking-tighter mb-4 text-white group-hover:text-red-500 transition-colors duration-300">
                  35%
                </div>
                <p className="text-2xl xl:text-4xl text-neutral-300 font-normal leading-tight max-w-2xl">
                  Времени менеджер продаёт. Остальное — <span className="text-white font-semibold">CRM и отчёты</span>.
                </p>
              </div>
            </motion.div>

            {/* Cell 3 */}
            <motion.div 
              className="border-r border-neutral-800 p-8 xl:p-12 flex flex-col justify-center group hover:bg-neutral-900/30 transition-colors"
              variants={textVariants}
            >
              <div className="font-mono text-sm xl:text-base text-neutral-500 uppercase tracking-widest mb-4">Скорость реакции</div>
              <div>
                <div className="text-[6rem] xl:text-[9rem] leading-[0.9] font-semibold tracking-tighter mb-4 text-white group-hover:text-red-500 transition-colors duration-300">
                  5<span className="text-[4rem] xl:text-[6rem] ml-3 tracking-normal text-neutral-500">мин</span>
                </div>
                <p className="text-2xl xl:text-4xl text-neutral-300 font-normal leading-tight max-w-2xl">
                  После заявки — конверсия падает на <span className="text-white font-semibold">80%</span>.
                </p>
              </div>
            </motion.div>

            {/* Cell 4 */}
            <motion.div 
              className="p-8 xl:p-12 flex flex-col justify-center group hover:bg-neutral-900/30 transition-colors"
              variants={textVariants}
            >
              <div className="font-mono text-sm xl:text-base text-neutral-500 uppercase tracking-widest mb-4">Разрыв результатов</div>
              <div>
                <div className="text-[6rem] xl:text-[9rem] leading-[0.9] font-semibold tracking-tighter mb-4 text-white group-hover:text-red-500 transition-colors duration-300">
                  2-3<span className="text-[4rem] xl:text-[6rem] ml-3 text-neutral-500 tracking-normal">x</span>
                </div>
                <p className="text-2xl xl:text-4xl text-neutral-300 font-normal leading-tight max-w-2xl">
                  Разница между лучшим и худшим продавцом в команде.
                </p>
              </div>
            </motion.div>
          </div>

          {/* FOOTER */}
          <motion.div 
            className="mt-8 shrink-0 flex items-center justify-between"
            variants={textVariants}
          >
            <h2 className="text-3xl xl:text-5xl font-medium tracking-tight leading-tight text-white">
              Это не решается наймом. <span className="text-neutral-500">Это системная проблема.</span>
            </h2>
          </motion.div>
        </div>

        {/* BOTTOM PROGRESS BAR */}
        <div className="absolute bottom-0 left-0 w-full h-1.5 bg-neutral-900">
          <motion.div 
            className="h-full bg-red-600"
            initial={{ width: 0 }}
            animate={{ width: "35%" }} 
            transition={{ duration: 1.5, ease: "circOut", delay: 0.5 }}
          />
        </div>
    </motion.div>
  );
};

const BlackBoxSlide = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.1 }
    }
  };

  const textVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] }
    }
  };

  return (
    <motion.div 
      className="relative z-10 w-full h-full max-w-[2400px] mx-auto p-8 lg:p-12 flex flex-col justify-center"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      exit={{ opacity: 0, y: -20, transition: { duration: 0.5 } }}
    >
        <div className="flex-1 flex flex-col justify-center">
            {/* MAIN STATEMENT */}
            <motion.div variants={textVariants} className="mb-12 xl:mb-20">
                 <h1 className="text-6xl xl:text-[7rem] leading-[0.9] font-extrabold tracking-tighter text-white uppercase mb-8">
                    Продажи = <br />
                    <span className="text-neutral-500">Реклама до </span>
                    <span className="text-red-600 block mt-2">performance marketing.</span>
                 </h1>
            </motion.div>

            {/* THE MISSING LIST */}
            <motion.div 
              variants={textVariants} 
              className="grid grid-cols-1 md:grid-cols-3 gap-8 border-t border-b border-neutral-800 py-12 mb-16"
            >
                 {['Нет a/b тестов', 'Нет сквозной атрибуции', 'Нет авто-оптимизации'].map((item, i) => (
                    <div key={i} className="flex flex-col gap-4">
                        <div className="w-12 h-1.5 bg-red-600/50 mb-2"></div>
                        <h3 className="text-2xl xl:text-4xl font-medium text-neutral-400">{item}</h3>
                    </div>
                 ))}
            </motion.div>

            {/* THE INSIGHT */}
            <motion.div variants={textVariants}>
                <div className="inline-block border-l-4 border-red-600 pl-8 py-2">
                    <p className="font-mono text-neutral-500 text-sm xl:text-base mb-2 tracking-widest uppercase">Root Cause</p>
                    <p className="text-3xl xl:text-5xl leading-tight text-white max-w-4xl">
                        Исполнитель — <span className="text-white border-b-2 border-red-600">человек</span>. 
                        <br className="hidden md:block"/> <span className="text-neutral-500">Он не детерминирован.</span>
                    </p>
                </div>
            </motion.div>
        </div>

        {/* BOTTOM PROGRESS BAR */}
        <div className="absolute bottom-0 left-0 w-full h-1.5 bg-neutral-900">
          <motion.div 
            className="h-full bg-red-600"
            initial={{ width: 0 }}
            animate={{ width: "66%" }} 
            transition={{ duration: 1.5, ease: "circOut", delay: 0.5 }}
          />
        </div>
    </motion.div>
  );
};

// --- MAIN APP ---

const App = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const lastScrollTime = useRef(0);
  
  const slides = [
    <TitleSlide key="title" />,
    <ProblemSlide key="problem" />,
    <BlackBoxSlide key="blackbox" />
  ];
  const totalSlides = slides.length;

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % totalSlides);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + totalSlides) % totalSlides);
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (['ArrowRight', 'ArrowDown', 'Space', 'Enter'].includes(e.code)) {
        e.preventDefault(); // Prevent default page scroll
        nextSlide();
      } else if (['ArrowLeft', 'ArrowUp'].includes(e.code)) {
        e.preventDefault();
        prevSlide();
      }
    };

    const handleWheel = (e: WheelEvent) => {
      const now = Date.now();
      // Throttle scroll events to prevent skipping multiple slides (800ms)
      if (now - lastScrollTime.current < 800) return;

      // Threshold to avoid accidental sensitivity
      if (Math.abs(e.deltaY) > 10 || Math.abs(e.deltaX) > 10) {
        // Handle both vertical (wheel) and horizontal (swipe) scrolling
        // e.delta > 0 usually means "scrolling down/right" -> Next Slide
        if (e.deltaX > 10 || e.deltaY > 10) {
           nextSlide();
           lastScrollTime.current = now;
        } else if (e.deltaX < -10 || e.deltaY < -10) {
           prevSlide();
           lastScrollTime.current = now;
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('wheel', handleWheel, { passive: false });

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('wheel', handleWheel);
    };
  }, []); // Dependencies are empty because functional state updates are used

  return (
    <div 
      onClick={nextSlide} 
      className="w-screen h-screen bg-black text-white overflow-hidden relative selection:bg-red-600 selection:text-white flex flex-col font-inter cursor-pointer"
    >
      {/* Global Background Grid Pattern */}
      <div 
        className="absolute inset-0 z-0 opacity-[0.05]" 
        style={{ 
          backgroundImage: 'linear-gradient(to right, #333 1px, transparent 1px), linear-gradient(to bottom, #333 1px, transparent 1px)',
          backgroundSize: '40px 40px'
        }}
      />

      <AnimatePresence mode="wait">
        {slides[currentSlide]}
      </AnimatePresence>

      {/* Navigation Hint & Slide Counter */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.5 }}
        className="absolute bottom-4 right-6 font-mono text-xs text-neutral-600 z-20 pointer-events-none"
      >
        SLIDE {currentSlide + 1 < 10 ? `0${currentSlide + 1}` : currentSlide + 1} / {totalSlides < 10 ? `0${totalSlides}` : totalSlides}
      </motion.div>

      {/* Optional Hint on left */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.3 }}
        exit={{ opacity: 0 }}
        className="absolute bottom-4 left-6 font-mono text-[10px] text-neutral-700 pointer-events-none hidden md:block"
      >
        USE ARROWS OR SCROLL
      </motion.div>

    </div>
  );
};

export default App;