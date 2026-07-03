import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Box } from '@mui/material';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './pages/Home';
import Programme from './pages/Programme';
import Registration from './pages/Registration';
import Instructions from './pages/Instructions';
import Team from './pages/Team';
import Sponsors from './pages/Sponsors';
import PastEvents from './pages/PastEvents';
import ScrollToTop from './components/ScrollToTop';

export default function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <Box sx={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
        <Navbar />
        <Box sx={{ flexGrow: 1 }}>
          <Routes>
            <Route path="/"             element={<HomePage />} />
            <Route path="/programme"    element={<Programme />} />
            <Route path="/registration" element={<Registration />} />
            <Route path="/instructions" element={<Instructions />} />
            <Route path="/team"         element={<Team />} />
            <Route path="/sponsors"     element={<Sponsors />} />
            <Route path="/past-events"  element={<PastEvents />} />
          </Routes>
        </Box>
        <Footer />
        <ScrollToTop />
      </Box>
    </BrowserRouter>
  );
}
