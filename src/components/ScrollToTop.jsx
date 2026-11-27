import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

export default function ScrollToTop({ isMobile }) {
  const { pathname } = useLocation();

  useEffect(() => {
    if (!isMobile) {
      window.scrollTo(0, 0);
    }
  }, [pathname, isMobile]);

  return null;
}
