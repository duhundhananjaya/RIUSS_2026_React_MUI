import React, { useState, useEffect } from 'react';
import {
  AppBar, Toolbar, Typography, Box, Button, IconButton,
  Drawer, List, ListItemButton, ListItemText, Divider, useScrollTrigger, alpha,
} from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import CloseIcon from '@mui/icons-material/Close';
import { useLocation, useNavigate } from 'react-router-dom';
import { BLUE, BLUE_MID, WHITE, BLUE_DARK, DARK_BG } from '../../theme/theme';

const NAV_LINKS = [
  { label: 'Home',         href: '/',             type: 'route' },
  { label: 'Programme',    href: '/programme',    type: 'route' },
  { label: 'Instructions', href: '/instructions', type: 'route' },
  { label: 'Team',         href: '/team',         type: 'route' },
  { label: 'Sponsors',     href: '/sponsors',     type: 'route' },
];

function Logo() {
  const navigate = useNavigate();
  return (
    <Box
      onClick={() => navigate('/')}
      sx={{ display: 'flex', alignItems: 'center', gap: 1.5, textDecoration: 'none', cursor: 'pointer' }}
    >
      <Box sx={{ position: 'relative', width: 44, height: 44 }}>
        <svg width="44" height="44" viewBox="0 0 44 44" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M22 2L40 12V32L22 42L4 32V12L22 2Z"
            fill={alpha(BLUE_MID, 0.9)} stroke={WHITE} strokeWidth="1.5"
          />
          <path
            d="M22 8L35 15.5V30.5L22 38L9 30.5V15.5L22 8Z"
            fill="none" stroke={alpha(WHITE, 0.4)} strokeWidth="0.8"
          />
          <circle cx="22" cy="22" r="5" fill={WHITE} opacity="0.9" />
          <circle cx="22" cy="22" r="2.5" fill={BLUE} />
          <line x1="22" y1="11" x2="22" y2="17" stroke={WHITE} strokeWidth="1.5" strokeLinecap="round" />
          <line x1="22" y1="27" x2="22" y2="33" stroke={WHITE} strokeWidth="1.5" strokeLinecap="round" />
          <line x1="13" y1="16.5" x2="18" y2="19.5" stroke={WHITE} strokeWidth="1.5" strokeLinecap="round" />
          <line x1="26" y1="24.5" x2="31" y2="27.5" stroke={WHITE} strokeWidth="1.5" strokeLinecap="round" />
          <line x1="31" y1="16.5" x2="26" y2="19.5" stroke={WHITE} strokeWidth="1.5" strokeLinecap="round" />
          <line x1="18" y1="24.5" x2="13" y2="27.5" stroke={WHITE} strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      </Box>
      <Box>
        <Typography sx={{
          fontFamily: '"DM Sans", sans-serif',
          fontWeight: 900,
          fontSize: '1.2rem',
          color: WHITE,
          lineHeight: 1.1,
          letterSpacing: '0.02em',
        }}>
          RIUSS <span style={{ color: WHITE }}>2026</span>
        </Typography>
      </Box>
    </Box>
  );
}

