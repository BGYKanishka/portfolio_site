import React, { useEffect } from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';

import HeroSection from '../pages/HeroSection';
import AboutSection from '../pages/AboutSection';
import SkillsSection from '../pages/SkillsSection';
import ProjectsSection from '../pages/ProjectsSection';
import EducationSection from '../pages/EducationSection';
import ContactSection from '../pages/ContactSection';
import PageTransition from './PageTransition';
import PageTitle from './PageTitle';
import { MOBILE_SECTIONS, pathToSectionId, scrollToSection } from '../utils/mobileScroll';

const MobileStackedPortfolio = ({ onActiveSectionChange }) => {
  const location = useLocation();

  // Scroll to deep-linked route on initial mobile mount if not root
  useEffect(() => {
    const initialId = pathToSectionId(location.pathname);
    if (initialId !== 'home') {
      requestAnimationFrame(() => {
        scrollToSection(initialId, 'auto');
      });
    }
    // Only run when switching into mobile stacked view
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Track which section is currently in view for active mobile menu highlighting
  useEffect(() => {
    if (!onActiveSectionChange) return;

    const sectionElements = MOBILE_SECTIONS
      .map((s) => document.getElementById(s.id))
      .filter(Boolean);

    if (sectionElements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          onActiveSectionChange(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0, 0.15, 0.35, 0.6],
      }
    );

    sectionElements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [onActiveSectionChange]);

  return (
    <>
      <PageTitle title="Home" />
      <div className="divide-y divide-zinc-200/70 dark:divide-zinc-800/70">
        <div id="home" className="scroll-mt-20">
          <HeroSection isStacked />
        </div>
        <div id="about" className="scroll-mt-20">
          <AboutSection isStacked />
        </div>
        <div id="skills" className="scroll-mt-20">
          <SkillsSection isStacked />
        </div>
        <div id="projects" className="scroll-mt-20">
          <ProjectsSection isStacked />
        </div>
        <div id="education" className="scroll-mt-20">
          <EducationSection isStacked />
        </div>
        <div id="contact" className="scroll-mt-20">
          <ContactSection isStacked />
        </div>
      </div>
    </>
  );
};

const AnimatedRoutes = ({ isMobile, onActiveSectionChange }) => {
  const location = useLocation();

  if (isMobile) {
    return <MobileStackedPortfolio onActiveSectionChange={onActiveSectionChange} />;
  }

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<PageTransition><HeroSection /></PageTransition>} />
        <Route path="/about" element={<PageTransition><AboutSection /></PageTransition>} />
        <Route path="/skills" element={<PageTransition><SkillsSection /></PageTransition>} />
        <Route path="/projects" element={<PageTransition><ProjectsSection /></PageTransition>} />
        <Route path="/education" element={<PageTransition><EducationSection /></PageTransition>} />
        <Route path="/certificates" element={<Navigate to="/education" replace />} />
        <Route path="/contact" element={<PageTransition><ContactSection /></PageTransition>} />
      </Routes>
    </AnimatePresence>
  );
};

export default AnimatedRoutes;
