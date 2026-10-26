import React, { useRef } from 'react';
import {
  Box, Container, Typography, Button, Grid, Chip, Stack, alpha, Divider,
} from '@mui/material';
import { motion, useInView } from 'framer-motion';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import CalendarTodayIcon from '@mui/icons-material/CalendarToday';
import DownloadIcon from '@mui/icons-material/Download';
import PhoneIcon from '@mui/icons-material/Phone';
import FacebookIcon from '@mui/icons-material/Facebook';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import BiotechIcon from '@mui/icons-material/Biotech';
import ScienceIcon from '@mui/icons-material/Science';
import PublicIcon from '@mui/icons-material/Public';
import SchoolIcon from '@mui/icons-material/School';
import ComputerIcon from '@mui/icons-material/Computer';
import WavesIcon from '@mui/icons-material/Waves';

import {
  BLUE, BLUE_DARK, BLUE_LIGHT, WHITE, DARK_BG, PURPLE_BG, BLUE_MID
} from '../../theme/theme.js';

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

/* ── Data ── */
const KEY_AREAS = [
  { icon: <BiotechIcon />, label: 'Biological Sciences' },
  { icon: <WavesIcon />, label: 'Marine & Environment' },
  { icon: <ScienceIcon />, label: 'Chemistry' },
  { icon: <PublicIcon />, label: 'Earth Sciences' },
  { icon: <ScienceIcon />, label: 'Physics & Material Science' },
  { icon: <SchoolIcon />, label: 'Mathematics & Statistics' },
  { icon: <ComputerIcon />, label: 'Computer Science' },
];

const IMPORTANT_DATES = [
  { date: 'July 31, 2026',      label: 'Calling for Abstracts' },
  { date: <><del>September 10</del>, <del>September 15</del> <strong>September 20</strong> <span style={{ color: 'Red', fontWeight: 600 }}>(Closed)</span></>, label: 'Abstract Submission Deadline' },
  { date: 'October 15, 2026',   label: 'Notification of Acceptance' },
  { date: 'October 25, 2026',  label: 'Camera Ready Submission' },
  { date: 'November 4, 2026',  label: 'Symposium' },
];

const DOWNLOADS = [
  { label: 'Abstract Template',              file: 'Abstract_Template.docx' },
  { label: 'Author Declaration Form (Word)', file: 'Author_Declaration_Form.docx' },
  { label: 'Author Declaration Form (PDF)',  file: 'Author_Declaration_Form.pdf' },
  { label: 'Author Instructions',            file: 'Author_instruction_RIUSS2026.pdf' },
  { label: 'Camera Ready Submission Form',   file: 'Camera_Ready_Submission_Form.pdf' },
  { label: 'Camera Ready Template',          file: 'Camera_Ready_Template.docx' },
  { label: 'CMT Instructions',               file: 'CMT_Instructions.pdf' },
  { label: 'Event Flyer',                    file: 'Event_Flyer.pdf' },
  { label: 'Program Book',                   file: 'Program_Book.pdf' },
  { label: 'Registration Form',              url: 'https://forms.gle/zSm9FL3nBhUHtPv5A' },
  { label: 'Sponsor Proposal',               file: 'Final Proposal.pdf' },
   { label: 'Author Response to Reviewers',               file: 'Author_Response_to_Reviewers.docx' },
];

const CONTACTS = [
  { name: 'Dr.E.J.K.P. Nandani ', phone: '+94 (71) 570 7250' },
  { name: 'Ms. Oshini',   phone: '+94 (76) 306 7186' },
  { name: 'Mr. Buddhika', phone: '+94 (76) 555 0915' },
  { name: 'Ms. Bhawani',   phone: '+94 (77) 811 0785' },
];

