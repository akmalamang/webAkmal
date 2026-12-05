import { useEffect, useRef } from 'react';
import tweet from './assets/tweet.png';
import intagram from './assets/ig.png';
import facebook from './assets/facebook.png';
import akmal from './assets/new-edit-akmal 1.png';
import mask from './assets/Mask group.png';
import unduh from './assets/icon-download.png';
import cv from '/CV-Akmal_Maulana-Eng.pdf';
import Tilt from 'react-parallax-tilt';
import { Hero3DBackground } from './Hero3DBackground';

export const Sec = () => {
  const sec1Ref = useRef(null); // referensi untuk teks profil di kiri
  const sec2Ref = useRef(null); // referensi untuk gambar di kanan

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          // Jika elemen terlihat di layar
          if (entry.isIntersecting) {
            if (entry.target === sec1Ref.current) {
              // Jalankan animasi hanya jika belum pernah dilakukan
              if (!sec1Ref.current.classList.contains('animated')) {
                sec1Ref.current.classList.add('animate-fadeInLeft', 'opacity-100', 'animated');
              }
            } else if (entry.target === sec2Ref.current) {
              if (!sec2Ref.current.classList.contains('animated')) {
                sec2Ref.current.classList.add('animate-fadeInRight', 'opacity-100', 'animated');
              }
            }
          }
        });
      },
      { threshold: 0.2 }, // animasi aktif saat 20% elemen terlihat
    );

    if (sec1Ref.current) observer.observe(sec1Ref.current);
    if (sec2Ref.current) observer.observe(sec2Ref.current);

    return () => {
      if (sec1Ref.current) observer.unobserve(sec1Ref.current);
      if (sec2Ref.current) observer.unobserve(sec2Ref.current);
    };
  }, []);

  return (
    <div id="home" className="relative pt-[50px] sm:pt-[100px] pb-8 font-poppins flex flex-col md:flex-row items-center justify-between overflow-hidden rounded-2xl">
      {/* Three.js Interactive 3D Background */}
      <Hero3DBackground />

      {/* Section 1 */}
      <section ref={sec1Ref} className="sec-1 relative z-10 flex flex-col ml-10 order-2 md:order-1 opacity-0 transition-opacity duration-500">
        <div>
          <h2 className="text-2xl sm:text-3xl md:text-6xl font-semibold text-slate-500 dark:text-[#C5C5C5]">I &apos;m</h2>
          <h1 className="text-3xl sm:text-4xl md:text-6xl font-bold mt-4 text-slate-900 dark:text-white">Akmal Maulana</h1>
        </div>
        <div className="w-[200px] sm:w-[300px] h-[3px] bg-[#19376D] dark:bg-[#A5D7E8] mt-5"></div>
        <div className="flex gap-4 items-center mt-4">
          <p className="text-slate-600 dark:text-[#B3B3B3] mt-0">Show More</p>
          <img className="w-5 object-fill h-5 invert opacity-75 dark:invert-0 dark:opacity-100" src={mask} alt="" />
        </div>
        <p className="mt-6 text-md sm:text-lg text-slate-600 dark:text-[#B3B3B3] sm:w-[422px]">I am a freelance FullStack Web Developer, currently looking for work in the field of Web Development</p>
        <div className="flex gap-6 mt-8">
          <a href="https://x.com" target="/">
            <img src={tweet} alt="" className="w-[30px] h-[30px] brightness-[0.35] saturate-150 dark:brightness-100 dark:saturate-100 transition-transform hover:scale-110" />
          </a>
          <a href="https://www.instagram.com/akmlamang" target="/">
            <img src={intagram} alt="" className="w-[30px] h-[30px] brightness-[0.35] saturate-150 dark:brightness-100 dark:saturate-100 transition-transform hover:scale-110" />
          </a>
          <a href="https://web.facebook.com/AkmalMaulana" target="/">
            <img src={facebook} alt="" className="w-[30px] h-[30px] brightness-[0.35] saturate-150 dark:brightness-100 dark:saturate-100 transition-transform hover:scale-110" />
          </a>
        </div>

        <div className="absolute bottom-0 left-[200px] max-[400px]:left-[190px] mt-10">
          <a href={cv} download={'CV-Akmal_Maulana-Eng.pdf'} target="_blank" rel="noreferrer">
            <button className="px-2 py-1 bg-[#19376D] text-white hover:bg-[#0B2447] dark:bg-[#A5D7E8] dark:text-[#0B2447] rounded-md max-[400px]:text-sm dark:hover:bg-[#8fb9c7] transition flex gap-2 items-center shadow-md hover:-translate-y-0.5 active:translate-y-0" rel="noreferrer">
              <img src={unduh} alt="" className="w-[30px] invert dark:invert-0" />
              cv
            </button>
          </a>
        </div>
      </section>

      {/* Section 2: Multi-layer 3D Parallax Profile */}
      <section ref={sec2Ref} className="sec-2 relative z-10 sm:mr-[50px] order-1 md:order-2 opacity-0 transition-opacity duration-500 perspective-1200">
        <Tilt
          tiltMaxAngleX={20}
          tiltMaxAngleY={20}
          perspective={1200}
          transitionSpeed={1500}
          glareEnable={true}
          glareMaxOpacity={0.25}
          scale={1.05}
          className="preserve-3d"
        >
          <div className="w-60 h-60 sm:w-[300px] sm:h-[300px] lg:w-[483px] lg:h-[462px] rounded-full bg-sky-200 dark:bg-[#19376D] shadow-xl dark:shadow-[0_25px_50px_-12px_rgba(0,0,0,0.6)] relative transition-colors duration-300 preserve-3d">
            {/* Layer 1: Subtle 3D orbital halo */}
            <div
              className="absolute inset-3 rounded-full border-2 border-dashed border-blue-500/30 dark:border-[#A5D7E8]/30 pointer-events-none"
              style={{ transform: 'translateZ(20px)' }}
            />

            {/* Layer 2: Popped-out profile image */}
            <img
              src={akmal}
              alt="Akmal Maulana"
              className="object-cover object-center p-4 absolute bottom-2 drop-shadow-[0_18px_24px_rgba(11,36,71,0.35)]"
              style={{ transform: 'translateZ(48px)' }}
            />

            {/* Layer 3: Floating 3D tech/role badges */}
            <div
              className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/90 dark:bg-[#0B2447]/90 border border-slate-200 dark:border-[#A5D7E8]/30 shadow-lg text-xs font-semibold text-slate-800 dark:text-[#A5D7E8] backdrop-blur-md absolute top-8 -left-4"
              style={{ transform: 'translateZ(75px)' }}
            >
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              FullStack Dev
            </div>

            <div
              className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#19376D] dark:bg-[#A5D7E8] text-white dark:text-[#0B2447] shadow-lg text-xs font-semibold absolute bottom-12 -right-2"
              style={{ transform: 'translateZ(75px)' }}
            >
              React • UI/UX
            </div>
          </div>
        </Tilt>
      </section>
    </div>
  );
};
