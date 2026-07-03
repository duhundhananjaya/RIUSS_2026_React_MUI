import React, { useState, useEffect, useRef } from 'react';
import {
  Box, Container, Typography, Button, Grid, Chip,
  Stack, alpha,
} from '@mui/material';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import CalendarTodayIcon from '@mui/icons-material/CalendarToday';
import PlaceIcon from '@mui/icons-material/Place';
import ScienceIcon from '@mui/icons-material/Science';
import BiotechIcon from '@mui/icons-material/Biotech';
import PublicIcon from '@mui/icons-material/Public';
import SchoolIcon from '@mui/icons-material/School';
import HeroSlider from '../../components/HeroSlider';
import PastEventSlider from '../../components/PastEventSlider';

import {
  BLUE,
  BLUE_DARK,
  BLUE_LIGHT,
  WHITE,
  DARK_BG,
  PURPLE_BG, 
  BLUE_MID
} from '../../theme/theme.js';

/* ── Animations ──────────────────────────────── */
const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (delay = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.4, 0, 0.2, 1], delay } }),
};

function AnimSection({ children, delay = 0, ...props }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={inView ? 'visible' : 'hidden'}
      variants={fadeUp}
      custom={delay}
      {...props}
    >
      {children}
    </motion.div>
  );
}

/* ── Countdown ───────────────────────────────── */
const TARGET_DATE = new Date('2026-11-04T08:00:00');

function useCountdown(target) {
  const calc = () => {
    const diff = target - Date.now();
    if (diff <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0 };
    return {
      days:    Math.floor(diff / 86400000),
      hours:   Math.floor((diff % 86400000) / 3600000),
      minutes: Math.floor((diff % 3600000) / 60000),
      seconds: Math.floor((diff % 60000) / 1000),
    };
  };
  const [time, setTime] = useState(calc);
  useEffect(() => {
    const id = setInterval(() => setTime(calc()), 1000);
    return () => clearInterval(id);
  }, []);
  return time;
}

function AnimCounter({ value, suffix = '' }) {
  const [display, setDisplay] = useState(0);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });

  useEffect(() => {
    if (!inView) return;
    const duration = 1200;
    const start = performance.now();
    const end = parseInt(value);
    const frame = (now) => {
      const p = Math.min((now - start) / duration, 1);
      const ease = 1 - Math.pow(1 - p, 3);
      setDisplay(Math.round(ease * end));
      if (p < 1) requestAnimationFrame(frame);
    };
    requestAnimationFrame(frame);
  }, [inView, value]);

  return (
    <span ref={ref}>
      {display}{suffix}
    </span>
  );
}

function CountBlock({ value, label }) {
  const [prev, setPrev] = useState(value);
  const [flip, setFlip] = useState(false);
  useEffect(() => {
    if (value !== prev) { setFlip(true); setTimeout(() => { setPrev(value); setFlip(false); }, 300); }
  }, [value]);

  return (
    <Box sx={{ textAlign: 'center', minWidth: { xs: 64, sm: 88 } }}>
      <Box sx={{
        background: 'rgba(0,0,0,0.35)',
        backdropFilter: 'blur(8px)',
        borderRadius: 2, px: { xs: 1.5, sm: 2.5 }, py: { xs: 1, sm: 1.5 },
        mb: 1,
      }}>
        <AnimatePresence mode="wait">
          <motion.div
            key={prev}
            initial={{ rotateX: flip ? -90 : 0, opacity: flip ? 0 : 1 }}
            animate={{ rotateX: 0, opacity: 1 }}
            exit={{ rotateX: 90, opacity: 0 }}
            transition={{ duration: 0.3 }}
            style={{ transformOrigin: 'center top' }}
          >
            <Typography sx={{
              fontWeight: 900,
              fontSize: { xs: '2rem', sm: '2.8rem' }, color: WHITE,
              lineHeight: 1, letterSpacing: '-0.02em',
            }}>
              {String(prev).padStart(2, '0')}
            </Typography>
          </motion.div>
        </AnimatePresence>
      </Box>
      <Typography sx={{
        fontSize: '0.7rem', fontWeight: 600, letterSpacing: '0.15em',
        textTransform: 'uppercase', color: alpha(WHITE, 0.75),
      }}>
        {label}
      </Typography>
    </Box>
  );
}

