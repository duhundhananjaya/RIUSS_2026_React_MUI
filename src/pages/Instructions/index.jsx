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
        <BulletItem text="Each student may submit a maximum of two (02) abstracts as the primary author." />
        <BulletItem text="Co-authorship with postgraduate students or academic staff is permitted, provided the presenting author is an undergraduate." />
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
          link={{ label: 'CMT LINK', href: 'https://cmt3.research.microsoft.com' }}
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
        <BulletItem text="Extended abstracts should be a maximum of four (04) pages including figures, tables, and references." />
        <BulletItem text="Use the provided Extended Abstract Template available in the Downloads section." />
        <BulletItem text="Font: Times New Roman, 12pt for body text, single column format." />
        <BulletItem text="All figures and tables must be clearly labeled and referenced within the text." />
        <BulletItem text="References should follow the APA 7th edition format." />
        <BulletItem text="Plagiarism must be below 20% as checked by approved software." />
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
        <BulletItem text="Each oral presentation is allocated 12 minutes: 10 minutes for the presentation and 2 minutes for Q&A." />
        <BulletItem text="Presentations must be in Microsoft PowerPoint (.pptx) format." />
        <BulletItem text="Slides must be submitted to the organizing committee 48 hours before the event." />
        <BulletItem text="Presenters must be present at least 15 minutes before their scheduled session." />

        <Divider sx={{ my: 2, borderColor: alpha(BLUE, 0.1) }} />

        <Typography sx={{ fontWeight: 700, color: DARK_BG, fontSize: '0.9rem', mb: 1.5 }}>
          Poster Presentations
        </Typography>
        <BulletItem text="Poster size: A0 (841 × 1189 mm), portrait orientation." />
        <BulletItem text="Posters must be printed and brought to the venue on the day of the symposium." />
        <BulletItem text="A 3-minute lightning talk may be required during the poster session." />
        <BulletItem text="Posters will be evaluated by a panel of judges throughout the session." />
      </Stack>
    ),
  },
  {
    title: 'Registration',
    content: (
      <Stack>
        <BulletItem text="All presenters and participants must complete registration before November 04, 2026." />
        <BulletItem text="Registration Fee — Local Attendees: LKR 750 | International Attendees: USD 5." />
        <BulletItem text="Payment must be made via bank transfer or direct deposit to the University of Ruhuna account." />
        <BulletItem text="Upload your payment slip/receipt to the registration form and bring it on the event day for verification." />
        <BulletItem
          text="All registered participants and presenters will receive a complimentary conference pack & Certificate."
          highlight
        />
      </Stack>
    ),
  },
  {
    title: 'Submissions',
    content: (
      <Stack>
        <BulletItem text="All submissions must be made through the Microsoft CMT system." />
        <BulletItem text="Create a free account at cmt3.research.microsoft.com before submitting." />
        <BulletItem text="Ensure your abstract follows the provided template before submission." />
        <BulletItem text="The submission portal opens July 31, 2026 and closes September 10, 2026." />
        <BulletItem text="Late submissions will not be accepted under any circumstances." />
        <BulletItem
          text="Authors will be notified of acceptance by October 25, 2026."
          highlight
        />
      </Stack>
    ),
  },
];

const DOWNLOADS = [
  { label: 'Download Author Instructions', file: 'Author_Instruction.pdf' },
  { label: 'Download Author Instructions', file: 'Author_Instructions.pdf' },
  { label: 'Download Abstract Template',   file: 'Abstract_Template.docx' },
  { label: 'Download CMT Instructions',    file: 'CMT_Instructions.pdf' },
];

const CONTACTS = [
  { name: 'Dr .E.J.K.P. Nandani ', phone: '+94 (71) 570 7250' },
  { name: 'Mr. Buddhika', phone: '+94 (76) 555 0915' },
  { name: 'Ms. Oshini',  phone: '+94 (76) 306 7186', email: 'oshinimeshadi2001@gmail.com' },
  { name: 'Ms. Bhawanthi',  phone: '+94 (77) 811 0785', email: 'bhawanthithambugala2000@gmail.com' },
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
                href="https://cmt3.research.microsoft.com"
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