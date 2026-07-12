import React, { useRef } from 'react';
import {
  Box, Container, Typography, Button, Grid, Stack, alpha,
} from '@mui/material';
import { motion, useInView } from 'framer-motion';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import CalendarTodayIcon from '@mui/icons-material/CalendarToday';
import PlaceIcon from '@mui/icons-material/Place';
import GroupsIcon from '@mui/icons-material/Groups';
import PublicIcon from '@mui/icons-material/Public';
import DescriptionIcon from '@mui/icons-material/Description';
import EmojiEventsIcon from '@mui/icons-material/EmojiEvents';
import PastEventSlider from '../../components/PastEventSlider';

import {
  BLUE, BLUE_DARK, BLUE_LIGHT, WHITE, DARK_BG, PURPLE_BG, BLUE_MID
} from '../../theme/theme.js';

/* ── Animations ── */
const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (delay = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.4, 0, 0.2, 1], delay } }),
};
function AnimSection({ children, delay = 0, ...props }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  return (
    <motion.div ref={ref} initial="hidden" animate={inView ? 'visible' : 'hidden'} variants={fadeUp} custom={delay} {...props}>
      {children}
    </motion.div>
  );
}

/* ── Data ──────────────────────────────────────
   Assumption: RIUSS 2025 is the only past edition so far, so this page is
   built as a single-edition showcase (stats + gallery + highlights).
   If more editions get added later, PAST_EDITIONS below can grow into a
   list and this page can map over it. Placeholder stat values are marked. */
const PAST_EDITIONS = [
  {
    year: 'RIUSS 2025',
    date: 'January 2025',
    venue: 'Faculty of Science, University of Ruhuna',
    website: 'https://www.sci.ruh.ac.lk/conference/RIUSS2025/home',
    facebook: '#',
  },
];

const HIGHLIGHTS = [
  {
    title: 'Keynote Sessions',
    desc: 'Distinguished scientists and researchers shared insights spanning the biological, physical, and environmental sciences.',
  },
  {
    title: 'Oral & Poster Presentations',
    desc: 'Undergraduate researchers presented original work across multiple science disciplines, judged by a panel of academics.',
  },
  {
    title: 'Networking & Collaboration',
    desc: 'Students and faculty from institutions across Sri Lanka and abroad connected, exchanged ideas, and built lasting research links.',
  },
  {
    title: 'Awards Ceremony',
    desc: 'Best Oral and Best Poster Presenters were recognised across every research category at the closing ceremony.',
  },
];

