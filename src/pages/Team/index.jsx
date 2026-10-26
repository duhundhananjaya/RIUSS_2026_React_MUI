import React, { useRef } from 'react';
import {
  Box, Container, Typography, Grid, Chip, Stack, alpha,
} from '@mui/material';
import { motion, useInView } from 'framer-motion';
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

/* ── Team Card (light sections) ── */
function TeamCard({ name, role, department, img, delay = 0, featured = false }) {
  return (
    <AnimSection delay={delay}>
      <motion.div whileHover={{ y: -6 }} transition={{ duration: 0.25 }}>
        <Box sx={{
          background: WHITE,
          border: `1.5px solid ${alpha(BLUE, 0.1)}`,
          borderRadius: 4,
          overflow: 'hidden',
          boxShadow: `0 4px 20px ${alpha(BLUE, 0.07)}`,
          transition: 'all 0.3s ease',
          height: '100%',
          '&:hover': {
            borderColor: alpha(BLUE, 0.35),
            boxShadow: `0 20px 48px ${alpha(BLUE, 0.18)}`,
          },
        }}>
          {/* Top color bar */}
          <Box sx={{
            height: 5,
            background: `linear-gradient(90deg, ${BLUE} 0%, ${BLUE_LIGHT} 100%)`,
          }} />

          <Box sx={{ p: featured ? 3.5 : 3, textAlign: 'center' }}>
            {/* Avatar */}
            <Box sx={{
              width: { xs: 80, sm: 160 },
              height: { xs: 80, sm: 160 },
              borderRadius: '50%',
              mx: 'auto',
              mb: 2,
              border: `3px solid ${alpha(BLUE, 0.2)}`,
              boxShadow: `0 4px 20px ${alpha(BLUE, 0.15)}`,
              overflow: 'hidden',
              transition: 'border-color 0.3s ease',
              '&:hover': { borderColor: BLUE },
            }}>
              <Box
                component="img"
                src={img}
                alt={name}
                sx={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top' }}
              />
            </Box>

            {/* Name */}
            <Typography sx={{
              fontWeight: 700,
              fontSize: featured ? '1.15rem' : '1.15rem',
              color: DARK_BG, mb: 0.5, lineHeight: 1.3,
            }}>
              {name}
            </Typography>

            {/* Role badge */}
            <Box sx={{
              display: 'inline-block',
              background: alpha(BLUE, 0.08),
              border: `1px solid ${alpha(BLUE, 0.2)}`,
              borderRadius: 50, px: 1.8, py: 0.4, mb: 0.8,
            }}>
              <Typography sx={{ color: BLUE, fontWeight: 700, fontSize: '0.85rem', letterSpacing: '0.05em' }}>
                {role}
              </Typography>
            </Box>

            {/* Department */}
            {department && (
              <Typography sx={{ color: '#888', fontSize: '0.78rem', lineHeight: 1.5 }}>
                {department}
              </Typography>
            )}
          </Box>
        </Box>
      </motion.div>
    </AnimSection>
  );
}

/* ── Dark Person Card (dark sections: Advisory Board) ── */
function DarkPersonCard({ name, subtitle, img, delay = 0 }) {
  return (
    <AnimSection delay={delay}>
      <motion.div whileHover={{ y: -6 }} transition={{ duration: 0.25 }}>
        <Box sx={{
          background: alpha(WHITE, 0.05),
          border: `1.5px solid ${alpha(WHITE, 0.1)}`,
          borderRadius: 4, p: 3, textAlign: 'center',
          transition: 'all 0.3s ease',
          height: '100%',
          '&:hover': {
            background: alpha(WHITE, 0.09),
            borderColor: alpha(BLUE_LIGHT, 0.4),
            boxShadow: `0 16px 40px ${alpha(BLUE, 0.35)}`,
          },
        }}>
          <Box sx={{
            width: { xs: 80, sm: 160 }, height: { xs: 80, sm: 160 }, borderRadius: '50%', mx: 'auto', mb: 2,
            border: `3px solid ${alpha(BLUE_LIGHT, 0.4)}`,
            overflow: 'hidden',
          }}>
            <Box component="img" src={img} alt={name}
              sx={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top' }} />
          </Box>
          <Typography sx={{ fontWeight: 700, fontSize: '1.15rem', color: WHITE, mb: 0.5, lineHeight: 1.3 }}>
            {name}
          </Typography>
          {subtitle && (
            <Typography sx={{ color: BLUE_LIGHT, fontSize: '0.8rem', fontWeight: 600 }}>
              {subtitle}
            </Typography>
          )}
        </Box>
      </motion.div>
    </AnimSection>
  );
}

/* ── Section Header ── */
function SectionHeader({ overline, title, subtitle, light = false }) {
  return (
    <AnimSection>
      <Box sx={{ textAlign: 'center', mb: { xs: 5, md: 7 } }}>
        <Typography sx={{
          color: light ? BLUE_LIGHT : BLUE,
          fontWeight: 700, fontSize: '1rem',
          letterSpacing: '0.22em', textTransform: 'uppercase', mb: 1.5,
        }}>
          {overline}
        </Typography>
        <Typography variant="h2" sx={{
          color: light ? WHITE : DARK_BG,
          fontSize: { xs: '2rem', md: '3rem' }, mb: subtitle ? 2 : 0,
        }}>
          {title}
        </Typography>
        {subtitle && (
          <Typography sx={{
            color: light ? alpha(WHITE, 0.65) : '#777',
            fontSize: '0.97rem', maxWidth: 560, mx: 'auto',
          }}>
            {subtitle}
          </Typography>
        )}
      </Box>
    </AnimSection>
  );
}

/* ── Sub-section label (for tiers within a section) ── */
function SubHeader({ label, light = false }) {
  const lineColor = light ? alpha(WHITE, 0.3) : alpha(BLUE, 0.25);
  return (
    <AnimSection>
      <Stack direction="row" alignItems="center" justifyContent="center" spacing={2} sx={{ mb: 3 }}>
        <Box sx={{ flex: 1, maxWidth: 80, height: '1px', background: lineColor }} />
        <Typography sx={{
          color: light ? BLUE_LIGHT : BLUE, fontWeight: 700, fontSize: '1rem',
          letterSpacing: '0.15em', textTransform: 'uppercase',
          whiteSpace: 'nowrap',
        }}>
          {label}
        </Typography>
        <Box sx={{ flex: 1, maxWidth: 80, height: '1px', background: lineColor }} />
      </Stack>
    </AnimSection>
  );
}

/* ── Data ──────────────────────────────────────
   Team Members tiers: Chairperson, Treasurer, President, Secretary,
   Media Coordinator. Committee Members have been moved to the
   Advisory Board section below. */
const CHAIRPERSON = [
  { name: 'Dr. E. J. K. P. Nandani', role: 'Chairperson', department: '', img: `${import.meta.env.BASE_URL}images/advisory/E. J. K. P. Nandani (Dr.).png` }
];

// Assumption: both people currently tagged "Secretary" are kept here —
// trim this array to one if you only want a single Secretary card.
const TREASURER = [
  { name: 'Dr. H. M. V. Udayantha',     role: 'Senior Treasurer', department: '', img: `${import.meta.env.BASE_URL}images/advisory/H. M. V. Udayantha (Dr.).jpg`},
  { name: 'M. A. F. Amha Junior',                 role: 'Junior Treasurer',    department: '',  img: `${import.meta.env.BASE_URL}images/committee_members/M.A.F.Amha Junior tressurer.jpg`},
];

const PRESIDENT = [
  { name: 'H. W. Buddhi Induranga',               role: 'President',           department: '',  img: `${import.meta.env.BASE_URL}images/committee_members/President  H.W.Buddhi Induranga.jpg`}, 
  { name: 'K. Dinithi Jayarangi',                 role: 'Vice President',      department: '',  img: `${import.meta.env.BASE_URL}images/committee_members/K.Dinithi Jayarangi Vice President.jpg`},
];

const SECRETARY = [
  { name: 'M. D. K. Oshini Nimeshadi',           role: 'Secretary',           department: '',  img: `${import.meta.env.BASE_URL}images/committee_members/M.D.K.Oshini Nimeshadhi Secretary.jpg`},
  { name: 'L. T. B. S. Thambugala',               role: 'Secretary',           department: '',  img: `${import.meta.env.BASE_URL}images/committee_members/L.T.B.S. Thambugala Secretary.jpeg`},
];

const MEDIA_COORDINATOR = [
  { name: 'K. R. T. Uthsara',                     role: 'Media Co-ordinator',  department: '',  img: `${import.meta.env.BASE_URL}images/committee_members/K.R.T.Uthsara media_coordinator.jpg`},
];

const CMT_COORDINATOR = [
  { name: 'Dr. W.G. Dilan Chathuranga',                     role: 'CMT Co-ordinator',  department: '',  img: `${import.meta.env.BASE_URL}images/committee_members/Dr. W.G. Dilan Chathuranga.jpg`},
];

const COMMITTEE = [
  { name: 'I. D. Dasun Sandaruwan Weerawardhana', role: 'Junior Co-ordinator', department: '',  img: `${import.meta.env.BASE_URL}images/committee_members/I.D.Dasun Sandaruwan Weerawardhana Junior Coordinator (L3-Bio).jpg`},
  { name: 'K. L. S. A. Amarasekara',              role: 'Junior Co-ordinator', department: '',  img: `${import.meta.env.BASE_URL}images/committee_members/K.L.S.A.Amarasekara Junior Coordinator .jpeg`},
  { name: 'J. A. N. L. D Jayakody',               role: 'Committee Member',    department: '',  img: `${import.meta.env.BASE_URL}images/committee_members/J.A.N.L.D Jayakody Committee member(L3 physical science ).jpg`},
  { name: 'L. A. A. I. De Silva',                 role: 'Committee Member',    department: '',  img: `${import.meta.env.BASE_URL}images/committee_members/L.A.A.I.De Silva Committee member (L2 physical science ).jpeg`},
  { name: 'M. D. S. Muthunayaka',                 role: 'Committee Member',    department: '',  img: `${import.meta.env.BASE_URL}images/committee_members/M.D.S.Muthunayaka Committee member (L1 - physical science).jpg`},
  { name: 'O. H. V. I. Ranahansa',                role: 'Committee Member',    department: '',  img: `${import.meta.env.BASE_URL}images/committee_members/O.H.V.I.Ranahansa Committee member (L3-Bio).jpg`},
  { name: 'H. K. K. Ranaweera',                   role: 'Committee Member',    department: '',  img: `${import.meta.env.BASE_URL}images/committee_members/H.K.K.Ranaweera Committee members Bio. Sci. Level I).jpeg`},
  { name: 'K. A. N. Kehara',                      role: 'Committee Member',    department: '',  img: `${import.meta.env.BASE_URL}images/committee_members/K.A.N.Kehara committee member L2 BIOSCIENCE.jpg`},
  { name: 'Y. M. Kumarasihi',                      role: 'Committee Member',    department: '',  img: `${import.meta.env.BASE_URL}images/committee_members/Y M Kumarasihi.jpg`},
];

const ADVISORY = [
  { name: 'Mr. A. V. Ravindu Hansana',   role: 'Advisory Board',  department: 'Department of Mathematics', img: `${import.meta.env.BASE_URL}images/advisory/A. V. Ravindu Hansana (Mr.).png`},
  { name: 'Dr. C. N. Ratnaweera',        role: 'Advisory Board',  department: 'Department of Chemistry', img: `${import.meta.env.BASE_URL}images/advisory/C. N. Ratnaweera (Dr.).jpg`},
  { name: 'Mr. K.R. Wijeweera',          role: 'Advisory Board',  department: 'Department of Computer Science', img: `${import.meta.env.BASE_URL}images/advisory/K.R. Wijeweera (Mr.).jpg`},
  { name: 'Mr. K. A. S. Lakshan',    role: 'Advisory Board',  department: 'Department of Physics', img: `${import.meta.env.BASE_URL}images/advisory/Mr. K. A. S. Lakshan.jpg`},
  { name: 'Dr. S.M.B.C. SAMARAKOON',     role: 'Advisory Board',  department: 'Department of Botany', img: `${import.meta.env.BASE_URL}images/advisory/S.M.B.C. SAMARAKOON (Dr.).jpg`},
  { name: 'Dr. W. K. K. D. Siriwardana', role: 'Advisory Board',  department: 'Department of Chemistry', img: `${import.meta.env.BASE_URL}images/advisory/W. K. K. D. Siriwardana (Dr.).jpg`},
];

const EDITORIAL = [
  { name: 'Prof. H.C.E. Wegiriya',     role: 'Senior Editor',   department: '',  img: `${import.meta.env.BASE_URL}images/editorial/Prof. (Mrs.) H.C.E. Wegiriya.jpg`},
  { name: 'Prof. G. D. K. Mahanama',   role: 'Senior Editor',   department: '',  img: `${import.meta.env.BASE_URL}images/editorial/Prof. G. D. K. Mahanama.jpg`},
  { name: 'H. D. M. K. M. Disanayaka', role: 'Junior Editor',   department: '',  img: `${import.meta.env.BASE_URL}images/editorial/H.D.M.K.M.Disanayaka Junior editor Botany Department.jpeg`},
  { name: 'L. D. D. Dewmini Perera',   role: 'Junior Editor',   department: '',  img: `${import.meta.env.BASE_URL}images/editorial/L.D.D. Dewmini Perera               Junior Editor (Physical Science).jpeg`},
  { name: 'M. M. K. Saara',            role: 'Junior Editor',   department: '',  img: `${import.meta.env.BASE_URL}images/editorial/M.M.K.Saara Junior Editor (Zoology ).jpg`},
  { name: 'V. T. Eranda',            role: 'Junior Editor',   department: '',  img: `${import.meta.env.BASE_URL}images/editorial/V.T.Eranda.jpg`},
  { name: 'D. P. A. Rashini Perera',   role: 'Junior Editor', department: '',  img: `${import.meta.env.BASE_URL}images/editorial/D.P.A. Rashini Perera CS.jpeg`},
  { name: 'K. M. H. KUMARADASA',       role: 'Junior Editor', department: '',  img: `${import.meta.env.BASE_URL}images/editorial/K.M.H.KUMARADASA Physics.jpg`},
  { name: 'N. G. D. M. Karunarathna',  role: 'Junior Editor', department: '',  img: `${import.meta.env.BASE_URL}images/editorial/N.G.D.M.Karunarathna (Bio Science).jpg`},
  { name: 'R. P. D. Rajapaksha',       role: 'Junior Editor', department: '',  img: `${import.meta.env.BASE_URL}images/editorial/R.P.D.Rajapaksha Chemistry.jpg`},
];

const WEB_DEV = [
  { name: 'Tharuka Uthsara',  role: 'Developer', department: 'Department of Computer Science', img: `${import.meta.env.BASE_URL}images/developers/developer1.jpg`},
  { name: 'Duhun Dhananjaya', role: 'Developer', department: 'Department of Computer Science', img: `${import.meta.env.BASE_URL}images/developers/developer2.JPG`},
];

/* ═══════════════════════════════════════════════
   TEAM PAGE
════════════════════════════════════════════════ */
export default function Team() {
  return (
    <Box>

      {/* ── HERO ── */}
      <Box sx={{
        background: `linear-gradient(135deg, ${DARK_BG} 0%, ${PURPLE_BG} 50%, ${BLUE} 100%)`,
        py: { xs: 12, md: 16 },
        position: 'relative', overflow: 'hidden',
      }}>
        {[...Array(3)].map((_, i) => (
          <Box key={i} sx={{
            position: 'absolute', borderRadius: '50%',
            border: `1px solid ${alpha(WHITE, 0.05)}`,
            width: `${280 + i * 200}px`, height: `${280 + i * 200}px`,
            top: '50%', left: '50%',
            transform: 'translate(-50%, -50%)', pointerEvents: 'none',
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
              color: WHITE, fontSize: { xs: '3rem', md: '5rem' },
              fontWeight: 900, lineHeight: 1, mb: 2,
            }}>
              Our Team
            </Typography>
          </motion.div>
          <motion.div initial="hidden" animate="visible" variants={fadeUp} custom={0.4}>
            <Typography sx={{
              color: alpha(WHITE, 0.7), fontSize: { xs: '1rem', md: '1.1rem' },
              maxWidth: 560, mx: 'auto', lineHeight: 1.8,
            }}>
              Meet the passionate individuals behind RIUSS who work tirelessly
              to bring you an exceptional symposium experience.
            </Typography>
          </motion.div>

          {/* Stats row */}
          <motion.div initial="hidden" animate="visible" variants={fadeUp} custom={0.55}>
            <Stack direction="row" spacing={{ xs: 3, sm: 6 }} justifyContent="center" sx={{ mt: 6 }} flexWrap="wrap">
              {[
                { value: '4', label: 'Boards' },
                { value: '25+', label: 'Members' },
                { value: '7', label: 'Departments' },
              ].map(({ value, label }) => (
                <Box key={label} sx={{ textAlign: 'center' }}>
                  <Typography sx={{ color: WHITE, fontWeight: 900, fontSize: '2.5rem', lineHeight: 1 }}>
                    {value}
                  </Typography>
                  <Typography sx={{ color: alpha(WHITE, 0.6), fontSize: '0.82rem', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
                    {label}
                  </Typography>
                </Box>
              ))}
            </Stack>
          </motion.div>
        </Container>
      </Box>

      {/* ── TEAM MEMBERS ── */}
      <Box sx={{ py: { xs: 8, md: 12 }, background: '#f4f6fb' }}>
        <Container maxWidth="xl">
          <SectionHeader
            overline="Core Team"
            title="Team Members"
            subtitle="The core team responsible for planning and executing the symposium"
          />

          {/* Chairperson */}
          <Box sx={{ mb: { xs: 6, md: 8 } }}>
            <SubHeader label="Chairperson" />
            <Grid container spacing={3} justifyContent="center">
              {CHAIRPERSON.map(({ name, role, department, img }, i) => (
                <Grid item xs={8} sm={5} md={3} key={name}>
                  <TeamCard name={name} role={role} department={department} img={img} delay={i * 0.06} featured />
                </Grid>
              ))}
            </Grid>
          </Box>

          {/* Treasurer */}
          <Box sx={{ mb: { xs: 6, md: 8 } }}>
            <SubHeader label="Treasurer" />
            <Grid container spacing={3} justifyContent="center">
              {TREASURER.map(({ name, role, department, img }, i) => (
                <Grid item xs={8} sm={5} md={3} key={name}>
                  <TeamCard name={name} role={role} department={department} img={img} delay={i * 0.06} featured />
                </Grid>
              ))}
            </Grid>
          </Box>

          {/* President */}
          <Box sx={{ mb: { xs: 6, md: 8 } }}>
            <SubHeader label="President & Vice President" />
            <Grid container spacing={3} justifyContent="center">
              {PRESIDENT.map(({ name, role, department, img }, i) => (
                <Grid item xs={8} sm={5} md={3} key={name}>
                  <TeamCard name={name} role={role} department={department} img={img} delay={i * 0.06} featured />
                </Grid>
              ))}
            </Grid>
          </Box>

          {/* Secretary */}
          <Box sx={{ mb: { xs: 6, md: 8 } }}>
            <SubHeader label="Secretary" />
            <Grid container spacing={3} justifyContent="center">
              {SECRETARY.map(({ name, role, department, img }, i) => (
                <Grid item xs={8} sm={5} md={3} key={name}>
                  <TeamCard name={name} role={role} department={department} img={img} delay={i * 0.06} featured />
                </Grid>
              ))}
            </Grid>
          </Box>

          {/* Media Coordinator */}
          <Box>
            <SubHeader label="Media Coordinator" />
            <Grid container spacing={3} justifyContent="center">
              {MEDIA_COORDINATOR.map(({ name, role, department, img }, i) => (
                <Grid item xs={8} sm={5} md={3} key={name}>
                  <TeamCard name={name} role={role} department={department} img={img} delay={i * 0.06} featured />
                </Grid>
              ))}
            </Grid>
          </Box>
          {/* CMT Coordinator */}
          <Box sx={{ mb: { xs: 8, md: 10 } }}>
            <SubHeader label="CMT Coordinator" />
            <Grid container spacing={3} justifyContent="center">
              {CMT_COORDINATOR.map(({ name, role, department, img }, i) => (
                <Grid item xs={8} sm={5} md={3} key={name}>
                  <TeamCard name={name} role={role} department={department} img={img} delay={i * 0.06} featured />
                </Grid>
              ))}
            </Grid>
          </Box>
        </Container>
      </Box>

      {/* ── ADVISORY BOARD ── */}
      <Box sx={{
        py: { xs: 8, md: 12 },
        background: `linear-gradient(135deg, ${DARK_BG} 0%, ${BLUE_MID} 100%)`,
      }}>
        <Container maxWidth="xl">
          <SectionHeader
            overline="Guidance"
            title="Advisory Board"
            subtitle="Experienced professionals providing guidance and expertise"
            light
          />
          <Grid container spacing={3} justifyContent="center">
            {ADVISORY.map(({ name, department, img }, i) => (
              <Grid item xs={6} sm={4} md={3} key={name}>
                <DarkPersonCard name={name} subtitle={department} img={img} delay={i * 0.08} />
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* ── COMMITTEE MEMBERS (independent, white cards) ── */}
      <Box sx={{ py: { xs: 8, md: 12 }, background: '#f4f6fb' }}>
        <Container maxWidth="xl">
          <SectionHeader
            overline="Organizing Team"
            title="Committee Members"
            subtitle="The student committee driving the planning and coordination of RIUSS"
          />
          <Grid container spacing={3} justifyContent="center">
            {COMMITTEE.map(({ name, role, department, img }, i) => (
              <Grid item xs={6} sm={4} md={3} key={name}>
                <TeamCard name={name} role={role} department={department} img={img} delay={i * 0.06} />
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* ── EDITORIAL BOARD ── */}
      <Box sx={{ py: { xs: 8, md: 12 }, background: '#f4f6fb' }}>
        <Container maxWidth="lg">
          <SectionHeader
            overline="Academic Quality"
            title="Editorial Board"
            subtitle="Dedicated professionals ensuring quality academic content and review processes"
          />
          <Grid container spacing={3} justifyContent="center">
            {EDITORIAL.map(({ name, role, department, img }, i) => (
              <Grid item xs={12} sm={6} md={4} key={name}>
                <AnimSection delay={i * 0.12}>
                  <motion.div whileHover={{ y: -6 }} transition={{ duration: 0.25 }}>
                    <Box sx={{
                      background: WHITE,
                      border: `1.5px solid ${alpha(BLUE, 0.1)}`,
                      borderRadius: 4, overflow: 'hidden',
                      boxShadow: `0 4px 20px ${alpha(BLUE, 0.07)}`,
                      display: 'flex', alignItems: 'center', gap: 3, p: 3,
                      transition: 'all 0.3s ease',
                      '&:hover': {
                        borderColor: alpha(BLUE, 0.35),
                        boxShadow: `0 16px 40px ${alpha(BLUE, 0.15)}`,
                      },
                    }}>
                      {/* Top color bar */}
                      <Box sx={{
                        position: 'absolute', top: 0, left: 0, right: 0, height: 4,
                        background: `linear-gradient(90deg, ${BLUE}, ${BLUE_LIGHT})`,
                      }} />
                      <Box sx={{
                        width: { xs: 80, sm: 160 }, height: { xs: 80, sm: 160 }, borderRadius: '50%', flexShrink: 0,
                        border: `3px solid ${alpha(BLUE, 0.2)}`,
                        overflow: 'hidden',
                      }}>
                        <Box component="img" src={img} alt={name}
                          sx={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top' }} />
                      </Box>
                      <Box>
                        <Typography sx={{ fontWeight: 700, fontSize: '1.15rem', color: DARK_BG, mb: 0.5 }}>
                          {name}
                        </Typography>
                        <Box sx={{
                          display: 'inline-block', background: alpha(BLUE, 0.08),
                          borderRadius: 50, px: 1.5, py: 0.3, mb: 0.5,
                        }}>
                          <Typography sx={{ color: BLUE, fontWeight: 700, fontSize: '1rem' }}>
                            {role}
                          </Typography>
                        </Box>
                        <Typography sx={{ color: '#888', fontSize: '0.78rem' }}>
                          {department}
                        </Typography>
                      </Box>
                    </Box>
                  </motion.div>
                </AnimSection>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* ── WEB DEVELOPMENT TEAM ── */}
      <Box sx={{
        py: { xs: 8, md: 12 },
        background: `linear-gradient(135deg, ${PURPLE_BG} 0%, ${BLUE} 100%)`,
      }}>
        <Container maxWidth="lg">
          <SectionHeader
            overline="Digital Experience"
            title="Web Development Team"
            subtitle="The talented developers behind the RIUSS digital experience and online platform"
            light
          />
          <Grid container spacing={3} justifyContent="center">
            {WEB_DEV.map(({ name, role, department, img }, i) => (
              <Grid item xs={6} sm={6} md={3} key={name}>
                <AnimSection delay={i * 0.1}>
                  <motion.div whileHover={{ y: -6, scale: 1.02 }} transition={{ duration: 0.25 }}>
                    <Box sx={{
                      background: alpha(WHITE, 0.07),
                      backdropFilter: 'blur(10px)',
                      border: `1.5px solid ${alpha(WHITE, 0.15)}`,
                      borderRadius: 4, p: 3, textAlign: 'center',
                      transition: 'all 0.3s ease',
                      '&:hover': {
                        background: alpha(WHITE, 0.13),
                        borderColor: alpha(WHITE, 0.35),
                        boxShadow: `0 20px 48px ${alpha('#000', 0.25)}`,
                      },
                    }}>
                      <Box sx={{
                        width: { xs: 80, sm: 160 }, height: { xs: 80, sm: 160 }, borderRadius: '50%', mx: 'auto', mb: 2,
                        border: `3px solid ${alpha(WHITE, 0.3)}`,
                        overflow: 'hidden',
                      }}>
                        <Box component="img" src={img} alt={name}
                          sx={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top' }} />
                      </Box>
                      <Typography sx={{ fontWeight: 700, fontSize: '1.15rem', color: WHITE, mb: 0.5, lineHeight: 1.3 }}>
                        {name}
                      </Typography>
                      <Box sx={{
                        display: 'inline-block', background: alpha(WHITE, 0.15),
                        borderRadius: 50, px: 1.8, py: 0.4, mb: 0.8,
                      }}>
                        <Typography sx={{ color: WHITE, fontWeight: 700, fontSize: '0.7rem', letterSpacing: '0.05em' }}>
                          {role}
                        </Typography>
                      </Box>
                      <Typography sx={{ color: alpha(WHITE, 0.6), fontSize: '0.75rem' }}>
                        {department}
                      </Typography>
                    </Box>
                  </motion.div>
                </AnimSection>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

    </Box>
  );
}