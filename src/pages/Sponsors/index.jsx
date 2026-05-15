import React, { useRef } from 'react';
import {
  Box, Container, Typography, Button, Grid, Stack, alpha,
} from '@mui/material';
import { motion, useInView } from 'framer-motion';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import EmailIcon from '@mui/icons-material/Email';
import PhoneIcon from '@mui/icons-material/Phone';
import StarIcon from '@mui/icons-material/Star';
import DiamondIcon from '@mui/icons-material/Diamond';
import EmojiEventsIcon from '@mui/icons-material/EmojiEvents';
import CardGiftcardIcon from '@mui/icons-material/CardGiftcard';
import CampaignIcon from '@mui/icons-material/Campaign';

import { BLUE, BLUE_DARK, BLUE_LIGHT, WHITE, DARK_BG } from '../../theme/theme.js';

const PURPLE_BG = '#1E3A8A';

/* ── Animations ── */
const fadeUp = {
  hidden: { opacity: 0, y: 36 },
  visible: (d = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.65, ease: [0.4, 0, 0.2, 1], delay: d } }),
};
function AnimSection({ children, delay = 0, ...props }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });
  return (
    <motion.div ref={ref} initial="hidden" animate={inView ? 'visible' : 'hidden'} variants={fadeUp} custom={delay} {...props}>
      {children}
    </motion.div>
  );
}

/* ── Sponsor Card ── */
function SponsorCard({ name, website, logo, delay = 0, size = 'md' }) {
  const dimensions = {
    sm: { logoH: 60, cardP: 3 },
    md: { logoH: 80, cardP: 4 },
    lg: { logoH: 100, cardP: 5 },
  }[size];

  return (
    <AnimSection delay={delay}>
      <motion.div whileHover={{ y: -6 }} transition={{ duration: 0.25 }}>
        <Box
          component={website ? 'a' : 'div'}
          href={website || undefined}
          target="_blank"
          rel="noopener noreferrer"
          sx={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 2,
            background: WHITE,
            border: `1.5px solid ${alpha(BLUE, 0.12)}`,
            borderRadius: 4,
            p: dimensions.cardP,
            textDecoration: 'none',
            cursor: website ? 'pointer' : 'default',
            boxShadow: `0 4px 20px ${alpha(BLUE, 0.07)}`,
            transition: 'all 0.3s ease',
            height: '100%',
            '&:hover': website ? {
              borderColor: alpha(BLUE, 0.35),
              boxShadow: `0 20px 48px ${alpha(BLUE, 0.18)}`,
            } : {},
          }}
        >
          {/* Logo area */}
          <Box sx={{
            width: '100%',
            height: dimensions.logoH,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}>
            {logo ? (
              <Box
                component="img"
                src={logo}
                alt={name}
                sx={{
                  maxWidth: '100%',
                  maxHeight: dimensions.logoH,
                  objectFit: 'contain',
                  filter: 'none',
                  transition: 'transform 0.3s ease',
                  '&:hover': { transform: 'scale(1.04)' },
                }}
              />
            ) : (
              /* Placeholder when no logo URL provided */
              <Box sx={{
                width: '100%',
                height: dimensions.logoH,
                background: alpha(BLUE, 0.05),
                borderRadius: 2,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                border: `1px dashed ${alpha(BLUE, 0.2)}`,
              }}>
                <Typography sx={{ color: alpha(BLUE, 0.4), fontSize: '0.75rem', fontWeight: 600 }}>
                  LOGO
                </Typography>
              </Box>
            )}
          </Box>

          {/* Name */}
          <Typography sx={{
            fontWeight: 700,
            fontSize: size === 'lg' ? '1rem' : '0.88rem',
            color: BLUE,
            textAlign: 'center',
            letterSpacing: '0.02em',
          }}>
            {name}
          </Typography>
        </Box>
      </motion.div>
    </AnimSection>
  );
}

/* ── Tier Section ── */
function TierSection({ tier, icon, color, sponsors, cols, cardSize, light = false }) {
  return (
    <AnimSection>
      <Box sx={{ mb: { xs: 6, md: 8 } }}>
        {/* Tier label */}
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 1.5, mb: 4 }}>
          <Box sx={{
            width: 36, height: 36, borderRadius: 2,
            background: light ? alpha(WHITE, 0.15) : alpha(color, 0.1),
            border: `1px solid ${light ? alpha(WHITE, 0.25) : alpha(color, 0.3)}`,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            {React.cloneElement(icon, { sx: { color: light ? WHITE : color, fontSize: '1.1rem' } })}
          </Box>
          <Typography sx={{
            fontWeight: 800,
            fontSize: { xs: '1.2rem', md: '1.5rem' },
            color: light ? WHITE : color,
            letterSpacing: '0.04em',
            textTransform: 'uppercase',
          }}>
            {tier}
          </Typography>
        </Box>

        {/* Sponsor cards */}
        <Grid container spacing={3} justifyContent="center">
          {sponsors.map(({ name, website, logo }, i) => (
            <Grid item xs={12} sm={6} md={cols === 1 ? 4 : cols === 2 ? 5 : 4} key={name}>
              <SponsorCard
                name={name}
                website={website}
                logo={logo}
                delay={i * 0.1}
                size={cardSize}
              />
            </Grid>
          ))}
        </Grid>
      </Box>
    </AnimSection>
  );
}

