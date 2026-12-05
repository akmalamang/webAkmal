/* eslint-disable react/prop-types */
import { useState } from 'react';
import { motion } from 'framer-motion';
import Tilt from 'react-parallax-tilt';
import iWeb from './assets/i-web.png';
import frontWeb from './assets/i-frontWeb.png';
import mobileDev from './assets/i-mobileDev.png';

const SKILLS = [
  {
    title: 'UI/UX Design',
    img: iWeb,
    desc: 'Below are some who have collaborated with me',
    widthClass: 'lg:w-[200px]',
    tools: ['Figma', 'Design System', 'Wireframing', 'Interactive Prototype'],
    highlight: 'User-centered interfaces with smooth micro-interactions.',
  },
  {
    title: 'Web Develop',
    img: frontWeb,
    desc: 'Creating responsive, beautiful, and accessible web experiences.',
    widthClass: 'lg:w-[280px]',
    tools: ['React.js', 'Tailwind CSS', 'Node.js', 'REST API'],
    highlight: 'Fast, SEO-friendly & scalable full-stack web apps.',
  },
  {
    title: 'Mobile dev',
    img: mobileDev,
    desc: 'From idea to app store, delivering mobile solutions that make a difference.',
    widthClass: 'lg:w-[300px]',
    tools: ['React Native', 'Flutter', 'Mobile UI', 'API Integration'],
    highlight: 'Cross-platform mobile apps with native-like feel.',
  },
];

const FlipSkillCard = ({ skill, index }) => {
  const [isFlipped, setIsFlipped] = useState(false);

  const handleToggle = () => setIsFlipped((prev) => !prev);

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handleToggle();
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, rotateX: 28, y: 45 }}
      whileInView={{ opacity: 1, rotateX: 0, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.65, delay: index * 0.12, ease: [0.16, 1, 0.3, 1] }}
      style={{ transformPerspective: 1200 }}
      className="w-full max-w-[340px] md:w-[269px] lg:w-[369px] perspective-1200"
    >
      <Tilt
        tiltMaxAngleX={14}
        tiltMaxAngleY={14}
        perspective={1200}
        transitionSpeed={1200}
        scale={1.03}
        glareEnable={!isFlipped}
        glareMaxOpacity={0.18}
        className="preserve-3d"
      >
        <div
          role="button"
          tabIndex={0}
          onClick={handleToggle}
          onKeyDown={handleKeyDown}
          aria-pressed={isFlipped}
          aria-label={`${skill.title} — klik untuk membalik kartu`}
          className="relative w-full h-[270px] md:h-[309px] lg:h-[409px] cursor-pointer preserve-3d focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded-xl"
        >
          <motion.div
            animate={{ rotateY: isFlipped ? 180 : 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-full h-full preserve-3d"
          >
            {/* Front Face */}
            <div className="absolute inset-0 backface-hidden flex flex-col justify-between p-6 rounded-xl text-slate-900 dark:text-[#ffffff] bg-white border border-slate-200 dark:border-white/10 dark:bg-[#19376D] shadow-lg shadow-sky-200/80 dark:shadow-[#A5D7E8]/40 transition-colors duration-300 preserve-3d">
              <div className="flex flex-col gap-4 preserve-3d">
                <img
                  src={skill.img}
                  alt={skill.title}
                  className="w-[45px] h-[45px] brightness-[0.38] saturate-150 dark:brightness-100 dark:saturate-100"
                  style={{ transform: 'translateZ(35px)' }}
                />
                <h2 className="font-bold text-[24px]" style={{ transform: 'translateZ(25px)' }}>
                  {skill.title}
                </h2>
                <p
                  className={`${skill.widthClass} text-slate-600 dark:text-[#DBDBDB] text-[16px] lg:text-[19px]`}
                  style={{ transform: 'translateZ(15px)' }}
                >
                  {skill.desc}
                </p>
              </div>

              <div className="flex items-center justify-between text-xs font-medium text-blue-600 dark:text-[#A5D7E8] opacity-85" style={{ transform: 'translateZ(20px)' }}>
                <span>Tap to see stack</span>
                <span aria-hidden="true">↻</span>
              </div>
            </div>

            {/* Back Face */}
            <div
              className="absolute inset-0 backface-hidden flex flex-col justify-between p-6 rounded-xl text-white bg-gradient-to-br from-[#19376D] to-[#0B2447] dark:from-[#0B2447] dark:to-[#1B58AD] border border-blue-400/30 shadow-xl preserve-3d"
              style={{ transform: 'rotateY(180deg)' }}
            >
              <div className="preserve-3d">
                <span className="text-xs uppercase tracking-wider text-sky-300 font-semibold" style={{ transform: 'translateZ(20px)' }}>
                  Tech &amp; Focus
                </span>
                <h3 className="text-xl lg:text-2xl font-bold mt-1 mb-3" style={{ transform: 'translateZ(30px)' }}>
                  {skill.title}
                </h3>
                <p className="text-sm text-sky-100/90 mb-4" style={{ transform: 'translateZ(20px)' }}>
                  {skill.highlight}
                </p>

                <div className="flex flex-wrap gap-2" style={{ transform: 'translateZ(30px)' }}>
                  {skill.tools.map((tool) => (
                    <span key={tool} className="px-2.5 py-1 text-xs rounded-full bg-white/15 border border-white/20 text-sky-100 font-medium">
                      {tool}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between text-xs font-medium text-sky-200" style={{ transform: 'translateZ(20px)' }}>
                <span>Tap to flip back</span>
                <span aria-hidden="true">↺</span>
              </div>
            </div>
          </motion.div>
        </div>
      </Tilt>
    </motion.div>
  );
};

export const SecKotakThree = () => {
  return (
    <div>
      <section className="grid grid-cols-1 sm:grid-cols-3 max-[1024px]:gap-4 gap-6 justify-items-center max-[1008px]:static max-[1008px]:mb-[50px] relative z-30 top-20 px-2">
        {SKILLS.map((skill, index) => (
          <FlipSkillCard key={skill.title} skill={skill} index={index} />
        ))}
      </section>
    </div>
  );
};
