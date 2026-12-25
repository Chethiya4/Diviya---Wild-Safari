import React, { useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { ParksPage } from './pages/ParksPage';
import { SafarisPage } from './pages/SafarisPage';
import { SafariDetailPage } from './pages/SafariDetailPage';
import { WhenToGoPage } from './pages/WhenToGoPage';
import { HowWeDrivePage } from './pages/HowWeDrivePage';
import { ContactPage } from './pages/ContactPage';

const ScrollManager: React.FC = () => {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (!hash) {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash]);
  return null;
};

export const App: React.FC = () => {
  return (
    <BrowserRouter>
      <ScrollManager />
      <div className="min-h-screen flex flex-col bg-obsidian text-white">
        <Header />
        <div className="flex-1">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/parks" element={<ParksPage />} />
            <Route path="/safaris" element={<SafarisPage />} />
            <Route path="/safaris/:slug" element={<SafariDetailPage />} />
            <Route path="/when-to-go" element={<WhenToGoPage />} />
            <Route path="/how-we-drive" element={<HowWeDrivePage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="*" element={<HomePage />} />
          </Routes>
        </div>
        <Footer />
      </div>
    </BrowserRouter>
  );
};

export default App;