/* ── Data ── */
const TIERS = [
  {
    tier: 'Platinum Sponsor',
    icon: <DiamondIcon />,
    color: '#7B61FF',
    cardSize: 'lg',
    cols: 1,
    sponsors: [
      {
        name: 'KanLook Ambalangoda',
        website: 'https://www.facebook.com/kanlookfashion',
        logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a9/Amazon_logo.svg/2560px-Amazon_logo.svg.png', // replace with actual logo
      },
    ],
  },
  {
    tier: 'Gold Sponsor',
    icon: <EmojiEventsIcon />,
    color: '#F4A900',
    cardSize: 'md',
    cols: 2,
    sponsors: [
      {
        name: 'Commercial Bank',
        website: 'https://www.combank.lk',
        logo: 'https://upload.wikimedia.org/wikipedia/en/thumb/6/6a/Commercial_Bank_of_Ceylon_logo.svg/1200px-Commercial_Bank_of_Ceylon_logo.svg.png',
      },
      {
        name: 'Sri Lanka Insurance',
        website: 'https://www.srilankainsurance.com',
        logo: 'https://upload.wikimedia.org/wikipedia/en/thumb/0/09/Sri_Lanka_Insurance_logo.svg/1200px-Sri_Lanka_Insurance_logo.svg.png',
      },
    ],
  },
  {
    tier: 'Official Gift Partner',
    icon: <CardGiftcardIcon />,
    color: '#2ECC71',
    cardSize: 'md',
    cols: 1,
    sponsors: [
      {
        name: "Nature's Beauty Creations",
        website: '#',
        logo: null, // replace with actual logo
      },
    ],
  },
  {
    tier: 'Media Support',
    icon: <CampaignIcon />,
    color: '#3498DB',
    cardSize: 'md',
    cols: 1,
    sponsors: [
      {
        name: 'All Conference Alert',
        website: 'https://www.allconferencealert.com',
        logo: 'https://www.allconferencealert.com/images/logo.png',
      },
    ],
  },
];

const CONTACTS = [
  { name: 'Ms. Maheema', phone: '+94 (71) 687 5137', email: 'riuss2026@sci.ruh.ac.lk' },
  { name: 'Mr. Sathis',  phone: '+94 (75) 294 0668', email: 'riuss2026@sci.ruh.ac.lk' },
];