/* ── Data ────────────────────────────────────── */
const DISCIPLINES = [
  { icon: <BiotechIcon />, label: 'Biological Sciences' },
  { icon: <ScienceIcon />, label: 'Chemistry' },
  { icon: <PublicIcon />, label: 'Earth Sciences' },
  { icon: <ScienceIcon />, label: 'Physics' },
  { icon: <SchoolIcon />, label: 'Mathematics' },
  { icon: <BiotechIcon />, label: 'Computer Science' },
];

const STATS = [
  { value: '300+', label: 'Participants' },
  { value: '15+', label: 'Countries' },
  { value: '150+', label: 'Research Papers' },
  { value: '8', label: 'Keynote Speakers' },
];

const STATS_ABOUT = [
  { value: '100', suffix: '+', label: 'Participants' },
  { value: '75',  suffix: '+', label: 'Research Papers' },
  { value: '6',   suffix: '',  label: 'Key Areas' },
];

const SPEAKERS = [
  {
    name: 'Dr. Nadeeka Rathnayake',
    title: 'Senior Scientist, Environmental Chemistry & Geochemistry',
    affiliation: 'Milton, Queensland, Australia',
    img: './images/speakers/speaker1.png',
    tag: 'Keynote',
  },
  {
    name: 'Kapila Mahesh Rajapaksha',
    title: 'Director General, Central Environmental Authority',
    affiliation: 'CEA, Sri Lanka',
    img: './images/speakers/speaker2.png',
    tag: 'Plenary',
  },
];

const TIMELINE = [
  {
    date: 'July 31',
    event: 'Calling for Abstracts',
    desc: 'Submissions are open through the online Microsoft Conference Management Toolkit (CMT) system.',
  },
  {
    date: 'September 10',
    event: 'Deadline for Submission of Abstracts',
    desc: 'Abstracts must be submitted by 30 September 2026 to be considered for the symposium.',
  },
  {
    date: 'October 15',
    event: 'Notification of Acceptance',
    desc: 'Authors will be notified of abstract acceptance and presentation format by this date.',
  },
  {
    date: 'November 25',
    event: 'Camera Ready Submission',
    desc: 'Accepted authors must submit final manuscripts by this deadline.',
  },
  {
    date: 'November 4',
    event: 'Symposium',
    desc: 'The main event at Faculty of Science, University of Ruhuna, Matara.',
  },
];

