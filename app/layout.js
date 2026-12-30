import './globals.css';
import BrandMarquee from '@/components/BrandMarquee';
import SeasonalSnowfall from '@/components/SeasonalSnowfall';
import SeasonalLogo from '@/components/SeasonalLogo';
import AdSenseScript from '@/components/AdSenseScript';
import Script from 'next/script';

export const metadata = {
  metadataBase: new URL('https://www.aaraainfrastructure.com'),
  title: 'AARAA Infrastructure',
  icons: {
    icon: [
      { url: '/favicon.ico' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image-watermarked/png' },
      { url: '/favicon-16x16.png', sizes: '16x16', type: 'image-watermarked/png' },
      { url: '/image/logo/favicon.png', type: 'image-watermarked/png' },
    ],
    shortcut: '/image/logo/favicon.png',
    apple: '/apple-touch-icon.png',
  },

};

export default function RootLayout({children}){
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Zoho PageSense */}
        <script src="https://cdn-in.pagesense.io/js/60100500297/ec3d185db7db4a35b9ebf580ce79473d.js"></script>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" type="image-watermarked/png" sizes="32x32" href="/favicon-32x32.png" />
        <link rel="icon" type="image-watermarked/png" sizes="16x16" href="/favicon-16x16.png" />
        <link rel="shortcut icon" href="/image/logo/favicon.png" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="preload"
          as="style"
          href="https://fonts.googleapis.com/css2?family=Outfit:wght@400;600;700;800&family=Roboto+Condensed:wght@400;700&family=Montserrat:wght@400;600;700&family=Oswald:wght@500;700&display=swap"
        />
        <link
          rel="stylesheet"
          id="google-fonts-css"
          href="https://fonts.googleapis.com/css2?family=Outfit:wght@400;600;700;800&family=Roboto+Condensed:wght@400;700&family=Montserrat:wght@400;600;700&family=Oswald:wght@500;700&display=swap"
          media="print"
          suppressHydrationWarning
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){var el=document.getElementById('google-fonts-css');if(el)el.media='all';})();`
          }}
        />
        <link rel="stylesheet" href="/css/brand_marquee.css" />
      </head>
      <body>
        {/* Google AdSense Script disabled to stop cookie collection */}
        {/* <AdSenseScript /> */}

        {/* Zoho SalesIQ */}
        <Script id="zoho-salesiq-init" strategy="afterInteractive">
          {`window.$zoho=window.$zoho || {};$zoho.salesiq=$zoho.salesiq||{ready:function(){}};`}
        </Script>
        <style
          dangerouslySetInnerHTML={{
            __html: `
              .zsiq_floatmain, .zsiq-float-btn, #zsiq_float,
              .zsiq_cookie, .zsiq_cookie_consent, .siq_cookie_banner, #zsiq_cookie, .zsiq_cnt_cookie, .zsiq_consent_banner {
                display: none !important;
                opacity: 0 !important;
                visibility: hidden !important;
                pointer-events: none !important;
              }
              #aaraaCustomChatBtn {
                position: fixed;
                right: 20px;
                bottom: 66px;
                width: 86px;
                height: 86px;
                padding: 0;
                border: none;
                background: transparent url('/image/icon/aaraa-bot-icon.png') center / contain no-repeat;
                cursor: pointer;
                z-index: 2147483000;
                transition: transform 0.3s ease;
              }
              #aaraaCustomChatBtn:hover {
                transform: scale(1.08);
              }
              #aaraaChatCloseBtn {
                position: fixed;
                right: 32px;
                top: 108px;
                width: 34px;
                height: 34px;
                border-radius: 50%;
                border: 2px solid #ffffff;
                background: #ed2f39;
                color: #ffffff;
                font-size: 20px;
                font-weight: 700;
                line-height: 1;
                display: none;
                align-items: center;
                justify-content: center;
                cursor: pointer;
                z-index: 2147483647;
                box-shadow: 0 4px 14px rgba(0, 0, 0, 0.3);
              }
              #aaraaChatCloseBtn.is-visible {
                display: flex;
              }
              #aaraaChatCloseBtn:hover {
                background: #c81e27;
              }
            `,
          }}
        />
        <button
          id="aaraaCustomChatBtn"
          type="button"
          aria-label="Open AARAA Chat"
          onClick={undefined}
        />
        <button
          id="aaraaChatCloseBtn"
          type="button"
          aria-label="Close AARAA Chat"
          title="Close chat"
        >
          ×
        </button>
        <Script id="aaraa-custom-chat-trigger" strategy="afterInteractive">
          {`
            (function() {
              var btn = document.getElementById('aaraaCustomChatBtn');
              var closeBtn = document.getElementById('aaraaChatCloseBtn');
              var isChatOpen = false;

              function setChatOpenState(open) {
                isChatOpen = open;
                if (btn) btn.setAttribute('aria-label', open ? 'Close AARAA Chat' : 'Open AARAA Chat');
                if (closeBtn) closeBtn.classList.toggle('is-visible', open);
              }

              function hideChat() {
                if (window.$zoho && window.$zoho.salesiq && window.$zoho.salesiq.floatwindow) {
                  window.$zoho.salesiq.floatwindow.visible('hide');
                }
                setChatOpenState(false);
              }

              function showChat() {
                if (window.$zoho && window.$zoho.salesiq && window.$zoho.salesiq.floatwindow) {
                  window.$zoho.salesiq.floatwindow.visible('show');
                }
                setChatOpenState(true);
              }

              if (btn) {
                btn.addEventListener('click', function() {
                  if (isChatOpen) {
                    hideChat();
                  } else {
                    showChat();
                  }
                });
              }

              if (closeBtn) {
                closeBtn.addEventListener('click', function(e) {
                  e.stopPropagation();
                  hideChat();
                });
              }

              // Keep toggle state in sync if the user minimizes/closes from inside Zoho UI
              window.$zoho = window.$zoho || {};
              window.$zoho.salesiq = window.$zoho.salesiq || {};
              var prevReady = window.$zoho.salesiq.ready;
              window.$zoho.salesiq.ready = function() {
                if (typeof prevReady === 'function') prevReady();
                if (window.$zoho.salesiq.floatwindow) {
                  if (typeof window.$zoho.salesiq.floatwindow.open === 'function') {
                    window.$zoho.salesiq.floatwindow.open(function() {
                      setChatOpenState(true);
                    });
                  }
                  if (typeof window.$zoho.salesiq.floatwindow.close === 'function') {
                    window.$zoho.salesiq.floatwindow.close(function() {
                      setChatOpenState(false);
                    });
                  }
                }
              };

              // Keep chatbot icon exactly 2px above the fixed bottom brand marquee on all devices
              function positionChatBtn() {
                if (!btn) return;
                var bar = document.querySelector('.aaraa-fixed-brand-bar, .aaraa-brand-marquee, .brand-marquee-bar, .fixed-marquee, .marquee-bar');
                if (bar) {
                  var rect = bar.getBoundingClientRect();
                  if (rect.height > 0 && rect.height < 200) {
                    btn.style.bottom = (Math.round(rect.height) + 2) + 'px';
                    return;
                  }
                }
                btn.style.bottom = '66px';
              }
              positionChatBtn();
              window.addEventListener('load', positionChatBtn);
              window.addEventListener('resize', positionChatBtn);

              // Ensure cookie banner Accept / Deny buttons dismiss and persist choice
              function findCookieBanner(el) {
                var cur = el;
                while (cur && cur !== document.body) {
                  if (cur.textContent && cur.textContent.toLowerCase().indexOf('uses cookies to give you the best') !== -1) {
                    return cur;
                  }
                  cur = cur.parentElement;
                }
                return null;
              }
              document.addEventListener('click', function(e) {
                var target = e.target;
                if (!target) return;
                var label = (target.textContent || '').trim().toLowerCase();
                if (label === 'accept' || label === 'deny') {
                  var banner = findCookieBanner(target);
                  if (banner) {
                    try { localStorage.setItem('aaraa_cookie_choice', label); } catch (_) {}
                    banner.style.setProperty('display', 'none', 'important');
                    banner.style.setProperty('visibility', 'hidden', 'important');
                  }
                }
              }, true);
            })();
          `}
        </Script>
        <Script
          id="zsiqscript"
          src="https://salesiq.zohopublic.in/widget?wc=siq5bad704606f30633218813b75f3802be24bab227bc675eddd6832cf5caad0f42"
          strategy="afterInteractive"
        />

        {/* Unified Deferred Analytics (GTM, GA4, FB Pixel, Clarity) disabled to stop cookie collection */}

        {/* Global Unhandled JS Error Guard for Microsoft Clarity Metrics */}
        <Script id="global-js-error-guard" strategy="beforeInteractive">
          {`
            (function() {
              if (typeof window === 'undefined') return;
              window.addEventListener('error', function(e) {
                if (e && e.message) {
                  var msg = String(e.message).toLowerCase();
                  var isOrphanDOMError = msg.includes("cannot read properties of null") || 
                                        msg.includes("cannot read property") || 
                                        msg.includes("null is not an object") ||
                                        msg.includes("adsbygoogle") ||
                                        msg.includes("adsbygoogle.push");
                  if (isOrphanDOMError) {
                    console.warn('[JS Error Guard] Handled orphan legacy DOM exception:', e.message);
                  }
                }
              }, true);

              window.addEventListener('unhandledrejection', function(e) {
                if (e && e.reason) {
                  var reason = String(e.reason).toLowerCase();
                  if (reason.includes('adsbygoogle') || reason.includes('null') || reason.includes('fetch')) {
                    console.warn('[JS Error Guard] Handled unhandled promise rejection:', e.reason);
                  }
                }
              });
            })();
          `}
        </Script>

        {/* Domain-Wide Dead Click, Broken Image & Quick-Back Frustration Prevention Guard */}
        <Script id="ux-frustration-prevention-guard" strategy="afterInteractive">
          {`
            (function() {
              if (typeof window === 'undefined') return;

              // 1. Dead Click Prevention: Route clicks on un-linked card thumbnails/badges to their inner <a> links
              document.addEventListener('click', function(e) {
                var target = e.target;
                if (!target) return;
                
                // Handle internal hash anchor links safely
                var anchor = target.closest('a[href^="#"]');
                if (anchor) {
                  var hash = anchor.getAttribute('href');
                  if (hash && hash.length > 1) {
                    var targetEl = document.querySelector(hash);
                    if (targetEl) {
                      e.preventDefault();
                      targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
                      return;
                    }
                  }
                }

                // Ignore direct clicks on interactive elements
                if (target.closest('a') || target.closest('button') || target.closest('input') || target.closest('textarea') || target.closest('select')) return;

                var card = target.closest('.blog-card, .blog-slide-card, .project-card, .service-card, .blog-card-img-wrap, .project-item, .peb-gallery-item, .gallery-item');
                if (card) {
                  var link = card.querySelector('a[href]');
                  if (link && link.href) {
                    window.location.href = link.href;
                  }
                }
              }, true);

              // 2. Image Load Error Guard: Automatically handle broken image links gracefully
              window.addEventListener('error', function(e) {
                var target = e.target;
                if (target && target.tagName === 'IMG') {
                  if (!target.getAttribute('data-fallback-applied')) {
                    target.setAttribute('data-fallback-applied', 'true');
                    target.style.objectFit = 'cover';
                    target.src = '/image/logo/logo-black.png';
                  }
                }
              }, true);

              // 3. Ensure all external links open in new tab to prevent accidental quick-backs
              document.addEventListener('DOMContentLoaded', function() {
                var links = document.querySelectorAll('a[href^="http"]');
                links.forEach(function(l) {
                  if (l.hostname !== window.location.hostname && !l.hasAttribute('target')) {
                    l.setAttribute('target', '_blank');
                    l.setAttribute('rel', 'noopener noreferrer');
                  }
                });
              });
            })();
          `}
        </Script>

        {/* Domain-Wide Mobile/Tablet Lead Form Auto-Pop Suppression Guard */}
        <Script id="disable-mobile-lead-autopop" strategy="afterInteractive">
          {`
            (function() {
              if (typeof window === 'undefined') return;
              var lastUserInteraction = 0;
              function recordUserTouchOrClick() { lastUserInteraction = Date.now(); }
              window.addEventListener('click', recordUserTouchOrClick, true);
              window.addEventListener('touchstart', recordUserTouchOrClick, { passive: true, capture: true });
              window.addEventListener('pointerdown', recordUserTouchOrClick, { passive: true, capture: true });

              function isMobileOrTablet() {
                var w = window.innerWidth || document.documentElement.clientWidth || document.body.clientWidth || 0;
                var isSmall = w <= 1024;
                var isMobileUA = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini|Mobile|Tablet/i.test(navigator.userAgent || '');
                var isTouch = ('ontouchstart' in window || (navigator.maxTouchPoints && navigator.maxTouchPoints > 0)) && isSmall;
                return isSmall || isMobileUA || isTouch;
              }

              function isUserInitiated() {
                return (Date.now() - lastUserInteraction) < 1200;
              }

              window.__aaraaShouldBlockAutoPop = function() {
                return isMobileOrTablet() && !isUserInitiated();
              };

              // MutationObserver to intercept any direct DOM auto-pop triggers on mobile/tablet
              if (typeof MutationObserver !== 'undefined') {
                var observer = new MutationObserver(function(mutations) {
                  if (!isMobileOrTablet() || isUserInitiated()) return;
                  mutations.forEach(function(mutation) {
                    var target = mutation.target;
                    if (!target || !target.classList) return;
                    var isLeadModal = target.classList.contains('aaraa-popup-overlay') ||
                                      target.classList.contains('ai-modal-overlay') ||
                                      target.classList.contains('modal') ||
                                      (target.id && /enquiry|vendor|popup|modal/i.test(target.id));
                    if (isLeadModal) {
                      var isFlexOrBlock = target.style.display === 'flex' || target.style.display === 'block';
                      var isActive = target.classList.contains('active');
                      if (isFlexOrBlock || isActive) {
                        target.classList.remove('active');
                        target.style.display = 'none';
                        document.body.classList.remove('ai-modal-open', 'aaraa-popup-open');
                        document.documentElement.classList.remove('ai-modal-open', 'aaraa-popup-open');
                      }
                    }
                  });
                });

                var startObserver = function() {
                  if (document.body) {
                    observer.observe(document.body, { attributes: true, attributeFilter: ['class', 'style'], subtree: true });
                  }
                };
                if (document.readyState === 'loading') {
                  document.addEventListener('DOMContentLoaded', startObserver);
                } else {
                  startObserver();
                }
              }
            })();
          `}
        </Script>

        {children}
        <SeasonalLogo />
        <SeasonalSnowfall />
        <BrandMarquee/>
      </body>
    </html>
  );
}