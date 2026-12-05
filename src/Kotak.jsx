import { motion } from 'framer-motion';
import google from './assets/google.png';
import linkeDin from './assets/linkedin (2) 1.png';
import meta from './assets/meta 1.png';
import gmail from './assets/gmail.png';

const BRANDS = [
  { name: 'Google', img: google, href: '' },
  { name: 'Linkedin', img: linkeDin, href: 'https://www.linkedin.com/in/akmal-maulana-0192481b0/' },
  { name: 'Meta', img: meta, href: '' },
  { name: 'Gmail', img: gmail, href: '' },
];

export const Kotak = () => {
  return (
    <div className="perspective-1000">
      <motion.div
        initial={{ opacity: 0, rotateX: -35, y: 36 }}
        whileInView={{ opacity: 1, rotateX: 0, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        style={{ transformPerspective: 1000 }}
        className="text-slate-800 dark:text-white flex sm:gap-8 gap-4 flex-wrap sm:flex-nowrap bg-white border border-slate-200 dark:border-transparent dark:bg-[#19376D] max-w-max sm:w-[600px] md:w-[800px] justify-center mx-auto p-3 mt-[80px] shadow-xl rounded-xl transition-colors duration-300"
      >
        {BRANDS.map((brand) => (
          <motion.a
            key={brand.name}
            href={brand.href || undefined}
            target={brand.href ? '_blank' : undefined}
            rel={brand.href ? 'noreferrer' : undefined}
            whileHover={{ y: -4, rotateX: 8, scale: 1.04 }}
            whileTap={{ y: 1, scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 400, damping: 20 }}
            className="flex gap-2 justify-center self-center items-center bg-slate-100 dark:bg-[#0B2447] px-6 py-2 rounded-lg shadow-[0_4px_0_rgba(148,163,184,0.6)] dark:shadow-[0_4px_0_rgba(6,20,42,0.9)] hover:shadow-[0_6px_12px_rgba(37,99,235,0.2)] transition-colors duration-300 cursor-pointer"
          >
            <img src={brand.img} alt={brand.name} className="w-[20px] sm:w-[35px]" />
            <span className="font-medium">{brand.name}</span>
          </motion.a>
        ))}
      </motion.div>
    </div>
  );
};