/* ═══════════════════════════════════════════════
   PROGRAMME PAGE
════════════════════════════════════════════════ */
export default function Programme() {
  return (
    <Box sx={{ background: '#f4f6fb' }}>

      {/* ── PAGE HERO BANNER ── */}
      <Box sx={{
        background: `linear-gradient(135deg, ${DARK_BG} 0%, ${PURPLE_BG} 50%, ${BLUE} 100%)`,
        py: { xs: 10, md: 14 },
        position: 'relative',
        overflow: 'hidden',
      }}>
        {/* decorative circles */}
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
              Programme
            </Typography>
          </motion.div>
          <motion.div initial="hidden" animate="visible" variants={fadeUp} custom={0.4}>
            <Typography sx={{
              color: alpha(WHITE, 0.7), fontSize: { xs: '1rem', md: '1.15rem' },
              maxWidth: 600, mx: 'auto', lineHeight: 1.75,
            }}>
              Everything you need to know about RIUSS 2026 — from abstract submission
              to symposium day at the Faculty of Science, University of Ruhuna.
            </Typography>
          </motion.div>
        </Container>
      </Box>

      {/* ── THEME SECTION ── */}
      <Box sx={{ py: { xs: 8, md: 11 }, background: WHITE }}>
        <Container maxWidth="lg">
          <Grid container spacing={6} alignItems="center">
            <Grid item xs={12} md={6}>
              <AnimSection>
                <Typography sx={{
                  color: BLUE, fontWeight: 700, fontSize: '0.78rem',
                  letterSpacing: '0.22em', textTransform: 'uppercase', mb: 1.5,
                }}>
                  Theme of RIUSS 2026
                </Typography>
                <Typography variant="h2" sx={{
                  color: DARK_BG, fontSize: { xs: '1.8rem', md: '2.6rem' }, mb: 3,
                }}>
                  "Empowering Future Scientists {' '}
                  <Box component="span" sx={{ color: BLUE }}>Through Research"</Box>
                </Typography>
                <Typography sx={{ color: '#555', lineHeight: 1.85, fontSize: '1.25rem', mb: 3 }}>
                  RIUSS 2026 brings together the brightest undergraduate minds across South Asia and
                  beyond to showcase groundbreaking research and foster the next generation of
                  scientific leadership.
                </Typography>
                <Button
                  endIcon={<ArrowForwardIcon />}
                  href="https://cmt3.research.microsoft.com/RIUSS2026"
                  target="_blank"
                  sx={{
                    background: BLUE, color: WHITE, borderRadius: 50, px: 4, py: 1.4,
                    fontWeight: 700, fontSize: '1rem',
                    '&:hover': { background: BLUE_DARK },
                  }}
                >
                  Submit via CMT Portal
                </Button>
              </AnimSection>
            </Grid>
            <Grid item xs={12} md={6}>
              <AnimSection delay={0.2}>
                <Box sx={{
                  borderRadius: 4, overflow: 'hidden',
                  boxShadow: `0 24px 60px ${alpha(BLUE, 0.2)}`,
                  border: `1px solid ${alpha(BLUE, 0.15)}`,
                }}>
                  <Box
                    component="img"
                    src={`${import.meta.env.BASE_URL}images/about/2.webp`}
                    alt="Science Research"
                    sx={{ width: '100%', height: 340, objectFit: 'cover', display: 'block' }}
                  />
                </Box>
              </AnimSection>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* ── CALLING FOR ABSTRACTS ── */}
      <Box sx={{
        py: { xs: 8, md: 11 },
        background: `linear-gradient(135deg, ${DARK_BG} 0%, ${PURPLE_BG} 100%)`,
      }}>
        <Container maxWidth="lg">
          <Grid container spacing={6} alignItems="center">
            <Grid item xs={12} md={6}>
              <AnimSection delay={0.1}>
                <Box sx={{
                  borderRadius: 4, overflow: 'hidden',
                  boxShadow: `0 24px 60px ${alpha(BLUE, 0.35)}`,
                }}>
                  <Box
                    component="img"
                    src={`${import.meta.env.BASE_URL}images/about/1.png`}
                    alt="Abstract Submission"
                    sx={{ width: '100%', height: 340, objectFit: 'cover', display: 'block' }}
                  />
                </Box>
              </AnimSection>
            </Grid>
            <Grid item xs={12} md={6}>
              <AnimSection>
                <Typography sx={{
                  color: BLUE_LIGHT, fontWeight: 700, fontSize: '0.78rem',
                  letterSpacing: '0.22em', textTransform: 'uppercase', mb: 1.5,
                }}>
                  Open Now
                </Typography>
                <Typography variant="h2" sx={{
                  color: WHITE, fontSize: { xs: '2rem', md: '2.8rem' }, mb: 3,
                }}>
                  Calling for Abstracts
                </Typography>
                <Typography sx={{ color: alpha(WHITE, 0.75), lineHeight: 1.85, mb: 4, fontSize: '1.25rem' }}>
                  Submit your abstract for this exciting symposium through the official Microsoft
                  Conference Management Toolkit (CMT) system.
                </Typography>

                <Stack spacing={2} sx={{ mb: 4 }}>
                  {[
                    'Obtain your supervisor\'s consent before submitting the abstract.',
                    'Review the Author Instructions before preparing your submission.',
                    'Abstracts must be submitted via the CMT Submission Portal.',
                  ].map((item, i) => (
                    <Box key={i} sx={{ display: 'flex', gap: 2, alignItems: 'flex-start' }}>
                      <Box sx={{
                        minWidth: 28, height: 28, borderRadius: '50%',
                        background: BLUE, display: 'flex', alignItems: 'center', justifyContent: 'center',
                        mt: '1px', flexShrink: 0,
                      }}>
                        <Typography sx={{ color: WHITE, fontWeight: 800, fontSize: '0.95rem' }}>
                          {i + 1}
                        </Typography>
                      </Box>
                      <Typography sx={{ color: alpha(WHITE, 0.85), lineHeight: 1.7, fontSize: '1.25rem' }}>
                        {item}
                      </Typography>
                    </Box>
                  ))}
                </Stack>

                <Button
                  endIcon={<ArrowForwardIcon />}
                  href="https://cmt3.research.microsoft.com/RIUSS2026"
                  target="_blank"
                  sx={{
                    background: WHITE, color: BLUE, borderRadius: 50, px: 4, py: 1.4,
                    fontWeight: 700, fontSize: '1rem',
                    '&:hover': { background: alpha(WHITE, 0.9) },
                  }}
                >
                  Go to CMT Portal
                </Button>
              </AnimSection>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* ── IMPORTANT DATES ── */}
      <Box sx={{ py: { xs: 8, md: 11 }, background: '#f4f6fb' }}>
        <Container maxWidth="md">
          <AnimSection>
            <Box sx={{ textAlign: 'center', mb: { xs: 5, md: 7 } }}>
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

          <Stack spacing={2}>
            {IMPORTANT_DATES.map(({ date, label }, i) => (
              <AnimSection key={label} delay={i * 0.08}>
                <motion.div whileHover={{ x: 6 }} transition={{ duration: 0.2 }}>
                  <Box sx={{
                    background: WHITE,
                    border: `1.5px solid ${alpha(BLUE, 0.1)}`,
                    borderLeft: `4px solid ${i === IMPORTANT_DATES.length - 1 ? BLUE : alpha(BLUE, 0.4)}`,
                    borderRadius: 2,
                    px: 3, py: 2.5,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    flexWrap: 'wrap',
                    gap: 1,
                    boxShadow: `0 2px 12px ${alpha(BLUE, 0.06)}`,
                    transition: 'all 0.3s ease',
                    '&:hover': {
                      borderColor: alpha(BLUE, 0.35),
                      borderLeftColor: BLUE,
                      boxShadow: `0 8px 32px ${alpha(BLUE, 0.14)}`,
                    },
                  }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                      <Box sx={{
                        width: 36, height: 36, borderRadius: 2,
                        background: i === IMPORTANT_DATES.length - 1 ? BLUE : alpha(BLUE, 0.1),
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                      }}>
                        <CalendarTodayIcon sx={{
                          fontSize: '1rem',
                          color: i === IMPORTANT_DATES.length - 1 ? WHITE : BLUE,
                        }} />
                      </Box>
                      <Typography sx={{ fontWeight: 700, fontSize: '1.25rem', color: DARK_BG }}>
                        {label}
                      </Typography>
                    </Box>
                    <Box sx={{
                      background: i === IMPORTANT_DATES.length - 1 ? BLUE : alpha(BLUE, 0.08),
                      borderRadius: 50, px: 2, py: 0.6,
                    }}>
                      <Typography sx={{
                        color: i === IMPORTANT_DATES.length - 1 ? WHITE : BLUE,
                        fontWeight: 700, fontSize: '1.15rem',
                      }}>
                        {date}
                      </Typography>
                    </Box>
                  </Box>
                </motion.div>
              </AnimSection>
            ))}
          </Stack>
        </Container>
      </Box>

      {/* ── KEY AREAS ── */}
      <Box sx={{
        py: { xs: 8, md: 11 },
        background: `linear-gradient(135deg, ${PURPLE_BG} 0%, ${BLUE} 100%)`,
      }}>
        <Container maxWidth="lg">
          <AnimSection>
            <Box sx={{ textAlign: 'center', mb: { xs: 5, md: 7 } }}>
              <Typography sx={{
                color: BLUE_LIGHT, fontWeight: 700, fontSize: '0.78rem',
                letterSpacing: '0.22em', textTransform: 'uppercase', mb: 1.5,
              }}>
                Research Tracks
              </Typography>
              <Typography variant="h2" sx={{ color: WHITE, fontSize: { xs: '2rem', md: '3rem' } }}>
                Key Areas
              </Typography>
            </Box>
          </AnimSection>
          <Grid container spacing={2} justifyContent="center">
            {KEY_AREAS.map(({ icon, label }, i) => (
              <Grid item xs={12} sm={6} md={4} key={label}>
                <AnimSection delay={i * 0.07}>
                  <motion.div whileHover={{ y: -4, scale: 1.02 }} transition={{ duration: 0.25 }}>
                    <Box sx={{
                      background: alpha(WHITE, 0.08),
                      backdropFilter: 'blur(10px)',
                      border: `1px solid ${alpha(WHITE, 0.15)}`,
                      borderRadius: 3, px: 3, py: 2.5,
                      display: 'flex', alignItems: 'center', gap: 2,
                      cursor: 'default',
                      transition: 'all 0.3s ease',
                      '&:hover': {
                        background: alpha(WHITE, 0.14),
                        borderColor: alpha(WHITE, 0.3),
                      },
                    }}>
                      <Box sx={{
                        width: 44, height: 44, borderRadius: 2,
                        background: alpha(WHITE, 0.15),
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        flexShrink: 0,
                      }}>
                        {React.cloneElement(icon, { sx: { color: WHITE, fontSize: '1.3rem' } })}
                      </Box>
                      <Typography sx={{ color: WHITE, fontWeight: 600, fontSize: '1.25rem' }}>
                        {label}
                      </Typography>
                    </Box>
                  </motion.div>
                </AnimSection>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* ── REGISTRATION ── */}
      <Box sx={{ py: { xs: 8, md: 11 }, background: WHITE }}>
        <Container maxWidth="lg">
          <AnimSection>
            <Box sx={{ textAlign: 'center', mb: { xs: 5, md: 7 } }}>
              <Typography sx={{
                color: BLUE, fontWeight: 700, fontSize: '0.78rem',
                letterSpacing: '0.22em', textTransform: 'uppercase', mb: 1.5,
              }}>
                Join RIUSS 2026
              </Typography>
              <Typography variant="h2" sx={{ color: DARK_BG, fontSize: { xs: '2rem', md: '3rem' }, mb: 2 }}>
                Registration
              </Typography>
              <Typography sx={{ color: '#666', maxWidth: 580, mx: 'auto', lineHeight: 1.8, fontSize: '1.25rem' }}>
                All attendees, including presenters, must complete registration by{' '}
                <Box component="span" sx={{ color: BLUE, fontWeight: 700 }}>November 02, 2026</Box>.
                The Registration Form must be duly filled and submitted.
              </Typography>
            </Box>
          </AnimSection>

          {/* Fee cards */}
          <Grid container spacing={4} justifyContent="center" sx={{ mb: 6 }}>
            {[
              { type: 'Local Attendees (Physical)', fee: 'LKR 750' },
              { type: 'International Attendees (Hybrid)', fee: 'USD 5' },
            ].map(({ type, fee }, i) => (
              <Grid item xs={12} sm={6} md={4} key={type}>
                <AnimSection delay={i * 0.15}>
                  <motion.div whileHover={{ y: -6 }} transition={{ duration: 0.25 }}>
                    <Box sx={{
                      borderRadius: 4, overflow: 'hidden',
                      boxShadow: `0 8px 32px ${alpha(BLUE, 0.12)}`,
                      border: `1.5px solid ${alpha(BLUE, 0.12)}`,
                      transition: 'all 0.3s ease',
                      '&:hover': { boxShadow: `0 20px 48px ${alpha(BLUE, 0.22)}`, borderColor: alpha(BLUE, 0.3) },
                    }}>
                      <Box sx={{
                        background: `linear-gradient(135deg, ${BLUE} 0%, ${BLUE_DARK} 100%)`,
                        px: 3, py: 2, textAlign: 'center',
                      }}>
                        <Typography sx={{ color: WHITE, fontWeight: 700, fontSize: '1.15rem' }}>
                          {type}
                        </Typography>
                      </Box>
                      <Box sx={{ px: 3, py: 4, textAlign: 'center', background: WHITE }}>
                        <Typography sx={{ fontWeight: 900, fontSize: '2.8rem', color: BLUE, lineHeight: 1 }}>
                          {fee}
                        </Typography>
                        <Typography sx={{ color: '#888', fontSize: '0.8rem', mt: 1 }}>
                          per person
                        </Typography>
                      </Box>
                    </Box>
                  </motion.div>
                </AnimSection>
              </Grid>
            ))}
          </Grid>

          {/* Note */}
          <AnimSection delay={0.2}>
            <Box sx={{
              background: alpha(BLUE, 0.05),
              border: `1px solid ${alpha(BLUE, 0.15)}`,
              borderRadius: 3, px: 3, py: 2.5, textAlign: 'center', mb: 6,
            }}>
              <Typography sx={{ color: '#555', fontSize: '1rem', lineHeight: 1.7 }}>
                <Box component="span" sx={{ fontWeight: 700, color: BLUE }}>Note: </Box>
                Please upload your payment slip/receipt to the registration form and bring it on the
                event day for verification at the registration desk.
              </Typography>
            </Box>
          </AnimSection>

          {/* Bank details */}
          <AnimSection delay={0.25}>
            <Box sx={{
              background: WHITE,
              border: `1.5px solid ${alpha(BLUE, 0.12)}`,
              borderRadius: 4, overflow: 'hidden',
              boxShadow: `0 4px 24px ${alpha(BLUE, 0.08)}`,
            }}>
              <Box sx={{
                background: `linear-gradient(135deg, ${BLUE} 0%, ${BLUE_DARK} 100%)`,
                px: 4, py: 2,
              }}>
                <Typography sx={{ color: WHITE, fontWeight: 700, fontSize: '1.25rem' }}>
                  Bank Details For Local Transactions
                </Typography>
              </Box>
              <Box sx={{ px: 4, py: 3 }}>
                {[
                  { label: 'Bank Name',            value: "People's Bank" },
                  { label: 'Branch Name',          value: 'Matara Uyanwatta' },
                  { label: 'Account No',           value: '032-1-001-2-0055581' },
                  { label: 'Beneficiary',          value: 'University of Ruhuna' },
                  { label: 'Address of Beneficiary', value: ' Project and Research account, University of Ruhuna' },
                  { label: 'Reference',            value: 'NIC No.' },
                ].map(({ label, value }, i, arr) => (
                  <Box key={label}>
                    <Box sx={{
                      display: 'flex', justifyContent: 'space-between',
                      alignItems: 'center', py: 1.8, flexWrap: 'wrap', gap: 1,
                    }}>
                      <Typography sx={{ color: '#555', fontWeight: 600, fontSize: '1.25rem' }}>
                        {label}
                      </Typography>
                      <Typography sx={{ color: DARK_BG, fontWeight: 700, fontSize: '1.25rem' }}>
                        {value}
                      </Typography>
                    </Box>
                    {i < arr.length - 1 && <Divider sx={{ borderColor: alpha(BLUE, 0.08) }} />}
                  </Box>
                ))}
              </Box>
            </Box>
          </AnimSection>
          <AnimSection delay={0.25}>
            <Box sx={{
              background: WHITE,
              border: `1.5px solid ${alpha(BLUE, 0.12)}`,
              borderRadius: 4, overflow: 'hidden',
              boxShadow: `0 4px 24px ${alpha(BLUE, 0.08)}`,
            }}>
              <Box sx={{
                background: `linear-gradient(135deg, ${BLUE} 0%, ${BLUE_DARK} 100%)`,
                px: 4, py: 2,
              }}>
                <Typography sx={{ color: WHITE, fontWeight: 700, fontSize: '1.25rem' }}>
                  Bank Details For USD Transactions
                </Typography>
              </Box>
              <Box sx={{ px: 4, py: 3 }}>
                {[
                  { label: 'Bank Name',            value: "People's Bank" },
                  { label: 'Branch Name',          value: 'Matara Uyanwatta' },
                  { label: 'Account No',           value: '032-4-021-4-2780602' },
                  { label: 'Beneficiary',          value: 'University of Ruhuna' },
                  { label: 'Address of Beneficiary', value: 'University of Ruhuna, Matara, Sri Lanka' },
                  { label: 'SWIFT code',            value: 'PSBKLKLX' },
                  { label: 'Reference',            value: 'NIC No.' },
                ].map(({ label, value }, i, arr) => (
                  <Box key={label}>
                    <Box sx={{
                      display: 'flex', justifyContent: 'space-between',
                      alignItems: 'center', py: 1.8, flexWrap: 'wrap', gap: 1,
                    }}>
                      <Typography sx={{ color: '#555', fontWeight: 600, fontSize: '1.25rem' }}>
                        {label}
                      </Typography>
                      <Typography sx={{ color: DARK_BG, fontWeight: 700, fontSize: '1.25rem' }}>
                        {value}
                      </Typography>
                    </Box>
                    {i < arr.length - 1 && <Divider sx={{ borderColor: alpha(BLUE, 0.08) }} />}
                  </Box>
                ))}
              </Box>
            </Box>
          </AnimSection>
        </Container>
      </Box>

      {/* ── INSTRUCTIONS ── */}
      <Box sx={{ py: { xs: 8, md: 11 }, background: '#f4f6fb' }}>
        <Container maxWidth="lg">
          <AnimSection>
            <Box sx={{ textAlign: 'center', mb: { xs: 5, md: 7 } }}>
              <Typography sx={{
                color: BLUE, fontWeight: 700, fontSize: '0.78rem',
                letterSpacing: '0.22em', textTransform: 'uppercase', mb: 1.5,
              }}>
                Guidelines
              </Typography>
              <Typography variant="h2" sx={{ color: DARK_BG, fontSize: { xs: '2rem', md: '3rem' } }}>
                Instructions
              </Typography>
            </Box>
          </AnimSection>

          <Grid container spacing={4}>
            {[
              {
                title: 'For Presenters',
                steps: [
                  'After receiving acceptance, create your camera-ready version using the template from the Downloads section.',
                  'After completing Step 1, fill the Camera Ready Submission Google Form.',
                  'Pay the registration fee to the bank (online transfer or direct deposit) using the details above.',
                ],
              },
              {
                title: 'For Participants',
                steps: [
                  'Pay the registration fee to the bank (online transfer or direct deposit). Both methods require a payment slip/receipt as confirmation.',
                ],
              },
            ].map(({ title, steps }, gi) => (
              <Grid item xs={12} md={6} key={title}>
                <AnimSection delay={gi * 0.15}>
                  <Box sx={{
                    background: WHITE,
                    border: `1.5px solid ${alpha(BLUE, 0.1)}`,
                    borderRadius: 4, p: 4,
                    boxShadow: `0 4px 20px ${alpha(BLUE, 0.07)}`,
                    height: '100%',
                  }}>
                    <Box sx={{
                      display: 'inline-flex', alignItems: 'center', gap: 1,
                      background: alpha(BLUE, 0.08), borderRadius: 50, px: 2, py: 0.6, mb: 3,
                    }}>
                      <Typography sx={{ color: BLUE, fontWeight: 700, fontSize: '1rem', letterSpacing: '0.05em' }}>
                        {title}
                      </Typography>
                    </Box>
                    <Stack spacing={2.5}>
                      {steps.map((step, i) => (
                        <Box key={i} sx={{ display: 'flex', gap: 2 }}>
                          <Box sx={{
                            minWidth: 26, height: 26, borderRadius: '50%',
                            background: BLUE, display: 'flex', alignItems: 'center',
                            justifyContent: 'center', flexShrink: 0, mt: '1px',
                          }}>
                            <Typography sx={{ color: WHITE, fontWeight: 800, fontSize: '0.9rem' }}>
                              {i + 1}
                            </Typography>
                          </Box>
                          <Typography sx={{ color: '#555', lineHeight: 1.75, fontSize: '1.25rem' }}>
                            {step}
                          </Typography>
                        </Box>
                      ))}
                    </Stack>
                  </Box>
                </AnimSection>
              </Grid>
            ))}
          </Grid>

          {/* Gift pack highlight */}
          <AnimSection delay={0.2}>
            <Box sx={{
              mt: 4,
              background: `linear-gradient(135deg, ${BLUE} 0%, ${BLUE_DARK} 100%)`,
              borderRadius: 4, p: { xs: 3, md: 4 }, textAlign: 'center',
            }}>
              <Typography sx={{ color: alpha(WHITE, 0.8), fontSize: '1rem', mb: 1 }}>
                All registered{' '}
                <Box component="span" sx={{ color: WHITE, fontWeight: 700 }}>participants</Box>
                {' '}and{' '}
                <Box component="span" sx={{ color: WHITE, fontWeight: 700 }}>presenters</Box>
                {' '}will receive a complimentary conference pack containing:
              </Typography>
              <Stack direction="row" spacing={2} justifyContent="center" flexWrap="wrap" sx={{ mb: 2 }}>
                {['Certificate'].map((item) => (
                  <Chip key={item} label={item} sx={{
                    background: alpha(WHITE, 0.15), color: WHITE,
                    fontWeight: 600, border: `1px solid ${alpha(WHITE, 0.25)}`,
                  }} />
                ))}
              </Stack>
              <Typography sx={{ color: WHITE, fontWeight: 700, fontSize: '1.05rem' }}>
                Each category will feature awards for the Best Oral & Poster Presenters
              </Typography>
            </Box>
          </AnimSection>
        </Container>
      </Box>

      {/* ── DOWNLOADS ── */}
      <Box sx={{
        py: { xs: 8, md: 11 },
        background: `linear-gradient(180deg, ${DARK_BG} 0%, ${BLUE_MID} 100%)`,
      }}>
        <Container maxWidth="lg">
          <AnimSection>
            <Box sx={{ textAlign: 'center', mb: { xs: 5, md: 7 } }}>
              <Typography sx={{
                color: BLUE_LIGHT, fontWeight: 700, fontSize: '0.78rem',
                letterSpacing: '0.22em', textTransform: 'uppercase', mb: 1.5,
              }}>
                Resources
              </Typography>
              <Typography variant="h2" sx={{ color: WHITE, fontSize: { xs: '2rem', md: '3rem' }, mb: 2 }}>
                Downloads
              </Typography>
              <Typography sx={{ color: alpha(WHITE, 0.6), fontSize: '1.25rem' }}>
                Access essential documents and resources below.
              </Typography>
            </Box>
          </AnimSection>

          <Grid container spacing={2}>
            {DOWNLOADS.map((item, i) => (
              <Grid item xs={12} sm={6} md={4} key={item.label}>
                <AnimSection delay={i * 0.05}>
                  <motion.div whileHover={{ y: -3 }} transition={{ duration: 0.2 }}>
                    <Box
                      component="a"
                      href={item.url ?? `${import.meta.env.BASE_URL}download_files/${item.file}`}
                      {...(item.url
                        ? { target: '_blank', rel: 'noopener noreferrer' }
                        : { download: true })}
                      sx={{
                        background: alpha(WHITE, 0.05),
                        textDecoration: 'none',
                        border: `1px solid ${alpha(WHITE, 0.1)}`,
                        borderRadius: 2.5, px: 3, py: 2,
                        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                        cursor: 'pointer',
                        transition: 'all 0.25s ease',
                        '&:hover': {
                          background: alpha(BLUE, 0.2),
                          borderColor: alpha(BLUE_LIGHT, 0.4),
                        },
                      }}>
                      <Typography sx={{ color: WHITE, fontWeight: 600, fontSize: '1.15rem' }}>
                        {item.label}
                      </Typography>
                      {item.url
                        ? <ArrowForwardIcon sx={{ color: BLUE_LIGHT, fontSize: '1.1rem', flexShrink: 0, ml: 1 }} />
                        : <DownloadIcon sx={{ color: BLUE_LIGHT, fontSize: '1.1rem', flexShrink: 0, ml: 1 }} />
                      }
                    </Box>
                  </motion.div>
                </AnimSection>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* ── CONTACT US ── */}
      <Box sx={{ py: { xs: 8, md: 11 }, background: WHITE }}>
        <Container maxWidth="md">
          <AnimSection>
            <Box sx={{ textAlign: 'center', mb: { xs: 5, md: 7 } }}>
              <Typography sx={{
                color: BLUE, fontWeight: 700, fontSize: '0.78rem',
                letterSpacing: '0.22em', textTransform: 'uppercase', mb: 1.5,
              }}>
                Get in Touch
              </Typography>
              <Typography variant="h2" sx={{ color: DARK_BG, fontSize: { xs: '2rem', md: '3rem' }, mb: 2 }}>
                Contact Us
              </Typography>
              <Typography sx={{ color: '#666', fontSize: '1.25rem' }}>
                Have questions or need assistance? Reach out to the RIUSS team.
              </Typography>
            </Box>
          </AnimSection>

          <Grid container spacing={3} justifyContent="center">
            {CONTACTS.map(({ name, phone }, i) => (
              <Grid item xs={12} sm={4} key={name}>
                <AnimSection delay={i * 0.1}>
                  <motion.div whileHover={{ y: -4 }} transition={{ duration: 0.25 }}>
                    <Box sx={{
                      border: `1.5px solid ${alpha(BLUE, 0.2)}`,
                      borderRadius: 3, px: 3, py: 3, textAlign: 'center',
                      boxShadow: `0 4px 20px ${alpha(BLUE, 0.07)}`,
                      transition: 'all 0.3s ease',
                      '&:hover': {
                        borderColor: BLUE,
                        boxShadow: `0 12px 36px ${alpha(BLUE, 0.18)}`,
                      },
                    }}>
                      <Box sx={{
                        width: 48, height: 48, borderRadius: '50%',
                        background: alpha(BLUE, 0.1),
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        mx: 'auto', mb: 2,
                      }}>
                        <PhoneIcon sx={{ color: BLUE, fontSize: '1.3rem' }} />
                      </Box>
                      <Typography sx={{ fontWeight: 700, fontSize: '1.15rem', color: DARK_BG, mb: 0.5 }}>
                        {name}
                      </Typography>
                      <Typography sx={{ color: BLUE, fontWeight: 600, fontSize: '1rem' }}>
                        {phone}
                      </Typography>
                    </Box>
                  </motion.div>
                </AnimSection>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* ── STAY CONNECTED ── */}
      <Box sx={{
        py: { xs: 8, md: 10 },
        background: `linear-gradient(135deg, ${PURPLE_BG} 0%, ${BLUE} 100%)`,
        textAlign: 'center',
      }}>
        <Container maxWidth="sm">
          <AnimSection>
            <Typography variant="h2" sx={{ color: WHITE, fontSize: { xs: '2rem', md: '2.8rem' }, mb: 2 }}>
              Stay Connected
            </Typography>
            <Typography sx={{ color: alpha(WHITE, 0.75), mb: 5, fontSize: '1.25rem', lineHeight: 1.75 }}>
              Receive timely updates and key information about the event.
            </Typography>
            <Stack direction="row" spacing={3} justifyContent="center">
              {[
                { icon: <FacebookIcon sx={{ fontSize: '1.6rem' }} />, label: 'Facebook', href: '#' },
                { icon: <LinkedInIcon sx={{ fontSize: '1.6rem' }} />, label: 'LinkedIn',  href: '#' },
              ].map(({ icon, label, href }) => (
                <motion.div key={label} whileHover={{ y: -4, scale: 1.05 }} transition={{ duration: 0.2 }}>
                  <Box
                    component="a"
                    href={href}
                    sx={{
                      display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 1,
                      textDecoration: 'none',
                    }}
                  >
                    <Box sx={{
                      width: 64, height: 64, borderRadius: '50%',
                      background: WHITE,
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      boxShadow: `0 8px 24px ${alpha('#000', 0.2)}`,
                      color: BLUE,
                    }}>
                      {icon}
                    </Box>
                    <Typography sx={{ color: WHITE, fontWeight: 600, fontSize: '0.88rem' }}>
                      {label}
                    </Typography>
                  </Box>
                </motion.div>
              ))}
            </Stack>
          </AnimSection>
        </Container>
      </Box>

      {/* ── CMT ACKNOWLEDGEMENT ── */}
      <Box sx={{ py: { xs: 5, md: 6 }, background: '#f4f6fb', textAlign: 'center' }}>
        <Container maxWidth="md">
          <AnimSection>
            <Typography sx={{ fontWeight: 700, color: DARK_BG, fontSize: '1rem', mb: 1.5 }}>
              CMT Acknowledgement
            </Typography>
            <Typography sx={{ color: '#191919', lineHeight: 1.85, fontSize: '1rem' }}>
              The Microsoft CMT service was used for managing the peer-reviewing process for this
              conference. This service was provided for free by Microsoft and they bore all expenses,
              including costs for Azure cloud services as well as for software development and support.
            </Typography>
          </AnimSection>
        </Container>
      </Box>

    </Box>
  );
}