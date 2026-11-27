import React, { useState, useEffect } from 'react';
import { HashRouter as Router } from 'react-router-dom';
import Header from './components/Header';
import AnimatedRoutes from './components/AnimatedRoutes';
import Footer from './components/Footer';
import StarryBackground from './components/StarryBackground';
import ScrollToTop from './components/ScrollToTop';
import { useIsMobile } from './hooks/useIsMobile';

export default function App() {
  const [isDark, setIsDark] = useState(true);
  const [activeMobileSection, setActiveMobileSection] = useState('home');
  const isMobile = useIsMobile();

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDark]);

  const toggleTheme = () => setIsDark(!isDark);

  return (
    <Router>
      <ScrollToTop isMobile={isMobile} />
      <StarryBackground />
      <Header
        isDark={isDark}
        toggleTheme={toggleTheme}
        isMobile={isMobile}
        activeMobileSection={activeMobileSection}
      />
      <div className="min-h-screen flex flex-col bg-zinc-50 dark:bg-transparent text-zinc-900 dark:text-zinc-50 font-sans relative z-10 overflow-x-clip">

        <div className="pt-20 md:pt-24"></div>

        <main className="flex-grow isolate">
          <AnimatedRoutes
            isMobile={isMobile}
            onActiveSectionChange={setActiveMobileSection}
          />
        </main>
        <Footer />

      </div>
    </Router>
  );
}
