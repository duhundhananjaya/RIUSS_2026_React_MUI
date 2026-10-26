import React, { useState, useRef } from 'react';
import {
  Box, Container, Typography, Button, Grid, Stack, alpha, Divider,
} from '@mui/material';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import DownloadIcon from '@mui/icons-material/Download';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';
import PhoneIcon from '@mui/icons-material/Phone';
import EmailIcon from '@mui/icons-material/Email';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';

import { BLUE, BLUE_DARK, BLUE_LIGHT, BLUE_MID, WHITE, DARK_BG, PURPLE_BG } from '../../theme/theme.js';

/* ── Animations ── */
const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  visible: (d = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.4, 0, 0.2, 1], delay: d } }),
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

/* ── Accordion ── */
function AccordionItem({ title, children, defaultOpen = false, index = 0 }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <AnimSection delay={index * 0.07}>
      <Box
        sx={{
          background: WHITE,
          border: `1.5px solid ${open ? alpha(BLUE, 0.35) : alpha(BLUE, 0.1)}`,
          borderRadius: 3,
          overflow: 'hidden',
          boxShadow: open ? `0 8px 32px ${alpha(BLUE, 0.12)}` : `0 2px 12px ${alpha(BLUE, 0.05)}`,
          transition: 'all 0.3s ease',
          mb: 2,
        }}
      >
        {/* Header */}
        <Box
          onClick={() => setOpen((o) => !o)}
          sx={{
            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            px: 3.5, py: 2.5, cursor: 'pointer',
            background: open
              ? `linear-gradient(135deg, ${alpha(BLUE, 0.06)}, ${alpha(BLUE, 0.02)})`
              : 'transparent',
            transition: 'background 0.3s ease',
            '&:hover': { background: alpha(BLUE, 0.04) },
          }}
        >
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <Box sx={{
              width: 32, height: 32, borderRadius: 2,
              background: open ? BLUE : alpha(BLUE, 0.1),
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              transition: 'all 0.3s ease', flexShrink: 0,
            }}>
              <Typography sx={{ color: open ? WHITE : BLUE, fontWeight: 800, fontSize: '0.75rem' }}>
                {String(index + 1).padStart(2, '0')}
              </Typography>
            </Box>
            <Typography sx={{ fontWeight: 700, fontSize: '1.25rem', color: DARK_BG }}>
              {title}
            </Typography>
          </Box>
          <motion.div animate={{ rotate: open ? 180 : 0 }} transition={{ duration: 0.3 }}>
            <ExpandMoreIcon sx={{ color: open ? BLUE : '#999', fontSize: '1.4rem' }} />
          </motion.div>
        </Box>

        {/* Content */}
        <AnimatePresence initial={false}>
          {open && (
            <motion.div
              key="content"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.35, ease: [0.4, 0, 0.2, 1] }}
              style={{ overflow: 'hidden' }}
            >
              <Divider sx={{ borderColor: alpha(BLUE, 0.1) }} />
              <Box sx={{ px: 3.5, py: 3 }}>
                {children}
              </Box>
            </motion.div>
          )}
        </AnimatePresence>
      </Box>
    </AnimSection>
  );
}

/* ── Bullet item ── */
function BulletItem({ text, highlight = false, link = null }) {
  return (
    <Box sx={{ display: 'flex', gap: 1.5, alignItems: 'flex-start', mb: 1.8 }}>
      <CheckCircleOutlineIcon sx={{ color: BLUE, fontSize: '1.1rem', mt: '2px', flexShrink: 0 }} />
      <Typography sx={{
        color: highlight ? BLUE : '#555',
        fontWeight: highlight ? 700 : 400,
        fontSize: '1.25rem', lineHeight: 1.75,
      }}>
        {link ? (
          <>
            {text.split(link.label)[0]}
            <Box
              component="a"
              href={link.href}
              target="_blank"
              sx={{ color: BLUE, fontWeight: 700, textDecoration: 'underline', textUnderlineOffset: 3 }}
            >
              {link.label}
            </Box>
            {text.split(link.label)[1]}
          </>
        ) : text}
      </Typography>
    </Box>
  );
}