/* ═══════════════════════════════════════════════
   SPONSORS PAGE
════════════════════════════════════════════════ */
export default function Sponsors() {
  return (
    <Box>

      {/* ── HERO ── */}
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
              RIUSS 2026
            </Typography>
          </motion.div>
          <motion.div initial="hidden" animate="visible" variants={fadeUp} custom={0.25}>
            <Typography variant="h1" sx={{
              color: WHITE, fontSize: { xs: '2.8rem', md: '4.5rem' },
              fontWeight: 900, mb: 2, lineHeight: 1.05,
            }}>
              Our Sponsors
            </Typography>
          </motion.div>
          <motion.div initial="hidden" animate="visible" variants={fadeUp} custom={0.4}>
            <Typography sx={{
              color: alpha(WHITE, 0.7), fontSize: { xs: '1rem', md: '1.15rem' },
              maxWidth: 600, mx: 'auto', lineHeight: 1.75,
            }}>
              We are grateful to our sponsors and partners who make RIUSS 2026 possible.
              Their support drives undergraduate research and scientific innovation.
            </Typography>
          </motion.div>
        </Container>
      </Box>

      {/* ── SPONSORS GRID ── */}
      <Box sx={{ py: { xs: 8, md: 12 }, background: '#f4f6fb' }}>
        <Container maxWidth="lg">
          <AnimSection>
            <Box sx={{ textAlign: 'center', mb: { xs: 6, md: 9 } }}>
              <Typography sx={{
                color: BLUE, fontWeight: 700, fontSize: '0.78rem',
                letterSpacing: '0.22em', textTransform: 'uppercase', mb: 1.5,
              }}>
                Our Partners
              </Typography>
              <Typography variant="h2" sx={{ color: DARK_BG, fontSize: { xs: '2rem', md: '3rem' } }}>
                RIUSS 2026 Sponsors
              </Typography>
            </Box>
          </AnimSection>

          {TIERS.map((tier) => (
            <TierSection key={tier.tier} {...tier} />
          ))}
        </Container>
      </Box>

      {/* ── BECOME A SPONSOR ── */}
      <Box sx={{
        py: { xs: 8, md: 12 },
        background: `linear-gradient(135deg, ${DARK_BG} 0%, ${PURPLE_BG} 50%, ${BLUE} 100%)`,
        position: 'relative',
        overflow: 'hidden',
      }}>
        {[...Array(2)].map((_, i) => (
          <Box key={i} sx={{
            position: 'absolute', borderRadius: '50%',
            border: `1px solid ${alpha(WHITE, 0.05)}`,
            width: `${400 + i * 200}px`, height: `${400 + i * 200}px`,
            top: '50%', right: '-10%',
            transform: 'translateY(-50%)',
            pointerEvents: 'none',
          }} />
        ))}
        <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 2 }}>
          <Grid container spacing={6} alignItems="center">
            <Grid item xs={12} md={6}>
              <AnimSection>
                <Typography sx={{
                  color: BLUE_LIGHT, fontWeight: 700, fontSize: '0.78rem',
                  letterSpacing: '0.22em', textTransform: 'uppercase', mb: 1.5,
                }}>
                  Partner With Us
                </Typography>
                <Typography variant="h2" sx={{
                  color: WHITE, fontSize: { xs: '2rem', md: '2.8rem' }, mb: 3, fontWeight: 800,
                }}>
                  Explore Sponsorship{' '}
                  <Box component="span" sx={{ color: BLUE_LIGHT }}>Opportunities</Box>
                </Typography>
                <Typography sx={{
                  color: alpha(WHITE, 0.8), lineHeight: 1.85, mb: 4, fontSize: '0.97rem',
                }}>
                  Join us as a sponsor for RIUSS 2026! Showcase your brand, connect with
                  undergraduate researchers and industry professionals, and support an event
                  dedicated to innovation and knowledge sharing.
                </Typography>

                {/* Benefits list */}
                <Stack spacing={1.5} sx={{ mb: 4 }}>
                  {[
                    'Brand visibility across all event materials',
                    'Direct engagement with top undergraduate researchers',
                    'Recognition on the official RIUSS 2026 website',
                    'Networking with academic and industry leaders',
                  ].map((benefit, i) => (
                    <Box key={i} sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                      <Box sx={{
                        width: 6, height: 6, borderRadius: '50%',
                        background: BLUE_LIGHT, flexShrink: 0,
                      }} />
                      <Typography sx={{ color: alpha(WHITE, 0.85), fontSize: '0.92rem' }}>
                        {benefit}
                      </Typography>
                    </Box>
                  ))}
                </Stack>

                <Button
                  endIcon={<ArrowForwardIcon />}
                  href="mailto:riuss2026@sci.ruh.ac.lk"
                  sx={{
                    background: WHITE, color: BLUE, borderRadius: 50,
                    px: 4, py: 1.4, fontWeight: 700,
                    '&:hover': { background: alpha(WHITE, 0.9) },
                  }}
                >
                  Submit Your Proposal
                </Button>
              </AnimSection>
            </Grid>

            {/* Contact cards */}
            <Grid item xs={12} md={6}>
              <AnimSection delay={0.2}>
                <Stack spacing={2}>
                  {/* Email card */}
                  <Box sx={{
                    background: alpha(WHITE, 0.07),
                    border: `1px solid ${alpha(WHITE, 0.15)}`,
                    borderRadius: 3, px: 3, py: 2.5,
                    display: 'flex', alignItems: 'center', gap: 2,
                  }}>
                    <Box sx={{
                      width: 44, height: 44, borderRadius: 2,
                      background: alpha(WHITE, 0.12),
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      flexShrink: 0,
                    }}>
                      <EmailIcon sx={{ color: WHITE, fontSize: '1.2rem' }} />
                    </Box>
                    <Box>
                      <Typography sx={{ color: alpha(WHITE, 0.6), fontSize: '0.72rem', letterSpacing: '0.1em', textTransform: 'uppercase', mb: 0.3 }}>
                        Email Us
                      </Typography>
                      <Typography sx={{ color: WHITE, fontWeight: 700, fontSize: '0.95rem' }}>
                        riuss2026@sci.ruh.ac.lk
                      </Typography>
                    </Box>
                  </Box>

                  {/* Contact person cards */}
                  {CONTACTS.map(({ name, phone }, i) => (
                    <Box key={name} sx={{
                      background: alpha(WHITE, 0.07),
                      border: `1px solid ${alpha(WHITE, 0.15)}`,
                      borderRadius: 3, px: 3, py: 2.5,
                      display: 'flex', alignItems: 'center', gap: 2,
                      transition: 'all 0.3s ease',
                      '&:hover': {
                        background: alpha(WHITE, 0.11),
                        borderColor: alpha(WHITE, 0.3),
                      },
                    }}>
                      <Box sx={{
                        width: 44, height: 44, borderRadius: 2,
                        background: alpha(BLUE, 0.4),
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        flexShrink: 0,
                      }}>
                        <PhoneIcon sx={{ color: WHITE, fontSize: '1.1rem' }} />
                      </Box>
                      <Box>
                        <Typography sx={{ color: alpha(WHITE, 0.6), fontSize: '0.72rem', letterSpacing: '0.1em', textTransform: 'uppercase', mb: 0.3 }}>
                          {name}
                        </Typography>
                        <Typography sx={{ color: WHITE, fontWeight: 700, fontSize: '0.95rem' }}>
                          {phone}
                        </Typography>
                      </Box>
                    </Box>
                  ))}
                </Stack>
              </AnimSection>
            </Grid>
          </Grid>
        </Container>
      </Box>

    </Box>
  );
}