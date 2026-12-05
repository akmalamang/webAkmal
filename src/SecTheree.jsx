import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { motion } from 'framer-motion';
import Tilt from 'react-parallax-tilt';
import mata from './assets/mata.png';
import port1 from './assets/port-1.png';
import port2 from './assets/port-2.png';
import port3 from './assets/port-3.png';
import port4 from './assets/port-4.png';

const cards = [
  {
    title: 'Store T-shirt Website',
    img: port1,
    desc: 'Website toko kaos online dengan katalog produk, keranjang, dan halaman detail produk.',
    tech: ['React', 'Tailwind CSS'],
    link: '#',
  },
  {
    title: 'Slider Hero Mobile Legends',
    img: port2,
    desc: 'Hero slider interaktif bertema Mobile Legends dengan transisi halus antar hero.',
    tech: ['React', 'Swiper', 'Tailwind CSS'],
    link: '#',
  },
  {
    title: 'Company Website',
    img: port3,
    desc: 'Website company profile yang responsif dengan section layanan, tentang kami, dan kontak.',
    tech: ['React', 'Tailwind CSS'],
    link: '#',
  },
  {
    title: 'FilFlix Website',
    img: port4,
    desc: 'Website katalog film dengan pencarian dan halaman detail film.',
    tech: ['React', 'REST API', 'Tailwind CSS'],
    link: '#',
  },
];

// Class harus ditulis lengkap agar terdeteksi Tailwind
const CARD_ANIM = {
  next: { out: 'animate-cardOutNext', in: 'animate-cardInNext' },
  prev: { out: 'animate-cardOutPrev', in: 'animate-cardInPrev' },
};

const CLOSE_MS = 300;
const SWITCH_MS = 200;

/**
 * Compute shortest cyclic offset for Coverflow positioning across N cards.
 */
const getCyclicOffset = (index, active, total) => {
  let diff = index - active;
  if (diff > total / 2) diff -= total;
  if (diff < -total / 2) diff += total;
  return diff;
};

