import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Box, IconButton, Typography, alpha } from '@mui/material';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import { motion, AnimatePresence } from 'framer-motion';
import { BLUE, DARK_BG } from '../../theme/theme';

// Replace these with actual RIUSS 2025 event photos
const PAST_SLIDES = [
  {
    url: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?w=1200&q=80',
    caption: 'Ruhuna Undergraduate Science Symposium - 2025',
    sub: 'Organized by Faculty of Science',
  },
  {
    url: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=1200&q=80',
    caption: 'Research Presentations — RIUSS 2025',
    sub: 'Organized by Faculty of Science',
  },
  {
    url: 'https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?w=1200&q=80',
    caption: 'Poster Session — RIUSS 2025',
    sub: 'Organized by Faculty of Science',
  },
  {
    url: 'https://images.unsplash.com/photo-1475721027785-f74eccf877e2?w=1200&q=80',
    caption: 'Networking & Collaboration — RIUSS 2025',
    sub: 'Organized by Faculty of Science',
  },
  {
    url: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=1200&q=80',
    caption: 'Award Ceremony — RIUSS 2025',
    sub: 'Organized by Faculty of Science',
  },
];

const AUTO_INTERVAL = 4000;

export default function PastEventSlider() {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(1);
  const timerRef = useRef(null);

  const go = useCallback((idx, dir) => {
    setDirection(dir);
    setCurrent((idx + PAST_SLIDES.length) % PAST_SLIDES.length);
  }, []);

  const next = useCallback(() => go(current + 1, 1), [current, go]);
  const prev = useCallback(() => go(current - 1, -1), [current, go]);

  const resetTimer = useCallback(() => {
    clearInterval(timerRef.current);
    timerRef.current = setInterval(next, AUTO_INTERVAL);
  }, [next]);

  useEffect(() => {
    timerRef.current = setInterval(next, AUTO_INTERVAL);
    return () => clearInterval(timerRef.current);
  }, [next]);

  const variants = {
    enter: (dir) => ({ x: dir > 0 ? '100%' : '-100%', opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (dir) => ({ x: dir > 0 ? '-100%' : '100%', opacity: 0 }),
  };

  return (
    <Box sx={{
      position: 'relative', width: '100%',
      borderRadius: 3, overflow: 'hidden',
      height: { xs: 260, sm: 380, md: 440 },
      boxShadow: '0 20px 60px rgba(0,0,0,0.4)',
      border: `2px solid ${alpha(BLUE, 0.4)}`
    }}>
      <AnimatePresence custom={direction} initial={false}>
        <motion.div
          key={current}
          custom={direction}
          variants={variants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{ duration: 0.7, ease: [0.4, 0, 0.2, 1] }}
          style={{ position: 'absolute', inset: 0 }}
        >
          <Box
            component="img"
            src={PAST_SLIDES[current].url}
            alt={PAST_SLIDES[current].caption}
            sx={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
          />
          {/* Caption bar at bottom */}
          <Box sx={{
            position: 'absolute', bottom: 0, left: 0, right: 0,
            background: `linear-gradient(transparent, ${alpha(DARK_BG, 0.92)})`,
            px: 3, py: 2,
          }}>
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25, duration: 0.4 }}
            >
              <Typography sx={{
                color: '#fff', fontSize: '0.88rem', fontWeight: 600, mb: 0.2,
              }}>
                {PAST_SLIDES[current].caption}
              </Typography>
              <Typography sx={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.75rem' }}>
                {PAST_SLIDES[current].sub}
              </Typography>
            </motion.div>
          </Box>
        </motion.div>
      </AnimatePresence>

      {/* Arrow buttons */}
      {[
        { icon: <ChevronLeftIcon />, fn: () => { prev(); resetTimer(); }, side: 'left' },
        { icon: <ChevronRightIcon />, fn: () => { next(); resetTimer(); }, side: 'right' },
      ].map(({ icon, fn, side }) => (
        <IconButton
          key={side}
          onClick={fn}
          sx={{
            position: 'absolute', top: '50%', [side]: 12,
            transform: 'translateY(-50%)',
            background: 'rgba(255,255,255,0.15)',
            backdropFilter: 'blur(8px)',
            color: '#fff',
            width: 40, height: 40,
            transition: 'all 0.25s ease',
            '&:hover': {
              background: 'rgba(255,255,255,0.28)',
              transform: 'translateY(-50%) scale(1.08)',
            },
            zIndex: 5,
          }}
        >
          {icon}
        </IconButton>
      ))}

      {/* Dots */}
      <Box sx={{
        position: 'absolute', bottom: 56, right: 16,
        display: 'flex', gap: 0.7, zIndex: 5,
      }}>
        {PAST_SLIDES.map((_, i) => (
          <Box
            key={i}
            onClick={() => { go(i, i > current ? 1 : -1); resetTimer(); }}
            sx={{
              width: i === current ? 20 : 7,
              height: 7,
              borderRadius: 3,
              background: i === current ? '#fff' : 'rgba(255,255,255,0.35)',
              cursor: 'pointer',
              transition: 'all 0.4s ease',
              '&:hover': { background: 'rgba(255,255,255,0.65)' },
            }}
          />
        ))}
      </Box>
    </Box>
  );
}