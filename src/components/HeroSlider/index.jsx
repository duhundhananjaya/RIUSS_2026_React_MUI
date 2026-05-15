import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Box, alpha } from '@mui/material';
import { motion, AnimatePresence } from 'framer-motion';

// Hero background slides - replace URLs with your actual University of Ruhuna images
const HERO_SLIDES = [
  {
    url: 'https://images.unsplash.com/photo-1607237138185-eedd9c632b0b?w=1800&q=80',
    alt: 'University Campus',
  },
  {
    url: 'https://images.unsplash.com/photo-1562774053-701939374585?w=1800&q=80',
    alt: 'Science Faculty',
  },
  {
    url: 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=1800&q=80',
    alt: 'University Building',
  },
  {
    url: 'https://images.unsplash.com/photo-1576086213369-97a306d36557?w=1800&q=80',
    alt: 'Research Lab',
  },
];

const AUTO_INTERVAL = 5000;

export default function HeroSlider() {
  const [current, setCurrent] = useState(0);
  const timerRef = useRef(null);

  const next = useCallback(() => {
    setCurrent((c) => (c + 1) % HERO_SLIDES.length);
  }, []);

  useEffect(() => {
    timerRef.current = setInterval(next, AUTO_INTERVAL);
    return () => clearInterval(timerRef.current);
  }, [next]);

  return (
    <Box sx={{ position: 'absolute', inset: 0, zIndex: 0 }}>
      <AnimatePresence initial={false}>
        <motion.div
          key={current}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.2, ease: 'easeInOut' }}
          style={{ position: 'absolute', inset: 0 }}
        >
          <Box
            component="img"
            src={HERO_SLIDES[current].url}
            alt={HERO_SLIDES[current].alt}
            sx={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
          />
        </motion.div>
      </AnimatePresence>

      {/* Dark overlay for text readability */}
      <Box sx={{
        position: 'absolute', inset: 0,
        background: 'linear-gradient(105deg, rgba(26,26,46,0.92) 0%, rgba(26,26,46,0.82) 50%, rgba(26,26,46,0.6) 100%)',
        zIndex: 1,
      }} />

      {/* Slide dots at bottom */}
      <Box sx={{
        position: 'absolute', bottom: { xs: 40, md: 48 }, left: '50%',
        transform: 'translateX(-50%)',
        display: 'flex', gap: 1, zIndex: 2,
      }}>
        {HERO_SLIDES.map((_, i) => (
          <Box
            key={i}
            onClick={() => setCurrent(i)}
            sx={{
              width: i === current ? 24 : 8,
              height: 8,
              borderRadius: 4,
              background: i === current ? '#fff' : 'rgba(255,255,255,0.35)',
              cursor: 'pointer',
              transition: 'all 0.4s ease',
              '&:hover': { background: 'rgba(255,255,255,0.7)' },
            }}
          />
        ))}
      </Box>
    </Box>
  );
}