/* ═══════════════════════════════════════════════
   HOME PAGE
════════════════════════════════════════════════ */
export default function HomePage() {
  const countdown = useCountdown(TARGET_DATE);

  return (
    <Box>

      {/* ── HERO ──────────────────────────────────── */}
      <Box
        id="hero"
        sx={{
          position: 'relative',
          minHeight: '100vh',
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
        }}
      >
        <HeroSlider />

        <Container
          maxWidth="xl"
          sx={{
            position: 'relative',
            zIndex: 2,
            pt: { xs: 16, md: 22 },
            pb: { xs: 12, md: 16 },
            flexGrow: 1,
            display: 'flex',
            alignItems: 'center',
          }}
        >
          <Box sx={{ maxWidth: { xs: '100%', md: 700 } }}>

            <motion.div initial="hidden" animate="visible" variants={fadeUp} custom={0.2}>
              <Typography variant="h1" sx={{
                fontSize: { xs: '3.5rem', sm: '5rem', md: '6.5rem', lg: '7rem' },
                color: WHITE, lineHeight: 0.95, mb: 0, fontWeight: 900,
                textShadow: '0 2px 30px rgba(0,0,0,0.4)',
              }}>
                RUHUNA
              </Typography>
            </motion.div>

            <motion.div initial="hidden" animate="visible" variants={fadeUp} custom={0.35}>
              <Typography sx={{
                fontSize: { xs: '3rem', sm: '4.5rem', md: '5.8rem', lg: '6.5rem' },
                color: BLUE_LIGHT, lineHeight: 0.95, mb: 1, fontWeight: 900,
              }}>
                INTERNATIONAL
              </Typography>
            </motion.div>

            <motion.div initial="hidden" animate="visible" variants={fadeUp} custom={0.45}>
              <Typography sx={{
                fontWeight: 700,
                fontSize: { xs: '1rem', sm: '1.3rem', md: '1.55rem' },
                letterSpacing: { xs: '0.08em', md: '0.14em' },
                textTransform: 'uppercase', color: WHITE, mb: 4,
              }}>
                Undergraduate Science Symposium
              </Typography>
            </motion.div>

            <motion.div initial="hidden" animate="visible" variants={fadeUp} custom={0.55}>
              <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} flexWrap="wrap" sx={{ mb: 4 }}>
                <Box sx={{
                  display: 'flex', alignItems: 'center', gap: 1,
                  background: alpha('#fff', 0.12), backdropFilter: 'blur(10px)',
                  borderRadius: 1, px: 2, py: 1.2,
                }}>
                  <CalendarTodayIcon sx={{ fontSize: '1rem', color: BLUE_LIGHT }} />
                  <Typography sx={{ color: WHITE, fontSize: '0.9rem', fontWeight: 600 }}>
                    <span style={{ color: BLUE_LIGHT, fontWeight: 800 }}>04th</span> November 2026
                  </Typography>
                </Box>
                <Box sx={{
                  display: 'flex', alignItems: 'center', gap: 1,
                  background: alpha('#fff', 0.12), backdropFilter: 'blur(10px)',
                  borderRadius: 1, px: 2, py: 1.2,
                }}>
                  <PlaceIcon sx={{ fontSize: '1rem', color: BLUE_LIGHT }} />
                  <Typography sx={{ color: WHITE, fontSize: '0.9rem', fontWeight: 500 }}>
                    Faculty of Science, University of Ruhuna
                  </Typography>
                </Box>
              </Stack>
            </motion.div>

            <motion.div initial="hidden" animate="visible" variants={fadeUp} custom={0.65}>
              <Typography sx={{
                color: alpha(WHITE, 0.8), fontSize: { xs: '0.95rem', md: '1.05rem' },
                fontStyle: 'italic', mb: 5, lineHeight: 1.7, maxWidth: 580,
              }}>
                "Empowering Future Scientists Through Research"
              </Typography>
            </motion.div>

            <motion.div initial="hidden" animate="visible" variants={fadeUp} custom={0.75}>
              <Stack direction="row" spacing={2} flexWrap="wrap" gap={1}>
                <Button
                  size="large"
                  endIcon={<ArrowForwardIcon />}
                  href="https://cmt3.research.microsoft.com"
                  target="_blank"
                  sx={{
                    background: BLUE, color: WHITE, fontSize: '0.9rem', py: 1.5, px: 4, borderRadius: 50,
                    '&:hover': { background: BLUE_DARK },
                  }}
                >
                  Register Now
                </Button>
                <Button
                  size="large"
                  onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
                  sx={{
                    borderColor: alpha(WHITE, 0.6), color: WHITE, borderRadius: 50, py: 1.5, px: 3,
                    border: `1px solid ${alpha(WHITE, 0.6)}`,
                    '&:hover': { borderColor: WHITE, background: alpha(WHITE, 0.1) },
                  }}
                >
                  Learn More
                </Button>
              </Stack>
            </motion.div>
          </Box>
        </Container>
      </Box>

      {/* ── COUNTDOWN ─────────────────────────────── */}
      <Box sx={{
        background: `linear-gradient(135deg, ${PURPLE_BG} 0%, ${BLUE} 60%, ${BLUE_DARK} 100%)`,
        py: { xs: 5, md: 6 },
      }}>
        <Container maxWidth="lg">
          <AnimSection>
            <Grid container spacing={4} alignItems="center">
              <Grid item xs={12} md={6}>
                <Typography variant="h3" sx={{
                  color: WHITE, mb: 0.5, fontSize: { xs: '1.6rem', md: '2rem' },
                  fontWeight: 700, textAlign: { xs: 'center', md: 'left' },
                }}>
                  Event Starts In
                </Typography>
                <Typography sx={{
                  color: alpha(WHITE, 0.75), fontSize: '0.9rem',
                  textAlign: { xs: 'center', md: 'left' },
                }}>
                  Next Stop: Symposium Day - 04th November 2026
                </Typography>
              </Grid>
              <Grid item xs={12} md={6}>
                <Stack direction="row" spacing={{ xs: 1.5, sm: 3 }} justifyContent={{ xs: 'center', md: 'flex-end' }}>
                  {[
                    { value: countdown.days,    label: 'Days' },
                    { value: countdown.hours,   label: 'Hours' },
                    { value: countdown.minutes, label: 'Minutes' },
                    { value: countdown.seconds, label: 'Seconds' },
                  ].map(({ value, label }) => (
                    <CountBlock key={label} value={value} label={label} />
                  ))}
                </Stack>
              </Grid>
            </Grid>
          </AnimSection>
        </Container>
      </Box>

      {/* ── ABOUT ─────────────────────────────────── */}
      <Box id="about" sx={{ py: { xs: 8, md: 12 }, background: '#f4f6fb' }}>
        <Container maxWidth="xl">
          <Grid container spacing={6} alignItems="center">
            <Grid item xs={12} lg={6}>
              <AnimSection>
                <Typography sx={{
                  color: BLUE, fontWeight: 700, fontSize: '0.8rem',
                  letterSpacing: '0.2em', textTransform: 'uppercase', mb: 1.5,
                }}>
                  About RIUSS 2026
                </Typography>
                
                <Typography sx={{ color: '#444', lineHeight: 1.85, mb: 3, fontSize: '0.97rem' }}>
                  The Faculty of Science, University of Ruhuna is proud to organize the 2nd Ruhuna International Undergraduate Science Symposium (RIUSS) 2026, a premier undergraduate science symposium dedicated to showcasing and promoting the research achievements of undergraduate students in science disciplines. 
                </Typography>
                <Typography sx={{ color: '#666', lineHeight: 1.85, mb: 4, fontSize: '0.94rem' }}>
                  Under the theme “Empowering Future Scientists Through Research”, RIUSS 2026 aims to empower young mind to purse meaningfully to scientific advancement.  The symposium is committed to nurturing young researchers by providing opportunities to develop their   knowledge, research skills, and professional networks while addressing contemporary scientific and global challenges
                </Typography>

                {/* Stats row */}
                <Grid container spacing={2} sx={{ mb: 4 }}>
                  {STATS_ABOUT.map(({ value, suffix, label }) => (
                    <Grid item xs={4} key={label}>
                      <Box sx={{
                        background: alpha(BLUE, 0.06),
                        border: `1px solid ${alpha(BLUE, 0.15)}`,
                        borderRadius: 2,
                        py: 2, px: 1.5,
                        textAlign: 'center',
                      }}>
                        <Typography sx={{
                          fontWeight: 800,
                          fontSize: { xs: '1.8rem', md: '2.2rem' },
                          color: BLUE,
                          lineHeight: 1.1,
                          mb: 0.5,
                        }}>
                          <AnimCounter value={value} suffix={suffix} />
                        </Typography>
                        <Typography sx={{
                          fontSize: '0.72rem',
                          color: '#666',
                          letterSpacing: '0.05em',
                          textTransform: 'uppercase',
                          fontWeight: 600,
                        }}>
                          {label}
                        </Typography>
                      </Box>
                    </Grid>
                  ))}
                </Grid>
                
                <Box>
                  <Typography sx={{
                    fontSize: '0.72rem', fontWeight: 700, letterSpacing: '0.18em',
                    textTransform: 'uppercase', color: BLUE, mb: 1.5,
                  }}>
                    Research Disciplines
                  </Typography>
                  <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                    {DISCIPLINES.map(({ icon, label }) => (
                      <Chip
                        key={label}
                        icon={React.cloneElement(icon, { sx: { fontSize: '0.9rem !important', color: `${BLUE} !important` } })}
                        label={label}
                        size="small"
                        sx={{
                          background: alpha(BLUE, 0.08),
                          border: `1px solid ${alpha(BLUE, 0.2)}`,
                          color: DARK_BG, fontSize: '0.75rem',
                          '&:hover': { background: alpha(BLUE, 0.14) },
                        }}
                      />
                    ))}
                  </Box>
                </Box>
              </AnimSection>
            </Grid>

            <Grid item xs={12} lg={6}>
              <AnimSection delay={0.2}>
                <Box sx={{
                  borderRadius: 4,
                  overflow: 'hidden',
                  boxShadow: `0 24px 60px ${alpha(BLUE, 0.25)}`,
                  border: `1px solid ${alpha(BLUE, 0.2)}`,
                }}>
                  <Box
                    component="img"
                    src="./images/about/2.jpeg"  
                    alt="RIUSS 2026"
                    sx={{
                      width: '100%',
                      height: { xs: 300, md: 480 },
                      objectFit: 'cover',
                      display: 'block',
                      transition: 'transform 0.6s ease',
                      '&:hover': { transform: 'scale(1.03)' },
                    }}
                  />
                </Box>
              </AnimSection>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* ── KEYNOTE SPEAKERS ──────────────────────── */}
      <Box id="speakers" sx={{
        py: { xs: 8, md: 12 },
        background: `linear-gradient(180deg, ${DARK_BG} 0%, ${BLUE_MID} 100%)`,
      }}>
        <Container maxWidth="xl">
          <AnimSection>
            <Box sx={{ textAlign: 'center', mb: { xs: 5, md: 8 } }}>
              <Typography sx={{
                color: BLUE_LIGHT, fontWeight: 700, fontSize: '0.78rem',
                letterSpacing: '0.22em', textTransform: 'uppercase', mb: 1.5,
              }}>
                Distinguished Scholars
              </Typography>
              <Typography variant="h2" sx={{
                color: WHITE, fontSize: { xs: '2rem', md: '3rem' }, mb: 2,
              }}>
                Our Keynote Speakers
              </Typography>
              
            </Box>
          </AnimSection>

          <Grid container spacing={4} justifyContent="center">
            {SPEAKERS.map(({ name, title, affiliation, img, tag }, i) => (
              <Grid item xs={12} sm={6} md={4} key={name}>
                <AnimSection delay={i * 0.12}>
                  <motion.div whileHover={{ y: -8 }} transition={{ duration: 0.3 }}>
                    <Box sx={{
                      background: alpha('#ffffff', 0.04),
                      border: `1px solid ${alpha(BLUE_LIGHT, 0.2)}`,
                      borderRadius: 4, overflow: 'hidden',
                      transition: 'all 0.3s ease',
                      '&:hover': {
                        borderColor: alpha(BLUE_LIGHT, 0.5),
                        background: alpha('#ffffff', 0.07),
                        boxShadow: `0 24px 60px ${alpha(BLUE, 0.4)}`,
                      },
                    }}>
                      {/* Photo */}
                      <Box sx={{ position: 'relative', pt: '80%', overflow: 'hidden' }}>
                        <Box
                          component="img"
                          src={img}
                          alt={name}
                          sx={{
                            position: 'absolute', inset: 0, width: '100%', height: '100%',
                            objectFit: 'cover', objectPosition: 'top',
                            transition: 'transform 0.6s ease',
                            '&:hover': { transform: 'scale(1.05)' },
                          }}
                        />
                        <Box sx={{
                          position: 'absolute', bottom: 0, left: 0, right: 0, height: '50%',
                          background: `linear-gradient(transparent, ${alpha('#0f0a2a', 0.9)})`,
                        }} />
                        <Box sx={{
                          position: 'absolute', top: 14, right: 14,
                          background: BLUE, borderRadius: 50, px: 1.8, py: 0.4,
                        }}>
                          <Typography sx={{ color: WHITE, fontSize: '0.65rem', fontWeight: 700, letterSpacing: '0.1em' }}>
                            {tag}
                          </Typography>
                        </Box>
                      </Box>

                      {/* Info */}
                      <Box sx={{
                        px: 3, py: 2.5,
                        background: `linear-gradient(135deg, ${alpha(BLUE, 0.18)}, ${alpha(BLUE_LIGHT, 0.08)})`,
                      }}>
                        <Typography sx={{ fontWeight: 700, fontSize: '1.05rem', color: WHITE, mb: 0.4 }}>
                          {name}
                        </Typography>
                        <Typography sx={{ color: BLUE_LIGHT, fontSize: '0.82rem', fontWeight: 500, mb: 0.3 }}>
                          {title}
                        </Typography>
                        <Typography sx={{ color: alpha(WHITE, 0.5), fontSize: '0.78rem' }}>
                          {affiliation}
                        </Typography>
                      </Box>
                    </Box>
                  </motion.div>
                </AnimSection>
              </Grid>
            ))}
          </Grid>

          <AnimSection delay={0.3}>
            <Box sx={{ textAlign: 'center', mt: 6 }}>
              <Button
                size="large"
                endIcon={<ArrowForwardIcon />}
                sx={{
                  border: `1px solid ${alpha(WHITE, 0.4)}`, color: WHITE, borderRadius: 50,
                  px: 4, py: 1.3,
                  '&:hover': { borderColor: WHITE, background: alpha(WHITE, 0.07) },
                }}
              >
                More info
              </Button>
            </Box>
          </AnimSection>
        </Container>
      </Box>

      {/* ── IMPORTANT DATES ───────────────────────── */}
      <Box id="dates" sx={{ py: { xs: 8, md: 12 }, background: '#f4f6fb' }}>
        <Container maxWidth="md">
          <AnimSection>
            <Box sx={{ textAlign: 'center', mb: { xs: 5, md: 8 } }}>
              <Typography sx={{
                color: BLUE, fontWeight: 700, fontSize: '0.78rem',
                letterSpacing: '0.22em', textTransform: 'uppercase', mb: 1.5,
              }}>
                Mark Your Calendar
              </Typography>
              <Typography variant="h2" sx={{ color: DARK_BG, fontSize: { xs: '2rem', md: '3rem' } }}>
                Important Dates
              </Typography>
            </Box>
          </AnimSection>

          {/* Vertical timeline */}
          <Box sx={{ position: 'relative' }}>

            {/* Centre spine */}
            <Box sx={{
              position: 'absolute',
              left: { xs: 28, sm: '50%' },
              top: 0, bottom: 0,
              width: 3,
              background: `linear-gradient(to bottom, transparent, ${BLUE} 8%, ${BLUE} 92%, transparent)`,
              transform: { sm: 'translateX(-50%)' },
              borderRadius: 2,
            }} />

            {TIMELINE.map(({ date, event, desc }, i) => {
              const isLeft = i % 2 === 0;
              const isLast = i === TIMELINE.length - 1;

              const card = (
                <Box
                  component={motion.div}
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.25 }}
                  sx={{
                    background: WHITE,
                    borderRadius: 3,
                    border: `1.5px solid ${alpha(BLUE, 0.1)}`,
                    boxShadow: `0 4px 20px ${alpha(BLUE, 0.07)}`,
                    overflow: 'hidden',
                    cursor: 'default',
                    transition: 'border-color 0.3s ease, box-shadow 0.3s ease',
                    '&:hover': {
                      borderColor: alpha(BLUE, 0.35),
                      boxShadow: `0 20px 48px ${alpha(BLUE, 0.18)}`,
                    },
                  }}
                >
                  <Box sx={{
                    background: `linear-gradient(135deg, ${BLUE} 0%, ${alpha(BLUE, 0.75)} 100%)`,
                    px: 2.5, py: 1.2,
                    display: 'flex', alignItems: 'center', gap: 1,
                  }}>
                    <CalendarTodayIcon sx={{ fontSize: '0.85rem', color: alpha(WHITE, 0.85) }} />
                    <Typography sx={{
                      color: WHITE, fontWeight: 700, fontSize: '0.82rem',
                      letterSpacing: '0.08em', textTransform: 'uppercase',
                    }}>
                      {date}
                    </Typography>
                    <Box sx={{ ml: 'auto' }}>
                      <Typography sx={{ color: alpha(WHITE, 0.6), fontWeight: 800, fontSize: '0.75rem' }}>
                        {String(i + 1).padStart(2, '0')} / {String(TIMELINE.length).padStart(2, '0')}
                      </Typography>
                    </Box>
                  </Box>
                  <Box sx={{ px: 2.5, py: 2 }}>
                    <Typography sx={{ fontWeight: 700, fontSize: '1rem', color: DARK_BG, mb: 0.6 }}>
                      {event}
                    </Typography>
                    <Typography sx={{ color: '#666', fontSize: '0.86rem', lineHeight: 1.7 }}>
                      {desc}
                    </Typography>
                  </Box>
                </Box>
              );

              return (
                <AnimSection key={event} delay={i * 0.1}>
                  <Box sx={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    mb: { xs: 4, md: 5 },
                    position: 'relative',
                  }}>

                    {/* LEFT 45% */}
                    <Box sx={{ width: '45%', pr: 4, display: { xs: 'none', sm: 'block' } }}>
                      {isLeft && card}
                    </Box>

                    {/* CENTRE 10% — dot */}
                    <Box sx={{
                      width: '10%',
                      flexShrink: 0,
                      display: 'flex',
                      justifyContent: 'center',
                      pt: '18px',
                    }}>
                      <Box sx={{
                        width: 20, height: 20,
                        borderRadius: '50%',
                        background: isLast ? BLUE : WHITE,
                        border: `3px solid ${BLUE}`,
                        boxShadow: `0 0 0 5px ${alpha(BLUE, 0.12)}`,
                        zIndex: 2,
                      }} />
                    </Box>

                    {/* RIGHT 45% */}
                    <Box sx={{ width: '45%', pl: 4, display: { xs: 'none', sm: 'block' } }}>
                      {!isLeft && card}
                    </Box>

                    {/* MOBILE — full width */}
                    <Box sx={{ display: { xs: 'block', sm: 'none' }, flex: 1, pl: 3 }}>
                      {card}
                    </Box>

                  </Box>
                </AnimSection>
              );
            })}
          </Box>
        </Container>
      </Box>

      {/* ── PAST EVENT ────────────────────────────── */}
      <Box id="past-event" sx={{
        py: { xs: 8, md: 10 },
        background: `linear-gradient(135deg, ${PURPLE_BG} 0%, ${BLUE} 50%, ${BLUE_DARK} 100%)`,
      }}>
        <Container maxWidth="xl">
          <Grid container spacing={6} alignItems="center">
            <Grid item xs={12} lg={5}>
              <AnimSection>
                <Typography variant="h2" sx={{
                  color: WHITE, fontSize: { xs: '2rem', md: '2.8rem' }, mb: 2, fontWeight: 700,
                }}>
                  Past Event :{' '}
                  <Box component="span" sx={{ display: 'block' }}>RIUSS</Box>
                  January 2025
                </Typography>
                <Typography sx={{ color: alpha(WHITE, 0.85), lineHeight: 1.85, mb: 4, fontSize: '0.97rem' }}>
                  Step into the excitement of RIUSS 2025! Browse our photo gallery and revisit
                  the energy, innovation, and collaboration that defined this unforgettable symposium.
                </Typography>
                <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
                  <Button href="https://www.sci.ruh.ac.lk/conference/RIUSS2025/home" sx={{
                    borderRadius: 50, background: WHITE, color: BLUE, fontWeight: 700, px: 3, py: 1.2,
                    '&:hover': { background: alpha(WHITE, 0.9) },
                  }}>
                    View RIUSS Website
                  </Button>
                  <Button href="#" sx={{
                    borderRadius: 50, background: WHITE, color: BLUE, fontWeight: 700, px: 3, py: 1.2,
                    '&:hover': { background: alpha(WHITE, 0.9) },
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

      {/* ── CALL TO ACTION ────────────────────────── */}
      <Box id="register" sx={{
        py: { xs: 10, md: 14 },
        background: '#f4f6fb',
        textAlign: 'center',
      }}>
        <Container maxWidth="md">
          <AnimSection>
            <Typography sx={{
              fontSize: '0.78rem', fontWeight: 700, letterSpacing: '0.25em',
              textTransform: 'uppercase', color: BLUE, mb: 2,
            }}>
              — Submit Your Research —
            </Typography>
            <Typography variant="h2" sx={{
              color: DARK_BG, fontSize: { xs: '2rem', md: '3rem' }, mb: 2.5,
            }}>
              Ready to Shape the Future{' '}
              <Box component="span" sx={{ color: BLUE }}>of Science?</Box>
            </Typography>
            <Typography sx={{
              color: '#666', maxWidth: 500, mx: 'auto',
              lineHeight: 1.85, mb: 5, fontSize: '0.97rem',
            }}>
              Submit your abstract and join the brightest undergraduate minds from around the
              world at RIUSS 2026. Applications open July 15, 2026.
            </Typography>
            <Stack direction="row" spacing={2.5} justifyContent="center" flexWrap="wrap">
              <Button
                size="large"
                endIcon={<ArrowForwardIcon />}
                href="https://cmt3.research.microsoft.com"
                target="_blank"
                sx={{
                  background: BLUE, color: WHITE, fontSize: '0.9rem', py: 1.7, px: 5, borderRadius: 50,
                  '&:hover': { background: BLUE_DARK },
                }}
              >
                Submit Abstract
              </Button>
            </Stack>
          </AnimSection>
        </Container>
      </Box>

      {/* ── CMT ACKNOWLEDGMENT ────────────────────── */}
      <Box sx={{ py: { xs: 3, md: 4 }, background: '#f4f6fb', borderTop: `1px solid ${alpha(BLUE, 0.1)}` }}>
        <Container maxWidth="md">
          <Typography sx={{
            fontWeight: 700,
            fontSize: '1rem',
            letterSpacing: '0.15em',
            textTransform: 'uppercase',
            color: BLUE,
            textAlign: 'center',
            mb: 1,
          }}>
            CMT Acknowledgment
          </Typography>
          <Typography sx={{
            color: '#191919',
            fontSize: '0.9rem',
            lineHeight: 1.7,
            textAlign: 'center',
          }}>
            The Microsoft CMT service was used for managing the peer-reviewing process for this
            conference. This service was provided for free by Microsoft and they bore all expenses,
            including costs for Azure cloud services as well as for software development and support.
          </Typography>
        </Container>
      </Box>

    </Box>
  );
}