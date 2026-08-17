import React, { useRef } from 'react';
import {
  Box, Container, Typography, Grid, Stack, alpha, Divider,
} from '@mui/material';
import { motion, useInView } from 'framer-motion';
import DownloadIcon from '@mui/icons-material/Download';
import OpenInNewIcon from '@mui/icons-material/OpenInNew';
import DescriptionIcon from '@mui/icons-material/Description';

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
// Assumption: these are the 4 downloads most relevant to registering.
// Swap file/label pairs below if you had different ones in mind.
const REGISTRATION_DOWNLOADS = [
  { label: 'Registration Form',              url: 'https://forms.gle/zSm9FL3nBhUHtPv5A' },
  { label: 'Author Declaration Form (Word)', file: 'Author_Declaration_Form.docx' },
  { label: 'Author Declaration Form (PDF)',  file: 'Author_Declaration_Form.pdf' },
  { label: 'Camera Ready Submission Form',   file: 'Camera_Ready_Submission_Form.pdf' },
];

const LOCAL_BANK_DETAILS = [
  { label: 'Bank Name',              value: "People's Bank" },
  { label: 'Branch Name',            value: 'Matara Uyanwatta' },
  { label: 'Account No',             value: '032-1-001-2-0055581' },
  { label: 'Beneficiary',            value: 'University of Ruhuna' },
  { label: 'Address of Beneficiary', value: 'Project and Research account, University of Ruhuna' },
  { label: 'Reference',              value: 'NIC No.' },
];

const USD_BANK_DETAILS = [
  { label: 'Bank Name',              value: "People's Bank" },
  { label: 'Branch Name',            value: 'Matara Uyanwatta' },
  { label: 'Account No',             value: '032-4-021-4-2780602' },
  { label: 'Beneficiary',            value: 'University of Ruhuna' },
  { label: 'Address of Beneficiary', value: 'University of Ruhuna, Matara, Sri Lanka' },
  { label: 'SWIFT code',             value: 'PSBKLKLX' },
  { label: 'Reference',              value: 'NIC No.' },
];

const FEE_TYPES = [
  { type: 'Local Attendees (Physical)', fee: 'LKR 750' },
  { type: 'International Attendees (Hybrid)', fee: 'USD 5' },
];

