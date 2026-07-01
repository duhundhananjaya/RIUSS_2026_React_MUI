import React from 'react';
import {
  Box, Container, Typography, Grid, Divider, IconButton,
  Link, Stack, alpha,
} from '@mui/material';
import EmailIcon from '@mui/icons-material/Email';
import FacebookIcon from '@mui/icons-material/Facebook';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import YouTubeIcon from '@mui/icons-material/YouTube';

import { BLUE, WHITE, DARK_BG } from '../../theme/theme';

const QUICK_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'Programme', href: '/programme' },
  { label: 'Registration', href: '/registration' },
  { label: 'Instructions', href: '/instructions' },
  { label: 'Team', href: '/team' },
  { label: 'Sponsors', href: '/sponsors' },
  { label: 'Past Events', href: '/past-events' },
  { label: 'Instructions', href: '/instructions' },
  { label: 'Team', href: '/team' },
  { label: 'Sponsors', href: '/sponsors' },
];
const POPULAR_LINKS = [
  { label: 'University of Ruhuna', href: 'https://www.ruh.ac.lk/index.php/en/' },
  { label: 'Faculty of Science, UOR', href: 'https://www.sci.ruh.ac.lk/FacultyofScience' },
  { label: 'UOR Library', href: 'https://www.lib.ruh.ac.lk/' },
  { label: 'ResearchGate', href: 'https://www.researchgate.net/' },
];

export default function Footer() {
  const handleNav = (href) => {
    if (href.startsWith('#')) {
      const id = href.replace('#', '');
      const el = document.getElementById(id === 'home' ? 'hero' : id);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <Box
      component="footer"
      sx={{
        background: DARK_BG,
        borderTop: `1px solid ${alpha(WHITE, 0.08)}`,
        pt: 8, pb: 3,
      }}
    >
      <Container maxWidth="xl">
        <Grid container spacing={5}>
          {/* Logo & info */}
          <Grid item xs={12} md={4}>
            {/* University emblems row */}
            <Stack direction="row" spacing={1.5} alignItems="center" sx={{ mb: 2 }}>
              <Box sx={{
                width: 48, height: 48, borderRadius: '50%',
                background: alpha(WHITE, 0.07),
                border: `1px solid ${alpha(WHITE, 0.15)}`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                overflow: 'hidden',
              }}>
                <Box
                  component="img"
                  src="/images/logos/logo.png"
                  alt="RIUSS logo"
                  sx={{ width: '70%', height: '70%', objectFit: 'contain' }}
                />
              </Box>
              {[
                { label: 'RIUSS' },
              ].map(({ label }) => (
                <Box key={label} sx={{
                  width: 48, height: 48, borderRadius: '50%',
                  background: alpha(WHITE, 0.07),
                  border: `1px solid ${alpha(WHITE, 0.15)}`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>
                  <Typography sx={{ fontSize: '0.55rem', color: alpha(WHITE, 0.6), fontWeight: 700 }}>
                    {label}
                  </Typography>
                </Box>
              ))}
            </Stack>

            <Typography sx={{
              fontWeight: 900, fontSize: '2rem', color: WHITE, letterSpacing: '0.02em',
            }}>
              RIUSS 2026
            </Typography>
            <Typography sx={{ color: alpha(WHITE, 0.55), fontSize: '0.85rem', mt: 0.5, lineHeight: 1.6 }}>
              Ruhuna International Undergraduate<br />Science Symposium
            </Typography>
            <Link
              href="mailto:riuss2026@sci.ruh.ac.lk"
              sx={{
                display: 'flex', alignItems: 'center', gap: 0.75, mt: 1.5,
                color: alpha(WHITE, 0.7), textDecoration: 'none', fontSize: '0.85rem',
                '&:hover': { color: WHITE },
              }}
            >
              <EmailIcon sx={{ fontSize: '0.95rem' }} />
              riuss2026@sci.ruh.ac.lk
            </Link>

            <Stack direction="row" spacing={1} sx={{ mt: 3 }}>
              {[
                { icon: <FacebookIcon fontSize="small" />, href: '#' },
                { icon: <LinkedInIcon fontSize="small" />, href: '#' },
              ].map((s, i) => (
                <IconButton
                  key={i}
                  href={s.href}
                  size="small"
                  sx={{
                    border: `1px solid ${alpha(WHITE, 0.2)}`,
                    color: alpha(WHITE, 0.6),
                    '&:hover': { background: alpha(WHITE, 0.1), borderColor: WHITE, color: WHITE },
                    transition: 'all 0.3s ease',
                  }}
                >
                  {s.icon}
                </IconButton>
              ))}
            </Stack>
          </Grid>

          {/* Quick Links */}
          <Grid item xs={6} md={2.5}>
            <Typography sx={{
              color: WHITE, fontWeight: 700, fontSize: '0.8rem',
              letterSpacing: '0.1em', textTransform: 'uppercase', mb: 2.5,
            }}>
              Quick Links
            </Typography>
            <Stack spacing={1.4}>
              {QUICK_LINKS.map(({ label, href }) => (
                <Link
                  key={label}
                  component={href.startsWith('#') ? 'button' : 'a'}
                  href={href.startsWith('#') ? undefined : href}
                  onClick={href.startsWith('#') ? () => handleNav(href) : undefined}
                  sx={{
                    color: alpha(WHITE, 0.6), fontSize: '0.88rem', textDecoration: 'none',
                    textAlign: 'left', fontFamily: '"DM Sans", sans-serif',
                    transition: 'color 0.2s', cursor: 'pointer',
                    '&:hover': { color: WHITE },
                  }}
                >
                  • {label}
                </Link>
              ))}
            </Stack>
          </Grid>

          {/* Popular Links */}
          <Grid item xs={6} md={2.5}>
            <Typography sx={{
              color: WHITE, fontWeight: 700, fontSize: '0.8rem',
              letterSpacing: '0.1em', textTransform: 'uppercase', mb: 2.5,
            }}>
              Popular Links
            </Typography>
            <Stack spacing={1.4}>
              {POPULAR_LINKS.map(({ label, href }) => (
                <Link
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener"
                  sx={{
                    color: alpha(WHITE, 0.6), fontSize: '0.88rem', textDecoration: 'none',
                    transition: 'color 0.2s',
                    '&:hover': { color: WHITE },
                  }}
                >
                  {label}
                </Link>
              ))}
            </Stack>
          </Grid>

          {/* About */}
          <Grid item xs={12} md={3}>
            <Typography sx={{
              color: WHITE, fontWeight: 700, fontSize: '0.8rem',
              letterSpacing: '0.1em', textTransform: 'uppercase', mb: 2.5,
            }}>
              About the Symposium
            </Typography>
            <Typography sx={{
              color: alpha(WHITE, 0.5), fontSize: '0.85rem', lineHeight: 1.75,
            }}>
              RIUSS 2026 is the annual international undergraduate science symposium
              hosted by the Faculty of Science, University of Ruhuna, bringing together
              emerging researchers and scientists from across the globe.
            </Typography>
          </Grid>
        </Grid>

        <Divider sx={{ borderColor: alpha(WHITE, 0.08), mt: 6, mb: 3 }} />

        <Box sx={{ textAlign: 'center' }}>
          <Typography sx={{ color: alpha(WHITE, 0.35), fontSize: '0.8rem' }}>
            2026 @ Faculty of Science, University of Ruhuna, Matara
          </Typography>
        </Box>
      </Container>
    </Box>
  );
}