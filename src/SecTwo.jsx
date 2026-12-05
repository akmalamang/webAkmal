/* eslint-disable react/prop-types */
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import uiUx from './assets/ui ux.png';
import mask from './assets/Mask group.png';
import gambar1 from './assets/gambar-2 1.png';
import gambar2 from './assets/gamabr-3 1.png';

const ServiceCard = ({ img, title, projects, visible, onToggle }) => (
  <motion.div
    whileHover={{ scale: 1.02, rotateX: 3, rotateY: -3, y: -3 }}
    transition={{ type: 'spring', stiffness: 300, damping: 22 }}
    style={{ transformPerspective: 1000 }}
    className="relative flex items-center gap-4 p-4 rounded-xl hover:bg-sky-100/70 dark:hover:bg-[#19376D] hover:shadow-lg transition-colors duration-300 preserve-3d"
  >
    <img src={img} alt={title} className="max-[600px]:w-20 rounded-md object-cover shadow-md" />
    <div className="flex-grow">
      <h3 onClick={onToggle} className="text-2xl max-[400px]:text-[20px] font-bold text-slate-900 dark:text-[#FFFFFF] cursor-pointer">
        {title}
      </h3>
      <p className="text-sm text-slate-600 dark:text-[#B3B3B3]">{projects} + Project</p>

      {/* ✨ Framer Motion Fade In / Out */}
      <AnimatePresence mode="wait">
        {visible && (
          <motion.p
            key="content"
            initial={{ opacity: 0, y: -10, rotateX: -15 }}
            animate={{ opacity: 1, y: 0, rotateX: 0 }}
            exit={{ opacity: 0, y: -10, rotateX: -15 }}
            transition={{ duration: 0.4, ease: 'easeInOut' }}
            className="text-sm text-slate-600 dark:text-[#B3B3B3]"
          >
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Doloribus asperiores tempora.
          </motion.p>
        )}
      </AnimatePresence>
    </div>

    {/* ✨ Animasi rotasi Mask */}
    <motion.img
      src={mask}
      alt=""
      onClick={onToggle}
      className="max-[600px]:w-5 cursor-pointer invert opacity-75 dark:invert-0 dark:opacity-100"
      animate={{ rotate: visible ? 180 : 0 }}
      transition={{ duration: 0.5, ease: 'easeInOut' }}
    />
  </motion.div>
);

export const SecTwo = () => {
  const [isUiUxVisible, setIsUiUxVisible] = useState(true);
  const [isFrontEndVisible, setIsFrontEndVisible] = useState(true);
  const [isMobileAppVisible, setIsMobileAppVisible] = useState(true);

  return (
    <div id="about" className="p-10 grid grid-cols-1 lg:grid-cols-2 gap-10 mt-[80px] perspective-1200">
      {/* Kiri: 3D Scroll Reveal */}
      <motion.div
        initial={{ opacity: 0, rotateY: 18, x: -40 }}
        whileInView={{ opacity: 1, rotateY: 0, x: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
        style={{ transformPerspective: 1000 }}
      >
        <h2 className="text-[28px] sm:text-[48px] font-bold mb-6 text-slate-900 dark:text-[#FFFFFF]">What can I do for your needs</h2>
        <p className="sm:text-[20px] mb-10 sm:w-[350px] text-slate-600 dark:text-[#B3B3B3]">Below are some who have collaborated with me</p>

        <div className="w-[350px] max-[400px]:w-[100%] max-[400px]:gap-10 flex gap-16 flex-wrap">
          {[
            { num: '10 +', label: 'project compiled' },
            { num: '20 +', label: 'Community network' },
            { num: '12 +', label: 'Contact remote' },
            { num: '3 +', label: 'your experience' },
          ].map((item, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.08, rotateX: 8, y: -2 }}
              transition={{ type: 'spring', stiffness: 350, damping: 18 }}
              style={{ transformPerspective: 600 }}
            >
              <h3 className="text-3xl max-[400px]:text-2xl font-bold text-[#19376D] dark:text-[#A5D7E8]">{item.num}</h3>
              <p className="text-sm mt-2 text-slate-600 dark:text-[#B3B3B3]">{item.label}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Kanan: 3D Scroll Reveal + Interactive Cards */}
      <motion.div
        initial={{ opacity: 0, rotateY: -18, x: 40 }}
        whileInView={{ opacity: 1, rotateY: 0, x: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
        style={{ transformPerspective: 1000 }}
        className="space-y-2"
      >
        <ServiceCard img={uiUx} title="UI / UX Design" projects="10" visible={isUiUxVisible} onToggle={() => setIsUiUxVisible(!isUiUxVisible)} />
        <div className="w-full bg-slate-300 dark:bg-[#B3B3B3] h-[2px] ml-4"></div>

        <ServiceCard img={gambar1} title="Web Develop" projects="12" visible={isFrontEndVisible} onToggle={() => setIsFrontEndVisible(!isFrontEndVisible)} />
        <div className="w-full bg-slate-300 dark:bg-[#B3B3B3] h-[2px] ml-4"></div>

        <ServiceCard img={gambar2} title="Mobile App Develop" projects="5" visible={isMobileAppVisible} onToggle={() => setIsMobileAppVisible(!isMobileAppVisible)} />
        <div className="w-full bg-slate-300 dark:bg-[#B3B3B3] h-[2px] ml-4"></div>
      </motion.div>
    </div>
  );
};
