import { useEffect } from 'react';

export default function MobileHoverObserver() {
  useEffect(() => {
    const isTouchDevice = window.matchMedia('(hover: none) and (pointer: coarse)').matches;
    if (!isTouchDevice) return;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.setAttribute('data-active', 'true');
        } else {
          entry.target.removeAttribute('data-active');
        }
      });
    }, {
      rootMargin: '-25% 0px -25% 0px',
      threshold: 0
    });

    const updateObservers = () => {
      // Find elements that have hover classes and observe them
      // We are observing groups for group-hover, and direct elements for hover
      const elements = document.querySelectorAll('.group, [class*="group/"], [class*="hover:"]');
      elements.forEach((el) => observer.observe(el));
    };

    updateObservers();

    // Re-run occasionally if DOM changes
    const mutationObserver = new MutationObserver(() => {
        updateObservers();
    });
    
    mutationObserver.observe(document.body, { childList: true, subtree: true });

    return () => {
      observer.disconnect();
      mutationObserver.disconnect();
    };
  }, []);

  return null;
}