export default function Navbar() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const scrolled = useScrollTrigger({ disableHysteresis: true, threshold: 60 });

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = drawerOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [drawerOpen]);

  const handleNav = (href) => {
    setDrawerOpen(false);
    navigate(href);
  };

  const isActive = (href) => {
    if (href === '/') return location.pathname === '/';
    return location.pathname.startsWith(href);
  };

  return (
    <>
      <AppBar
        position="fixed"
        elevation={0}
        sx={{
          background: scrolled
            ? alpha(DARK_BG, 0.75)
            : alpha(DARK_BG, 0.15),
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
          borderBottom: scrolled
            ? `1px solid ${alpha(WHITE, 0.08)}`
            : `1px solid ${alpha(WHITE, 0.05)}`,
          transition: 'all 0.4s ease',
          zIndex: 1200,
        }}
      >
        <Toolbar
          sx={{
            maxWidth: 1280,
            width: '100%',
            mx: 'auto',
            px: { xs: 2, md: 4 },
            py: 0.5,
            minHeight: { xs: 64, md: 72 },
          }}
        >
          <Logo />

          {/* Desktop nav links */}
          <Box sx={{ display: { xs: 'none', lg: 'flex' }, alignItems: 'center', gap: 0.5, mx: 'auto' }}>
            {NAV_LINKS.map((link) => (
              <Button
                key={link.label}
                onClick={() => handleNav(link.href)}
                disableRipple={false}
                sx={{
                  color: isActive(link.href) ? WHITE : alpha(WHITE, 0.75),
                  fontSize: '0.82rem',
                  fontWeight: isActive(link.href) ? 600 : 400,
                  letterSpacing: '0.04em',
                  px: 1.5,
                  py: 0.75,
                  minWidth: 0,
                  borderRadius: 1,
                  position: 'relative',
                  background: 'transparent',
                  '&::after': {
                    content: '""',
                    position: 'absolute',
                    bottom: 4,
                    left: '50%',
                    transform: isActive(link.href)
                      ? 'translateX(-50%) scaleX(1)'
                      : 'translateX(-50%) scaleX(0)',
                    width: '60%',
                    height: '1.5px',
                    background: WHITE,
                    transition: 'transform 0.3s ease',
                    borderRadius: 2,
                  },
                  '&:hover': { color: WHITE, background: 'transparent' },
                  '&:hover::after': { transform: 'translateX(-50%) scaleX(1)' },
                }}
              >
                {link.label}
              </Button>
            ))}
          </Box>

          {/* CMT Login — desktop */}
          <Button
            href="https://cmt3.research.microsoft.com"
            target="_blank"
            sx={{
              display: { xs: 'none', lg: 'flex' },
              ml: 2,
              fontSize: '0.8rem',
              py: 1,
              px: 3,
              whiteSpace: 'nowrap',
              borderRadius: 50,
              background: BLUE,
              color: WHITE,
              fontWeight: 600,
              letterSpacing: '0.04em',
              boxShadow: `0 4px 18px ${alpha(BLUE, 0.4)}`,
              transition: 'all 0.3s ease',
              '&:hover': {
                background: BLUE_DARK,
                boxShadow: `0 6px 24px ${alpha(BLUE, 0.55)}`,
                transform: 'translateY(-1px)',
              },
            }}
          >
            CMT Login
          </Button>

          {/* Mobile hamburger */}
          <Box sx={{ display: { xs: 'flex', lg: 'none' }, ml: 'auto' }}>
            <IconButton
              onClick={() => setDrawerOpen((prev) => !prev)}
              sx={{
                color: WHITE,
                transition: 'transform 0.3s ease',
                transform: drawerOpen ? 'rotate(90deg)' : 'rotate(0deg)',
              }}
            >
              {drawerOpen ? <CloseIcon /> : <MenuIcon />}
            </IconButton>
          </Box>
        </Toolbar>
      </AppBar>

      {/* Backdrop overlay — no blur, just dark overlay */}
      {drawerOpen && (
        <Box
          onClick={() => setDrawerOpen(false)}
          sx={{
            position: 'fixed',
            inset: 0,
            background: alpha('#000', 0.6),
            zIndex: 1299,
          }}
        />
      )}

      {/* Mobile Drawer */}
      <Drawer
        anchor="right"
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        hideBackdrop
        disableScrollLock
        ModalProps={{
          keepMounted: true,
          sx: { zIndex: 1300 },
        }}
        PaperProps={{
          sx: {
            width: 300,
            height: '100%',
            background: DARK_BG,
            borderLeft: `1px solid ${alpha(WHITE, 0.1)}`,
            display: 'flex',
            flexDirection: 'column',
            zIndex: 1300,
            boxShadow: `-8px 0 40px ${alpha('#000', 0.5)}`,
          },
        }}
      >
        {/* Drawer header */}
        <Box sx={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          px: 2.5,
          pt: 2,
          pb: 2,
          minHeight: 64,
          flexShrink: 0,
        }}>
          <Logo />
          <IconButton
            onClick={() => setDrawerOpen(false)}
            sx={{
              color: alpha(WHITE, 0.7),
              flexShrink: 0,
              ml: 1,
              border: `1px solid ${alpha(WHITE, 0.12)}`,
              borderRadius: 2,
              p: 0.75,
              '&:hover': {
                color: WHITE,
                background: alpha(WHITE, 0.08),
                borderColor: alpha(WHITE, 0.3),
              },
            }}
          >
            <CloseIcon sx={{ fontSize: '1.2rem' }} />
          </IconButton>
        </Box>

        <Divider sx={{ borderColor: alpha(WHITE, 0.08), mx: 2.5 }} />

        {/* Nav links */}
        <List disablePadding sx={{ px: 1.5, pt: 1, flexGrow: 1 }}>
          {NAV_LINKS.map((link) => (
            <ListItemButton
              key={link.label}
              onClick={() => handleNav(link.href)}
              sx={{
                px: 2, py: 1.4,
                borderRadius: 2,
                mb: 0.5,
                background: isActive(link.href) ? alpha(WHITE, 0.07) : 'transparent',
                border: `1px solid ${isActive(link.href) ? alpha(WHITE, 0.12) : 'transparent'}`,
                transition: 'all 0.2s ease',
                '&:hover': {
                  background: alpha(WHITE, 0.06),
                  border: `1px solid ${alpha(WHITE, 0.1)}`,
                },
              }}
            >
              <Box sx={{
                width: 6, height: 6, borderRadius: '50%',
                background: isActive(link.href) ? WHITE : 'transparent',
                border: `1.5px solid ${isActive(link.href) ? WHITE : alpha(WHITE, 0.3)}`,
                mr: 2, flexShrink: 0,
                transition: 'all 0.2s ease',
              }} />
              <ListItemText
                primary={link.label}
                primaryTypographyProps={{
                  sx: {
                    color: isActive(link.href) ? WHITE : alpha(WHITE, 0.7),
                    fontSize: '0.97rem',
                    fontWeight: isActive(link.href) ? 600 : 400,
                    letterSpacing: '0.02em',
                  },
                }}
              />
            </ListItemButton>
          ))}
        </List>

        {/* Bottom CTA */}
        <Box sx={{ px: 2.5, pb: 4, pt: 2, flexShrink: 0 }}>
          <Divider sx={{ borderColor: alpha(WHITE, 0.08), mb: 3 }} />
          <Button
            fullWidth
            href="https://cmt3.research.microsoft.com"
            target="_blank"
            sx={{
              background: BLUE,
              color: WHITE,
              borderRadius: 50,
              py: 1.3,
              fontWeight: 600,
              fontSize: '0.9rem',
              boxShadow: `0 4px 20px ${alpha(BLUE, 0.45)}`,
              '&:hover': {
                background: BLUE_DARK,
                boxShadow: `0 6px 28px ${alpha(BLUE, 0.6)}`,
              },
            }}
          >
            CMT Login
          </Button>
        </Box>
      </Drawer>
    </>
  );
}