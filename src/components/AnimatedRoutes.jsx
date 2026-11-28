import React, { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';

import HeroSection from '../pages/HeroSection';
import AboutSection from '../pages/AboutSection';
import SkillsSection from '../pages/SkillsSection';
import ProjectsSection from '../pages/ProjectsSection';
import EducationSection from '../pages/EducationSection';
import ContactSection from '../pages/ContactSection';
import PageTitle from './PageTitle';
import { MOBILE_SECTIONS, pathToSectionId, scrollToSection } from '../utils/mobileScroll';

const AnimatedRoutes = ({ onActiveSectionChange }) => {
  const location = useLocation();
  const isInitialMount = useRef(true);

  // Scroll to deep-linked route on mount or route change
  useEffect(() => {
    const targetId = pathToSectionId(location.pathname);
    const shouldScroll = !isInitialMount.current || targetId !== 'home';
    const behavior = isInitialMount.current ? 'auto' : 'smooth';
    isInitialMount.current = false;

    if (shouldScroll) {
      requestAnimationFrame(() => {
        scrollToSection(targetId, behavior);
      });
    }
  }, [location.pathname]);

  // Track which section is currently in view for active navigation highlighting
  useEffect(() => {
    if (!onActiveSectionChange) return;

    let rafId = null;

    const updateActiveSection = () => {
      rafId = null;

      if (window.scrollY < 40) {
        onActiveSectionChange('home');
        return;
      }

      const scrollBottom = window.innerHeight + window.scrollY;
      const docHeight = document.documentElement.scrollHeight;
      if (scrollBottom >= docHeight - 40) {
        onActiveSectionChange(MOBILE_SECTIONS[MOBILE_SECTIONS.length - 1].id);
        return;
      }

      const threshold = 150;
      let current = 'home';

      for (const section of MOBILE_SECTIONS) {
        const el = document.getElementById(section.id);
        if (!el) continue;
        if (el.getBoundingClientRect().top <= threshold) {
          current = section.id;
        }
      }

      onActiveSectionChange(current);
    };

    const handleScroll = () => {
      if (rafId !== null) return;
      rafId = requestAnimationFrame(updateActiveSection);
    };

    updateActiveSection();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, [onActiveSectionChange]);

  return (
    <>
      <PageTitle title="Home" />
      <div className="divide-y divide-zinc-200/70 dark:divide-zinc-800/70">
        <div id="home" className="scroll-mt-20 md:scroll-mt-24">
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

export default AnimatedRoutes;