/* ── Data ── */
const ACCORDION_SECTIONS = [
  {
    title: 'Eligibility',
    content: (
      <Stack>
        <BulletItem text="Open to all undergraduate students currently enrolled in a recognized university or higher education institution." />
        <BulletItem text="Students from all scientific disciplines are welcome to submit research abstracts." />
        <BulletItem text="International undergraduate students are encouraged to participate." />
      </Stack>
    ),
  },
  {
    title: 'Abstract Guidelines',
    defaultOpen: true,
    content: (
      <Stack>
        <BulletItem text="Abstract & extended abstract should be submitted in two separate files." />
        <BulletItem
          text="Abstracts & Extended Abstracts should be submitted at CMT LINK (Author must have an account in Microsoft CMT for the online submission)."
          link={{ label: 'CMT LINK', href: 'https://cmt3.research.microsoft.com/RIUSS2026' }}
        />
        <BulletItem text="The completed Author Declaration Form must be emailed to riuss2026@sci.ruh.ac.lk — do not upload this form to the CMT. The review process will begin only after the form is received via email." />
        <BulletItem text="Maximum number of text pages in the Extended Abstract should be four (04) pages with one column." />
        <BulletItem
          text="Authors are requested to secure the consent of their supervisor prior to abstract submission."
          highlight
        />
        <Box sx={{
          mt: 2, p: 2, background: alpha(BLUE, 0.06),
          border: `1px solid ${alpha(BLUE, 0.2)}`, borderRadius: 2,
        }}>
          <Typography sx={{ color: BLUE, fontSize: '0.88rem', fontWeight: 600 }}>
            For more details, download the Author Instructions and CMT Instructions documents from the Downloads section below.
          </Typography>
        </Box>
      </Stack>
    ),
  },
  {
    title: 'Extended Abstract Guidelines',
    content: (
      <Stack>
        <Typography sx={{ color: '#555', fontSize: '1.25rem', lineHeight: 1.75, mb: 1.8 }}>
          Following sections should be included in the EXTENDED ABSTRACT:
        </Typography>
        <BulletItem text="Title (Font: Times New Roman, 14, bold)" />
        <BulletItem text="Abstract" />
        <BulletItem text="Introduction (Font: Times New Roman, 12, line spacing 1.5)" />
        <BulletItem text="Materials & Methods (Font: Times New Roman, 12, line spacing 1.5)" />
        <BulletItem text="Results and Discussion (Font: Times New Roman, 12, line spacing 1.5)" />
        <BulletItem text="Conclusions (as applicable): (Font: Times New Roman, 12, line spacing 1.5)" />
        <BulletItem text="References: Maximum of 8 citations (Font: Times New Roman, 12, line spacing 1.5)" />
        <Box sx={{
          mt: 2, p: 2, background: alpha(BLUE, 0.06),
          border: `1px solid ${alpha(BLUE, 0.2)}`, borderRadius: 2,
        }}>
          <Typography sx={{ color: BLUE, fontSize: '0.88rem', fontWeight: 700 }}>
            For more details download the author instructions document from the bottom of the page.
          </Typography>
        </Box>
      </Stack>
    ),
  },
  {
    title: 'Guidelines for Oral and Poster Presentations',
    content: (
      <Stack>
        <Typography sx={{ fontWeight: 700, color: DARK_BG, fontSize: '0.9rem', mb: 1.5 }}>
          Oral Presentations
        </Typography>
        <BulletItem text="Presenters are required to be physically present for their oral presentations." />
        <BulletItem text="Each session includes a 10-minute presentation followed by a 5-minute Q&A session." />

        <Divider sx={{ my: 2, borderColor: alpha(BLUE, 0.1) }} />

        <Typography sx={{ fontWeight: 700, color: DARK_BG, fontSize: '0.9rem', mb: 1.5 }}>
          Poster Presentation
        </Typography>
        <BulletItem text="Posters must be digitally printed with dimensions of 27 inches (width) x 40 inches (height) and should be in portrait orientation." />
        <BulletItem text="The reference number assigned by RIUSS must be displayed at the top-left corner of the poster." />
        <BulletItem text="The heading should clearly present the title, author(s), and affiliation(s) as stated in the accepted abstract." />
        <BulletItem text="The poster must include the following sections:Abstract, Introduction, Methodology, Results, Discussion/Conclusion, and References." />
        <BulletItem text="Each section should have a clear title to allow easy navigation for viewers." />
        <BulletItem text="Ensure the text is large enough to be read from a distance of 1 to 1.5 meters. Font sizes must be appropriate, and graphics should be enlarged as needed. If the text or visuals are unclear from the specified distance, it will be considered the author's responsibility." />
        <BulletItem text="Use enlarged figures, graphs, or photographs to effectively present results. Avoid excessive use of tables, as they are less engaging for viewers." />
        <BulletItem text="Each figure, graph, or diagram must include a detailed, explanatory title." />
        <BulletItem text="Posters should be designed to be self-explanatory, enabling viewers to understand the content with minimal verbal explanation." />
      </Stack>
    ),
  },
  {
    title: 'Registration',
    content: (
      <Stack>
        <Typography sx={{ color: '#555', fontSize: '1.25rem', lineHeight: 1.75, mb: 1.8 }}>
          Upon acceptance, participants should submit a duly completed Registration Form, Author Declaration Form (Camera Ready Submission), and Bank Receipt to confirm the payment of requested Registration Fees. (Bank details will be sent later).
        </Typography>
        <BulletItem text="Deadline for registration: September 10, 2026" />
        <BulletItem text="Certification of the supervisor is a must in the author declaration form." />
        <BulletItem text="Registration Fee" />
        <Box sx={{ pl: 5, mt: -1 }}>
          <BulletItem text="LKR 750.00 per participant (Local)" />
          <BulletItem text="USD 5.00 per participant (International)" />
        </Box>
      </Stack>
    ),
  },
  {
    title: 'Submissions',
    content: (
      <Stack>
        <BulletItem text="All paper submissions are through the online via Microsoft Conference Management Toolkit (CMT) system." />
        <BulletItem text="Download the instructions in the bottom of the page." />
      </Stack>
    ),
  },
];

