import React, { useState, useEffect } from 'react';
import { HashRouter as Router } from 'react-router-dom';
import Header from './components/Header';
import AnimatedRoutes from './components/AnimatedRoutes';
import Footer from './components/Footer';
import StarryBackground from './components/StarryBackground';

export default function App() {
  const [isDark, setIsDark] = useState(true);
  const [activeSection, setActiveSection] = useState('home');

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
      <StarryBackground />
      <Header
        isDark={isDark}
        toggleTheme={toggleTheme}
        activeSection={activeSection}
      />
      <div className="min-h-screen flex flex-col bg-zinc-50 dark:bg-transparent text-zinc-900 dark:text-zinc-50 font-sans relative z-10 overflow-x-clip">

        <div className="pt-20 md:pt-24"></div>

        <main className="flex-grow isolate">
          <AnimatedRoutes onActiveSectionChange={setActiveSection} />
        </main>
        <Footer />

      </div>
    </Router>
  );
}
