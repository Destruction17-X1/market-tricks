import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export default function StarField() {
  const [stars, setStars] = useState([]);

  useEffect(() => {
    const s = Array.from({ length: 18 }).map((_, i) => ({
      id: i,
      left: Math.random() * 100,
      delay: Math.random() * 6,
      duration: Math.random() * 3 + 2,
      topStart: -5,
      topEnd: 110
    }));
    setStars(s);
  }, []);

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {stars.map((st) => (
        <motion.span
          key={st.id}
          initial={{ x: `${st.left}%`, y: `${st.topStart}%`, opacity: 0, rotate: -20 }}
          animate={{ x: `${st.left + 15}%`, y: `${st.topEnd}%`, opacity: [0, 1, 0] }}
          transition={{ delay: st.delay, duration: st.duration, repeat: Infinity, ease: 'linear' }}
          className="absolute w-[2px] h-1 rounded bg-white/90"
          style={{ transformOrigin: 'left top' }}
        />
      ))}
    </div>
  );
}