/* ═══════════════════════════════════════════════
   PAST EVENTS PAGE
════════════════════════════════════════════════ */
export default function PastEvents() {
  const featured = PAST_EDITIONS[0];

  return (
    <Box sx={{ background: '#f4f6fb' }}>

      {/* ── PAGE HERO BANNER ── */}
      <Box sx={{
        background: `linear-gradient(135deg, ${DARK_BG} 0%, ${PURPLE_BG} 50%, ${BLUE} 100%)`,
        py: { xs: 10, md: 14 },
        position: 'relative',
        overflow: 'hidden',
      }}>
        {[...Array(3)].map((_, i) => (
          <Box key={i} sx={{
            position: 'absolute',
            borderRadius: '50%',
            border: `1px solid ${alpha(WHITE, 0.06)}`,
            width: `${300 + i * 180}px`,
            height: `${300 + i * 180}px`,
            top: '50%', left: '50%',
            transform: 'translate(-50%, -50%)',
            pointerEvents: 'none',
          }} />
        ))}
        <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 2, textAlign: 'center' }}>
          <motion.div initial="hidden" animate="visible" variants={fadeUp} custom={0.1}>
            <Typography sx={{
              color: BLUE_LIGHT, fontWeight: 700, fontSize: '0.78rem',
              letterSpacing: '0.25em', textTransform: 'uppercase', mb: 2,
            }}>
              Looking Back
            </Typography>
          </motion.div>
          <motion.div initial="hidden" animate="visible" variants={fadeUp} custom={0.25}>
            <Typography variant="h1" sx={{
              color: WHITE, fontSize: { xs: '2.8rem', md: '4.5rem' },
              fontWeight: 900, mb: 2, lineHeight: 1.05,
            }}>
              Past Events
            </Typography>
          </motion.div>
          <motion.div initial="hidden" animate="visible" variants={fadeUp} custom={0.4}>
            <Typography sx={{
              color: alpha(WHITE, 0.7), fontSize: { xs: '1rem', md: '1.15rem' },
              maxWidth: 620, mx: 'auto', lineHeight: 1.75,
            }}>
              Revisit the energy, innovation, and collaboration that have shaped the Ruhuna
              International Undergraduate Science Symposium since it began.
            </Typography>
          </motion.div>
        </Container>
      </Box>

      {/* ── FEATURED EVENT OVERVIEW ── */}
      <Box sx={{
        py: { xs: 8, md: 11 },
        background: `linear-gradient(135deg, ${PURPLE_BG} 0%, ${BLUE} 50%, ${BLUE_DARK} 100%)`,
      }}>
        <Container maxWidth="xl">
          <Grid container spacing={6} alignItems="center">
            <Grid item xs={12} lg={5}>
              <AnimSection>
                <Typography sx={{
                  color: BLUE_LIGHT, fontWeight: 700, fontSize: '0.78rem',
                  letterSpacing: '0.22em', textTransform: 'uppercase', mb: 1.5,
                }}>
                  Previous Edition
                </Typography>
                <Typography variant="h2" sx={{
                  color: WHITE, fontSize: { xs: '2rem', md: '2.8rem' }, mb: 2, fontWeight: 700,
                }}>
                  {featured.year}
                </Typography>
                <Typography sx={{ color: alpha(WHITE, 0.85), lineHeight: 1.85, mb: 3, fontSize: '1.25rem' }}>
                  Step into the excitement of {featured.year}! Browse our photo gallery and
                  revisit the energy, innovation, and collaboration that defined this
                  unforgettable symposium.
                </Typography>

                <Stack spacing={1.5} sx={{ mb: 4 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.2 }}>
                    <CalendarTodayIcon sx={{ fontSize: '1rem', color: BLUE_LIGHT }} />
                    <Typography sx={{ color: WHITE, fontSize: '1.15rem', fontWeight: 600 }}>
                      {featured.date}
                    </Typography>
                  </Box>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.2 }}>
                    <PlaceIcon sx={{ fontSize: '1rem', color: BLUE_LIGHT }} />
                    <Typography sx={{ color: WHITE, fontSize: '1.15rem', fontWeight: 500 }}>
                      {featured.venue}
                    </Typography>
                  </Box>
                </Stack>

                <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
                  <Button href={featured.website} target="_blank" endIcon={<ArrowForwardIcon />} sx={{
                    borderRadius: 50, background: WHITE, color: BLUE, fontWeight: 700, px: 3, py: 1.2, fontSize: '1rem',
                    '&:hover': { background: alpha(WHITE, 0.9) },
                  }}>
                    View {featured.year} Website
                  </Button>
                  <Button href={featured.facebook} target="_blank" sx={{
                    borderRadius: 50,
                    border: `1px solid ${alpha(WHITE, 0.5)}`,
                    color: WHITE, fontWeight: 700, px: 3, py: 1.2,
                    '&:hover': { borderColor: WHITE, background: alpha(WHITE, 0.08) }, fontSize: '1rem',
                  }}>
                    View Facebook Album
                  </Button>
                </Stack>
              </AnimSection>
            </Grid>

            <Grid item xs={12} lg={7}>
              <AnimSection delay={0.2}>
                <PastEventSlider />
              </AnimSection>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* ── HIGHLIGHTS ── */}
      <Box sx={{ py: { xs: 8, md: 11 }, background: '#f4f6fb' }}>
        <Container maxWidth="lg">
          <AnimSection>
            <Box sx={{ textAlign: 'center', mb: { xs: 5, md: 7 } }}>
              <Typography sx={{
                color: BLUE, fontWeight: 700, fontSize: '0.78rem',
                letterSpacing: '0.22em', textTransform: 'uppercase', mb: 1.5,
              }}>
                What Happened
              </Typography>
              <Typography variant="h2" sx={{ color: DARK_BG, fontSize: { xs: '2rem', md: '3rem' } }}>
                Event Highlights
              </Typography>
            </Box>
          </AnimSection>

          <Grid container spacing={3}>
            {HIGHLIGHTS.map(({ title, desc }, i) => (
              <Grid item xs={12} sm={6} key={title}>
                <AnimSection delay={i * 0.1}>
                  <motion.div whileHover={{ y: -4 }} transition={{ duration: 0.25 }}>
                    <Box sx={{
                      background: WHITE,
                      border: `1.5px solid ${alpha(BLUE, 0.1)}`,
                      borderRadius: 3, px: 3.5, py: 3,
                      height: '100%',
                      boxShadow: `0 4px 20px ${alpha(BLUE, 0.06)}`,
                      transition: 'all 0.3s ease',
                      '&:hover': { borderColor: alpha(BLUE, 0.3), boxShadow: `0 16px 40px ${alpha(BLUE, 0.14)}` },
                    }}>
                      <Typography sx={{ fontWeight: 700, fontSize: '1.25rem', color: DARK_BG, mb: 1 }}>
                        {title}
                      </Typography>
                      <Typography sx={{ color: '#666', lineHeight: 1.75, fontSize: '1.15rem' }}>
                        {desc}
                      </Typography>
                    </Box>
                  </motion.div>
                </AnimSection>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* ── CALL TO ACTION ── */}
      <Box sx={{
        py: { xs: 10, md: 13 },
        background: `linear-gradient(135deg, ${DARK_BG} 0%, ${BLUE_MID} 100%)`,
        textAlign: 'center',
      }}>
        <Container maxWidth="md">
          <AnimSection>
            <Typography sx={{
              fontSize: '0.78rem', fontWeight: 700, letterSpacing: '0.25em',
              textTransform: 'uppercase', color: BLUE_LIGHT, mb: 2,
            }}>
              — The Story Continues —
            </Typography>
            <Typography variant="h2" sx={{
              color: WHITE, fontSize: { xs: '2rem', md: '3rem' }, mb: 2.5,
            }}>
              Be Part of{' '}
              <Box component="span" sx={{ color: BLUE_LIGHT }}>RIUSS 2026</Box>
            </Typography>
            <Typography sx={{
              color: alpha(WHITE, 0.75), maxWidth: 520, mx: 'auto',
              lineHeight: 1.85, mb: 5, fontSize: '1.25rem',
            }}>
              Join the next chapter of the Ruhuna International Undergraduate Science
              Symposium. Submit your research and help shape the future of science.
            </Typography>
            <Stack direction="row" spacing={2.5} justifyContent="center" flexWrap="wrap">
              <Button
                size="large"
                endIcon={<ArrowForwardIcon />}
                href="https://cmt3.research.microsoft.com/RIUSS2026"
                target="_blank"
                sx={{
                  background: BLUE, color: WHITE, fontSize: '1rem', py: 1.7, px: 5, borderRadius: 50,
                  '&:hover': { background: BLUE_DARK },
                }}
              >
                Submit Abstract
              </Button>
            </Stack>
          </AnimSection>
        </Container>
      </Box>

    </Box>
  );
}