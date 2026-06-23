import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { Home } from './pages/Home';
import { About } from './pages/About';
import { Governance } from './pages/Governance';
import { Approach } from './pages/Approach';
import { EOI } from './pages/EOI';
import { Phase1 } from './pages/Phase1';
import { Phase2 } from './pages/Phase2';
import { News } from './pages/News';
import { ScopingGuide } from './pages/ScopingGuide';
import { Webinars } from './pages/Webinars';
import { Blog } from './pages/Blog';
import { BlogPost } from './pages/BlogPost';
import { Contact } from './pages/Contact';
import { JoinUs } from './pages/JoinUs';
import { useSiteMotion } from './hooks/useSiteMotion';
import './styles/index.css';
import './styles/motion.css';
import './styles/responsive.css';

const AppRoutes: React.FC = () => {
  useSiteMotion();

  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />
      <Route path="/governance" element={<Governance />} />
      <Route path="/approach" element={<Approach />} />
      <Route path="/eoi" element={<EOI />} />
      <Route path="/phase1" element={<Phase1 />} />
      <Route path="/phase2" element={<Phase2 />} />
      <Route path="/resources/news" element={<News />} />
      <Route path="/resources/scoping-guide" element={<ScopingGuide />} />
      <Route path="/scoping-guide" element={<Navigate to="/resources/scoping-guide" replace />} />
      <Route path="/webinars" element={<Webinars />} />
      <Route path="/contact-us" element={<Contact />} />
      <Route path="/contact" element={<Navigate to="/contact-us" replace />} />
      <Route path="/join-us" element={<JoinUs />} />
      <Route path="/blog" element={<Blog />} />
      <Route path="/blog/:slug" element={<BlogPost />} />
    </Routes>
  );
};

export const App: React.FC = () => {
  return (
    <Router>
      <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
        <Header />

        <main style={{ flex: '1 0 auto' }}>
          <AppRoutes />
        </main>

        <Footer />
      </div>
    </Router>
  );
};
export default App;
