/* AARAA Infrastructure — Five-Panel Diagonal Hero Interactive Controller */
(function () {
  function initRedesignHero() {
    const hero = document.getElementById('arHero');
    const track = document.getElementById('arPanels');
    if (!hero || !track) return;

    const stage = track.closest('.ar-hero-stage') || track;
    const footer = hero.querySelector('.ar-hero__footer');
    const header = document.querySelector('.ar-header');
    const panels = Array.from(track.querySelectorAll('.ar-panel'));
    const isTouch = () => window.matchMedia('(hover: none), (max-width: 991px)').matches;

    function getActiveIndex() {
      return panels.findIndex((p) => p.classList.contains('is-active'));
    }

    function setActive(panel) {
      if (!panel) {
        track.classList.remove('has-active', 'is-locked');
        stage.classList.remove('has-active');
        panels.forEach((p) => {
          p.classList.remove('is-active');
          p.setAttribute('aria-expanded', 'false');
        });
        return;
      }
      track.classList.add('has-active');
      stage.classList.add('has-active');
      panels.forEach((p) => {
        const active = p === panel;
        p.classList.toggle('is-active', active);
        p.setAttribute('aria-expanded', active ? 'true' : 'false');
      });
    }

    // Create left & right navigation arrows inside .ar-hero-stage (shown on expand)
    function stepPanel(delta) {
      const idx = getActiveIndex();
      if (idx === -1) return;
      const next = (idx + delta + panels.length) % panels.length;
      setActive(panels[next]);
    }

    if (!stage.querySelector('.ar-hero__nav')) {
      const prevBtn = document.createElement('button');
      prevBtn.type = 'button';
      prevBtn.className = 'ar-hero__nav ar-hero__nav--prev';
      prevBtn.setAttribute('aria-label', 'Previous slide');
      prevBtn.innerHTML = '&#10094;';

      const nextBtn = document.createElement('button');
      nextBtn.type = 'button';
      nextBtn.className = 'ar-hero__nav ar-hero__nav--next';
      nextBtn.setAttribute('aria-label', 'Next slide');
      nextBtn.innerHTML = '&#10095;';

      prevBtn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        stepPanel(-1);
      });

      nextBtn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        stepPanel(1);
      });

      stage.appendChild(prevBtn);
      stage.appendChild(nextBtn);
    }

    panels.forEach((panel) => {
      // Desktop & mobile hover / pointerenter (ignored while locked by A-E click)
      panel.addEventListener('mouseenter', () => {
        if (track.classList.contains('is-locked')) return;
        setActive(panel);
      });

      panel.addEventListener('pointerenter', () => {
        if (track.classList.contains('is-locked')) return;
        setActive(panel);
      });

      // Keyboard focus
      panel.addEventListener('focus', () => {
        setActive(panel);
      });

      // Tap / Click support for tablet & mobile
      panel.addEventListener('click', (e) => {
        if (isTouch()) {
          if (!panel.classList.contains('is-active')) {
            e.preventDefault();
            setActive(panel);
          }
        }
      });

      // Keyboard Enter / Space
      panel.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          if (!panel.classList.contains('is-active')) {
            e.preventDefault();
            setActive(panel);
          }
        } else if (e.key === 'Escape') {
          setActive(null);
        }
      });
    });

    // Collapse expanded panel when pointer leaves the hero stage,
    // or moves onto the "EPC Solutions for a Sustainable Tomorrow" bar or top logo header
    stage.addEventListener('mouseleave', () => {
      setActive(null);
    });
    if (footer) {
      footer.addEventListener('mouseenter', () => {
        setActive(null);
      });
    }
    if (header) {
      header.addEventListener('mouseenter', () => {
        setActive(null);
      });
    }
    hero.addEventListener('mouseleave', () => {
      setActive(null);
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initRedesignHero);
  } else {
    initRedesignHero();
  }
})();