const DOWNLOADS = [
  { label: 'Download Author Instructions', file: 'Author_instruction_RIUSS2026.pdf' },
  { label: 'Download Abstract Template',   file: 'Abstract_Template.docx' },
  { label: 'Download CMT Instructions',    file: 'CMT_Instructions.pdf' },
  { label: 'Camera Ready Template',    file: 'Camera_Ready_Template.docx' },
];

const CONTACTS = [
  { name: 'Dr .E.J.K.P. Nandani ', phone: '+94 (71) 570 7250' },
  { name: 'Mr. Buddhika', phone: '+94 (76) 555 0915' },
  { name: 'Ms. Oshini',  phone: '+94 (76) 306 7186', email: 'oshinimeshadi2001@gmail.com' },
  { name: 'Ms. Bhawani',  phone: '+94 (77) 811 0785', email: 'bhawanthithambugala2000@gmail.com' },
];

/* ═══════════════════════════════════════════════
   INSTRUCTIONS PAGE
═══════════════════════════════════════════════ */
export default function Instructions() {
  return (
    <Box>

    {/* ── HERO ── */}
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
            Author Instructions
        </Typography>
        </motion.div>
        <motion.div initial="hidden" animate="visible" variants={fadeUp} custom={0.4}>
        <Typography sx={{
            color: alpha(WHITE, 0.7), fontSize: { xs: '1rem', md: '1.15rem' },
            maxWidth: 600, mx: 'auto', lineHeight: 1.75,
        }}>
            Everything you need to know to prepare and submit your research for RIUSS 2026.
        </Typography>
        </motion.div>
    </Container>
    </Box>

      {/* ── ACCORDION SECTIONS ── */}
      <Box sx={{ py: { xs: 8, md: 12 }, background: '#f4f6fb' }}>
        <Container maxWidth="md">
          <AnimSection>
            <Box sx={{ textAlign: 'center', mb: { xs: 5, md: 7 } }}>
              <Typography sx={{
                color: BLUE, fontWeight: 700, fontSize: '0.78rem',
                letterSpacing: '0.22em', textTransform: 'uppercase', mb: 1.5,
              }}>
                Guidelines
              </Typography>
              <Typography variant="h2" sx={{ color: DARK_BG, fontSize: { xs: '2rem', md: '3rem' } }}>
                Submission Guidelines
              </Typography>
            </Box>
          </AnimSection>

          {ACCORDION_SECTIONS.map(({ title, content, defaultOpen }, i) => (
            <AccordionItem key={title} title={title} defaultOpen={defaultOpen} index={i}>
              {content}
            </AccordionItem>
          ))}
        </Container>
      </Box>

      {/* ── DOWNLOADS ── */}
      <Box sx={{
        py: { xs: 8, md: 10 },
        background: `linear-gradient(135deg, ${DARK_BG} 0%, ${BLUE_MID} 100%)`,
      }}>
        <Container maxWidth="md">
          <AnimSection>
            <Box sx={{ textAlign: 'center', mb: { xs: 5, md: 7 } }}>
              <Typography sx={{
                color: BLUE_LIGHT, fontWeight: 700, fontSize: '0.78rem',
                letterSpacing: '0.22em', textTransform: 'uppercase', mb: 1.5,
              }}>
                Resources
              </Typography>
              <Typography variant="h2" sx={{ color: WHITE, fontSize: { xs: '2rem', md: '3rem' } }}>
                Downloads
              </Typography>
            </Box>
          </AnimSection>

          <Stack spacing={2}>
            {DOWNLOADS.map(({ label, file }, i) => (
              <AnimSection key={label} delay={i * 0.1}>
                <motion.div whileHover={{ x: 6 }} transition={{ duration: 0.2 }}>
                  <Box
                    component="a"
                    href={`${import.meta.env.BASE_URL}download_files/${file}`}
                    download
                    sx={{
                      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                      px: 4, py: 2.5,
                      background: alpha(WHITE, 0.06),
                      border: `1.5px solid ${alpha(WHITE, 0.12)}`,
                      borderRadius: 3,
                      textDecoration: 'none',
                      transition: 'all 0.3s ease',
                      '&:hover': {
                        background: alpha(BLUE, 0.25),
                        borderColor: alpha(BLUE_LIGHT, 0.5),
                        boxShadow: `0 8px 28px ${alpha(BLUE, 0.3)}`,
                      },
                    }}
                  >
                    <Typography sx={{ color: WHITE, fontWeight: 700, fontSize: '1.15rem' }}>
                      {label}
                    </Typography>
                    <Box sx={{
                      width: 40, height: 40, borderRadius: '50%',
                      background: alpha(WHITE, 0.1),
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      flexShrink: 0,
                    }}>
                      <DownloadIcon sx={{ color: BLUE_LIGHT, fontSize: '1.2rem' }} />
                    </Box>
                  </Box>
                </motion.div>
              </AnimSection>
            ))}
          </Stack>
        </Container>
      </Box>

      {/* ── CONTACT ── */}
      <Box sx={{ py: { xs: 8, md: 10 }, background: WHITE }}>
        <Container maxWidth="md">
          <AnimSection>
            <Box sx={{ textAlign: 'center', mb: { xs: 5, md: 7 } }}>
              <Typography sx={{
                color: BLUE, fontWeight: 700, fontSize: '0.78rem',
                letterSpacing: '0.22em', textTransform: 'uppercase', mb: 1.5,
              }}>
                Need Help?
              </Typography>
              <Typography variant="h2" sx={{ color: DARK_BG, fontSize: { xs: '2rem', md: '3rem' }, mb: 2 }}>
                Contact Information
              </Typography>
              <Typography sx={{ color: '#666', fontSize: '0.97rem' }}>
                Have questions about the instructions? Reach out to the RIUSS team.
              </Typography>
            </Box>
          </AnimSection>

          <Grid container spacing={3} justifyContent="center">
            {CONTACTS.map(({ name, phone, email }, i) => (
              <Grid item xs={12} sm={6} key={name}>
                <AnimSection delay={i * 0.12}>
                  <motion.div whileHover={{ y: -5 }} transition={{ duration: 0.25 }}>
                    <Box sx={{
                      border: `1.5px solid ${alpha(BLUE, 0.15)}`,
                      borderRadius: 4, p: 4, textAlign: 'center',
                      boxShadow: `0 4px 20px ${alpha(BLUE, 0.07)}`,
                      transition: 'all 0.3s ease',
                      '&:hover': {
                        borderColor: BLUE,
                        boxShadow: `0 16px 40px ${alpha(BLUE, 0.18)}`,
                      },
                    }}>
                      <Box sx={{
                        width: 56, height: 56, borderRadius: '50%',
                        background: `linear-gradient(135deg, ${BLUE} 0%, ${BLUE_DARK} 100%)`,
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        mx: 'auto', mb: 2,
                      }}>
                        <PhoneIcon sx={{ color: WHITE, fontSize: '1.4rem' }} />
                      </Box>
                      <Typography sx={{ fontWeight: 800, fontSize: '1.15rem', color: DARK_BG, mb: 1 }}>
                        {name}
                      </Typography>
                      <Typography sx={{ color: BLUE, fontWeight: 600, fontSize: '1rem', mb: 0.5 }}>
                        {phone}
                      </Typography>
                      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 0.5 }}>
                        <EmailIcon sx={{ color: '#999', fontSize: '0.9rem' }} />
                        <Typography sx={{ color: '#888', fontSize: '0.82rem' }}>
                          {email}
                        </Typography>
                      </Box>
                    </Box>
                  </motion.div>
                </AnimSection>
              </Grid>
            ))}
          </Grid>

          {/* CTA */}
          <AnimSection delay={0.2}>
            <Box sx={{ textAlign: 'center', mt: 6 }}>
              <Button
                endIcon={<ArrowForwardIcon />}
                href="https://cmt3.research.microsoft.com/RIUSS2026"
                target="_blank"
                sx={{
                  background: BLUE, color: WHITE, borderRadius: 50,
                  px: 5, py: 1.6, fontWeight: 700, fontSize: '1rem',
                  boxShadow: `0 8px 28px ${alpha(BLUE, 0.35)}`,
                  '&:hover': { background: BLUE_DARK, transform: 'translateY(-2px)' },
                  transition: 'all 0.3s ease',
                }}
              >
                Submit via CMT Portal
              </Button>
            </Box>
          </AnimSection>
        </Container>
      </Box>

    </Box>
  );
}