import React from 'react';
import { HashRouter, Routes, Route, useLocation } from 'react-router-dom';
import Home from './pages/Home';
import Guidelines from './pages/Guidelines';
import Statistics from './pages/Statistics';
import Resources from './pages/Resources';
import Emergency from './pages/Emergency';

const ScrollToTop = () => {
  const { pathname } = useLocation();
  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

const App: React.FC = () => {
  return (
    <HashRouter>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/guidelines" element={<Guidelines />} />
        <Route path="/statistics" element={<Statistics />} />
        <Route path="/resources" element={<Resources />} />
        <Route path="/emergency" element={<Emergency />} />
      </Routes>
    </HashRouter>
  );
};

export default App;