export const SecTheree = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const [selectedIndex, setSelectedIndex] = useState(null);
  const [isClosing, setIsClosing] = useState(false);
  const [direction, setDirection] = useState('next');
  const [phase, setPhase] = useState('in'); // 'in' | 'out'
  const busy = useRef(false);
  const timers = useRef([]);
  const pointerStartX = useRef(null);

  const selected = selectedIndex !== null ? cards[selectedIndex] : null;

  const later = (fn, ms) => {
    const id = setTimeout(fn, ms);
    timers.current.push(id);
  };

  // Bersihkan timer saat unmount
  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  // Gentle auto-advance Coverflow when idle
  useEffect(() => {
    if (isPaused || selectedIndex !== null) return;
    const id = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % cards.length);
    }, 4000);
    return () => clearInterval(id);
  }, [isPaused, selectedIndex]);

  const open = (index) => {
    setDirection('next');
    setPhase('in');
    setIsClosing(false);
    setSelectedIndex(index);
  };

  const close = () => {
    if (busy.current) return;
    busy.current = true;
    setIsClosing(true);
    later(() => {
      setSelectedIndex(null);
      setIsClosing(false);
      busy.current = false;
    }, CLOSE_MS);
  };

  const go = (dir) => {
    if (busy.current || selectedIndex === null) return;
    busy.current = true;
    setDirection(dir);
    setPhase('out');
    later(() => {
      setSelectedIndex((i) => (dir === 'next' ? (i + 1) % cards.length : (i - 1 + cards.length) % cards.length));
      setPhase('in');
      busy.current = false;
    }, SWITCH_MS);
  };

  const shiftCoverflow = (dir) => {
    setActiveIndex((prev) => (dir === 'next' ? (prev + 1) % cards.length : (prev - 1 + cards.length) % cards.length));
  };

  // Keyboard: Esc, ArrowLeft, ArrowRight
  useEffect(() => {
    if (selectedIndex === null) return;
    const onKey = (e) => {
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowLeft') go('prev');
      if (e.key === 'ArrowRight') go('next');
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selectedIndex]);

  // Kunci scroll body saat modal terbuka
  useEffect(() => {
    document.body.style.overflow = selected ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [selected]);

  const handlePointerDown = (e) => {
    pointerStartX.current = e.clientX;
  };

  const handlePointerUp = (e) => {
    if (pointerStartX.current === null) return;
    const delta = e.clientX - pointerStartX.current;
    pointerStartX.current = null;
    if (Math.abs(delta) > 45) {
      shiftCoverflow(delta < 0 ? 'next' : 'prev');
    }
  };

  return (
    <div id="portfolio" className="bg-slate-200/80 dark:bg-[#19376D] relative pt-10 min-[800px]:pt-[120px] pb-20 overflow-hidden transition-colors duration-300">
      <motion.h1
        initial={{ opacity: 0, rotateX: -25, y: 20 }}
        whileInView={{ opacity: 1, rotateX: 0, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6 }}
        style={{ transformPerspective: 800 }}
        className="text-center text-slate-900 dark:text-white text-[20px] min-[600px]:text-2xl font-semibold mb-10"
      >
        My Best Selected Portfolio
      </motion.h1>

      {/* 3D Coverflow Stage */}
      <div
        className="relative h-[360px] sm:h-[380px] flex items-center justify-center perspective-1200 select-none"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
      >
        <div className="relative w-full max-w-5xl h-full flex items-center justify-center preserve-3d">
          {cards.map((card, index) => {
            const offset = getCyclicOffset(index, activeIndex, cards.length);
            const isCenter = offset === 0;
            const absOffset = Math.abs(offset);

            const xShift = absOffset >= 2 ? 0 : offset * 225;
            const rotateY = absOffset >= 2 ? 0 : offset === 0 ? 0 : offset > 0 ? -28 : 28;
            const scale = isCenter ? 1.04 : absOffset === 1 ? 0.85 : 0.7;
            const opacity = isCenter ? 1 : absOffset === 1 ? 0.82 : 0;
            const zIndex = 30 - absOffset * 10;

            return (
              <motion.div
                key={card.title}
                animate={{
                  x: xShift,
                  rotateY,
                  scale,
                  opacity,
                }}
                transition={{ type: 'spring', stiffness: 220, damping: 24 }}
                style={{
                  zIndex,
                  transformPerspective: 1200,
                }}
                onClick={() => (isCenter ? open(index) : setActiveIndex(index))}
                className="absolute w-[280px] sm:w-[320px] cursor-pointer"
              >
                <Tilt
                  tiltEnable={isCenter}
                  tiltMaxAngleX={12}
                  tiltMaxAngleY={12}
                  perspective={1000}
                  glareEnable={isCenter}
                  glareMaxOpacity={0.2}
                  className="preserve-3d"
                >
                  <div
                    className={`bg-white border ${
                      isCenter ? 'border-blue-400/60 dark:border-[#A5D7E8]/60 shadow-2xl' : 'border-slate-200 dark:border-white/10 shadow-lg'
                    } dark:bg-[#0B2447] rounded-xl overflow-hidden transition-colors duration-300`}
                  >
                    <div className="p-4 relative">
                      <h2 className="text-[#19376D] dark:text-[#A5D7E8] mb-1 text-sm font-medium">Web Design</h2>
                      <h3 className="text-slate-900 dark:text-white text-lg font-semibold pr-8 truncate">{card.title}</h3>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          open(index);
                        }}
                        aria-label={`Lihat detail ${card.title}`}
                        className="absolute right-3 top-3 p-1.5 rounded-full hover:bg-slate-100 dark:hover:bg-white/10 transition"
                      >
                        <img src={mata} alt="Detail" className="w-[22px] invert opacity-75 dark:invert-0 dark:opacity-100" />
                      </button>
                    </div>
                    <img src={card.img} alt={card.title} draggable={false} className="w-full h-[200px] object-cover" />
                    <div className="px-4 py-2.5 flex items-center justify-between text-xs text-slate-500 dark:text-slate-300 border-t border-slate-100 dark:border-white/10">
                      <span>{card.tech.slice(0, 2).join(' • ')}</span>
                      <span className="font-semibold text-blue-600 dark:text-[#A5D7E8]">{isCenter ? 'Lihat Detail ↗' : 'Fokuskan'}</span>
                    </div>
                  </div>
                </Tilt>
              </motion.div>
            );
          })}
        </div>

        {/* Coverflow Controls */}
        <button
          type="button"
          onClick={() => shiftCoverflow('prev')}
          aria-label="Portfolio sebelumnya"
          className="absolute left-3 sm:left-8 z-40 w-10 h-10 rounded-full bg-white/90 dark:bg-[#0B2447]/90 border border-slate-300 dark:border-white/20 text-slate-800 dark:text-white shadow-lg flex items-center justify-center text-xl hover:scale-110 active:scale-95 transition"
        >
          ‹
        </button>
        <button
          type="button"
          onClick={() => shiftCoverflow('next')}
          aria-label="Portfolio berikutnya"
          className="absolute right-3 sm:right-8 z-40 w-10 h-10 rounded-full bg-white/90 dark:bg-[#0B2447]/90 border border-slate-300 dark:border-white/20 text-slate-800 dark:text-white shadow-lg flex items-center justify-center text-xl hover:scale-110 active:scale-95 transition"
        >
          ›
        </button>
      </div>

      {/* Dot Indicators */}
      <div className="flex justify-center gap-2 mt-4">
        {cards.map((card, i) => (
          <button
            key={card.title}
            type="button"
            onClick={() => setActiveIndex(i)}
            aria-label={`Pilih ${card.title}`}
            className={`h-2.5 rounded-full transition-all duration-300 ${
              i === activeIndex ? 'w-7 bg-[#19376D] dark:bg-[#A5D7E8]' : 'w-2.5 bg-slate-400/60 dark:bg-white/30 hover:bg-slate-500'
            }`}
          />
        ))}
      </div>

      {/* Modal */}
      {selected &&
        createPortal(
          <div className={`fixed inset-0 z-[200] flex items-center justify-center bg-black/70 p-4 ${isClosing ? 'animate-backdropOut' : 'animate-backdropIn'}`} onClick={close} role="dialog" aria-modal="true">
            {/* Panel: animasi buka/tutup 3D */}
            <div className={`relative w-full max-w-[560px] max-h-[90vh] overflow-y-auto bg-white dark:bg-[#0B2447] rounded-xl shadow-2xl transition-colors duration-300 ${isClosing ? 'animate-modalOut' : 'animate-modalIn'}`} onClick={(e) => e.stopPropagation()}>
              <button onClick={close} className="absolute top-3 right-3 z-10 w-8 h-8 flex items-center justify-center rounded-full bg-black/50 text-white hover:bg-black/80" aria-label="Tutup">
                ✕
              </button>

              {/* Konten: animasi pindah card 3D */}
              <div className={CARD_ANIM[direction][phase]}>
                <div className="relative">
                  <img src={selected.img} alt={selected.title} className="w-full h-[240px] object-cover rounded-t-xl" />

                  <button
                    onClick={() => go('prev')}
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center rounded-full bg-black/50 text-white text-xl hover:bg-black/80 active:scale-95 transition"
                    aria-label="Project sebelumnya"
                  >
                    ‹
                  </button>
                  <button
                    onClick={() => go('next')}
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center rounded-full bg-black/50 text-white text-xl hover:bg-black/80 active:scale-95 transition"
                    aria-label="Project berikutnya"
                  >
                    ›
                  </button>

                  <span className="absolute bottom-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-black/50 text-white text-xs">
                    {selectedIndex + 1} / {cards.length}
                  </span>
                </div>

                <div className="p-6">
                  <h2 className="text-[#19376D] dark:text-[#A5D7E8] text-sm font-medium mb-1">Web Design</h2>
                  <h3 className="text-slate-900 dark:text-white text-2xl font-semibold mb-3">{selected.title}</h3>
                  <p className="text-slate-600 dark:text-gray-300 mb-4">{selected.desc}</p>

                  <div className="flex flex-wrap gap-2 mb-5">
                    {selected.tech.map((t) => (
                      <span key={t} className="px-3 py-1 text-sm rounded-full bg-sky-100 text-[#19376D] dark:bg-[#19376D] dark:text-[#A5D7E8]">
                        {t}
                      </span>
                    ))}
                  </div>

                  <a href={selected.link} target="_blank" rel="noreferrer" className="inline-block px-5 py-2 rounded-lg bg-[#19376D] text-white dark:bg-[#A5D7E8] dark:text-[#0B2447] font-semibold hover:opacity-90">
                    Lihat Project
                  </a>
                </div>
              </div>
            </div>
          </div>,
          document.body,
        )}
    </div>
  );
};
