/* AARAA Infrastructure — Five-Panel Diagonal Hero Interactive Controller */
(function () {
  function initRedesignHero() {
    const hero = document.getElementById('arHero');
    const track = document.getElementById('arPanels');
    if (!hero || !track) return;

    const panels = Array.from(track.querySelectorAll('.ar-panel'));
    const isTouch = () => window.matchMedia('(hover: none), (max-width: 991px)').matches;

    function setActive(panel) {
      if (!panel) {
        track.classList.remove('has-active', 'is-locked');
        panels.forEach((p) => {
          p.classList.remove('is-active');
          p.setAttribute('aria-expanded', 'false');
        });
        return;
      }
      track.classList.add('has-active');
      panels.forEach((p) => {
        const active = p === panel;
        p.classList.toggle('is-active', active);
        p.setAttribute('aria-expanded', active ? 'true' : 'false');
      });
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

    // Reset all five panels equally on pointer leave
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
