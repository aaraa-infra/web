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
        {/* Google AdSense Script */}
        <AdSenseScript />

        {/* Zoho SalesIQ */}
        <Script id="zoho-salesiq-init" strategy="afterInteractive">
          {`window.$zoho=window.$zoho || {};$zoho.salesiq=$zoho.salesiq||{ready:function(){}};`}
        </Script>
        <style
          dangerouslySetInnerHTML={{
            __html: `
              .zsiq_floatmain, .zsiq-float-btn, #zsiq_float {
                background-image: url('/image/icon/aaraa-bot-icon.png') !important;
                background-size: cover !important;
                background-position: center !important;
                background-color: transparent !important;
                border-radius: 50% !important;
                transform: scale(1.44) !important;
                transform-origin: bottom right !important;
                transition: transform 0.4s ease !important;
              }
              .zsiq_floatmain .zsiq_flt_rel, .zsiq_floatmain svg, .zsiq_floatmain em.siqico-chat {
                opacity: 0 !important;
              }
            `,
          }}
        />
        <Script
          id="zsiqscript"
          src="https://salesiq.zohopublic.in/widget?wc=siq5bad704606f30633218813b75f3802be24bab227bc675eddd6832cf5caad0f42"
          strategy="afterInteractive"
        />

        {/* Unified Non-Blocking Analytics Architecture (GTM, GA4, FB Pixel, Clarity) */}
        <Script id="unified-deferred-analytics" strategy="afterInteractive">
          {`
            (function() {
              window.dataLayer = window.dataLayer || [];
              function gtag(){ window.dataLayer.push(arguments); }
              window.gtag = gtag;
              gtag('js', new Date());

              window.fbq = window.fbq || function(){ (window.fbq.q = window.fbq.q || []).push(arguments); };
              window.fbq.l = +new Date;

              var initialized = false;
              function initAllAnalytics() {
                if (initialized) return;
                initialized = true;

                // 1. Google Analytics 4 & Tag Manager
                var s1 = document.createElement('script');
                s1.async = true;
                s1.src = 'https://www.googletagmanager.com/gtag/js?id=G-B83YDF8ME5';
                document.head.appendChild(s1);

                gtag('config', 'G-B83YDF8ME5', { page_path: window.location.pathname });
                gtag('config', 'G-DHGDK2T2VR', { page_path: window.location.pathname });
                gtag('config', 'AW-1533096646', { page_path: window.location.pathname });

                // 2. Facebook Pixel
                var s2 = document.createElement('script');
                s2.async = true;
                s2.src = 'https://connect.facebook.net/en_US/fbevents.js';
                document.head.appendChild(s2);
                window.fbq('init', '1495102235345639');
                window.fbq('track', 'PageView');

                // 3. Microsoft Clarity
                (function(c,l,a,r,i,t,y){
                  c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
                  t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
                  y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
                })(window, document, "clarity", "script", "${process.env.NEXT_PUBLIC_CLARITY_ID || 'xxliejeihp'}");
              }

              // Fire on real user engagement
              ['scroll', 'touchstart', 'click', 'keydown'].forEach(function(evt) {
                window.addEventListener(evt, initAllAnalytics, { once: true, passive: true });
              });

              // Idle fallback: trigger after 20 seconds if user remains idle
              setTimeout(initAllAnalytics, 20000);
            })();
          `}
        </Script>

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