/* ═══════════════════════════════════════════════
   REGISTRATION PAGE
═══════════════════════════════════════════════ */
export default function Registration() {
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
              RIUSS 2026
            </Typography>
          </motion.div>
          <motion.div initial="hidden" animate="visible" variants={fadeUp} custom={0.25}>
            <Typography variant="h1" sx={{
              color: WHITE, fontSize: { xs: '2.8rem', md: '4.5rem' },
              fontWeight: 900, mb: 2, lineHeight: 1.05,
            }}>
              Registration
            </Typography>
          </motion.div>
          <motion.div initial="hidden" animate="visible" variants={fadeUp} custom={0.4}>
            <Typography sx={{
              color: alpha(WHITE, 0.7), fontSize: { xs: '1rem', md: '1.15rem' },
              maxWidth: 600, mx: 'auto', lineHeight: 1.75,
            }}>
              Secure your place at RIUSS 2026 — review the fees, complete payment,
              and download the forms you'll need.
            </Typography>
          </motion.div>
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
                Registration Fees
              </Typography>
              <Typography sx={{ color: '#666', maxWidth: 580, mx: 'auto', lineHeight: 1.8, fontSize: '1.25rem' }}>
                All attendees, including presenters, must complete registration by{' '}
                <Box component="span" sx={{ color: BLUE, fontWeight: 700 }}>November 02, 2026</Box>.
                The Registration Form must be duly filled and submitted.
              </Typography>
            </Box>
          </AnimSection>

          {/* Fee cards (left) + Downloads (right) */}
          <Grid container spacing={4} sx={{ mb: 6 }} alignItems="stretch">
            {/* Fee cards column */}
            <Grid item xs={12} md={7}>
              <Grid container spacing={4}>
                {FEE_TYPES.map(({ type, fee }, i) => (
                  <Grid item xs={12} sm={6} key={type}>
                    <AnimSection delay={i * 0.15}>
                      <motion.div whileHover={{ y: -6 }} transition={{ duration: 0.25 }}>
                        <Box sx={{
                          borderRadius: 4, overflow: 'hidden',
                          boxShadow: `0 8px 32px ${alpha(BLUE, 0.12)}`,
                          border: `1.5px solid ${alpha(BLUE, 0.12)}`,
                          transition: 'all 0.3s ease',
                          height: '100%',
                          '&:hover': { boxShadow: `0 20px 48px ${alpha(BLUE, 0.22)}`, borderColor: alpha(BLUE, 0.3) },
                        }}>
                          <Box sx={{
                            background: `linear-gradient(135deg, ${BLUE} 0%, ${BLUE_DARK} 100%)`,
                            px: 3, py: 2, textAlign: 'center',
                          }}>
                            <Typography sx={{ color: WHITE, fontWeight: 700, fontSize: '1rem' }}>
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

                {/* Note sits under the fee cards, still inside the left column */}
                <Grid item xs={12}>
                  <AnimSection delay={0.2}>
                    <Box sx={{
                      background: alpha(BLUE, 0.05),
                      border: `1px solid ${alpha(BLUE, 0.15)}`,
                      borderRadius: 3, px: 3, py: 2.5, textAlign: 'center',
                    }}>
                      <Typography sx={{ color: '#555', fontSize: '1rem', lineHeight: 1.7 }}>
                        <Box component="span" sx={{ fontWeight: 700, color: BLUE }}>Note: </Box>
                        Please upload your payment slip/receipt to the registration form and bring it on the
                        event day for verification at the registration desk.
                      </Typography>
                    </Box>
                  </AnimSection>
                </Grid>
              </Grid>
            </Grid>

            {/* Downloads column (right of fee cards, single column list) */}
            <Grid item xs={12} md={5}>
              <AnimSection delay={0.15}>
                <Box sx={{
                  background: `linear-gradient(180deg, ${DARK_BG} 0%, ${BLUE_MID} 100%)`,
                  borderRadius: 4,
                  border: `1px solid ${alpha(WHITE, 0.08)}`,
                  boxShadow: `0 8px 32px ${alpha(BLUE, 0.15)}`,
                  px: { xs: 3, md: 3.5 },
                  py: { xs: 3.5, md: 4 },
                  height: '100%',
                }}>
                  <Typography sx={{
                    color: BLUE_LIGHT, fontWeight: 700, fontSize: '0.75rem',
                    letterSpacing: '0.2em', textTransform: 'uppercase', mb: 1,
                  }}>
                    Registration Documents
                  </Typography>
                  <Typography sx={{ color: WHITE, fontWeight: 800, fontSize: '1.3rem', mb: 3 }}>
                    Downloads
                  </Typography>

                  <Stack spacing={1.5}>
                    {REGISTRATION_DOWNLOADS.map((item, i) => (
                      <AnimSection key={item.label} delay={0.05 * i}>
                        <motion.div whileHover={{ x: 4 }} transition={{ duration: 0.2 }}>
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
                              borderRadius: 2.5, px: 2.5, py: 1.8,
                              display: 'flex', alignItems: 'center', gap: 1.5,
                              cursor: 'pointer',
                              transition: 'all 0.25s ease',
                              '&:hover': {
                                background: alpha(BLUE, 0.2),
                                borderColor: alpha(BLUE_LIGHT, 0.4),
                              },
                            }}
                          >
                            <Box sx={{
                              width: 34, height: 34, borderRadius: 2, flexShrink: 0,
                              background: alpha(BLUE_LIGHT, 0.15),
                              display: 'flex', alignItems: 'center', justifyContent: 'center',
                            }}>
                              <DescriptionIcon sx={{ color: BLUE_LIGHT, fontSize: '1rem' }} />
                            </Box>
                            <Typography sx={{ color: WHITE, fontWeight: 600, fontSize: '1.15rem', flex: 1 }}>
                              {item.label}
                            </Typography>
                            {item.url
                              ? <OpenInNewIcon sx={{ color: BLUE_LIGHT, fontSize: '1.05rem', flexShrink: 0 }} />
                              : <DownloadIcon sx={{ color: BLUE_LIGHT, fontSize: '1.05rem', flexShrink: 0 }} />
                            }
                          </Box>
                        </motion.div>
                      </AnimSection>
                    ))}
                  </Stack>
                </Box>
              </AnimSection>
            </Grid>
          </Grid>

          {/* Bank details */}
          <AnimSection delay={0.25}>
            <Box sx={{
              background: WHITE,
              border: `1.5px solid ${alpha(BLUE, 0.12)}`,
              borderRadius: 4, overflow: 'hidden',
              boxShadow: `0 4px 24px ${alpha(BLUE, 0.08)}`,
              mb: 4,
            }}>
              <Box sx={{
                background: `linear-gradient(135deg, ${BLUE} 0%, ${BLUE_DARK} 100%)`,
                px: 4, py: 2,
              }}>
                <Typography sx={{ color: WHITE, fontWeight: 700, fontSize: '1rem' }}>
                  Bank Details For Local Transactions
                </Typography>
              </Box>
              <Box sx={{ px: 4, py: 3 }}>
                {LOCAL_BANK_DETAILS.map(({ label, value }, i, arr) => (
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

          <AnimSection delay={0.3}>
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
                <Typography sx={{ color: WHITE, fontWeight: 700, fontSize: '1rem' }}>
                  Bank Details For USD Transactions
                </Typography>
              </Box>
              <Box sx={{ px: 4, py: 3 }}>
                {USD_BANK_DETAILS.map(({ label, value }, i, arr) => (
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

    </Box>
  );
}