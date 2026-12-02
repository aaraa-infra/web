import fs from 'node:fs';
import path from 'node:path';

let imgMeta = null;
function getDimensions(src) {
  if (!src) return null;
  if (!imgMeta) {
    try {
      imgMeta = JSON.parse(fs.readFileSync(path.join(process.cwd(), 'lib/image-metadata-map.json'), 'utf8'));
    } catch (e) {
      imgMeta = {};
    }
  }
  let clean = src.split('?')[0].split('#')[0];
  if (clean.startsWith('http://') || clean.startsWith('https://')) {
    try {
      clean = new URL(clean).pathname;
    } catch (e) {}
  }
  clean = clean.replace(/\\/g, '/');
  let meta = imgMeta[clean] || imgMeta['/' + clean] || imgMeta[clean.replace(/^\//, '')];
  if (!meta && clean.startsWith('/image-watermarked/')) {
    meta = imgMeta[clean.replace('/image-watermarked/', '/image/')];
  }
  if (!meta) {
    const wMatch = src.match(/[?&]w=(\d+)/i);
    const hMatch = src.match(/[?&]h=(\d+)/i);
    if (wMatch && hMatch) {
      return { width: parseInt(wMatch[1], 10), height: parseInt(hMatch[1], 10) };
    }
  }
  return meta || null;
}

function enrichArticleImages(bodyHtml) {
  if (!bodyHtml) return bodyHtml;
  return bodyHtml.replace(/<img\b([^>]*?)>/gi, (match, attrs) => {
    let newAttrs = attrs;
    const srcMatch = newAttrs.match(/src=(["'])(.*?)\1/i);
    if (!srcMatch) return match;
    const rawSrc = srcMatch[2];

    const hasWidth = /\bwidth\s*=/i.test(newAttrs);
    const hasHeight = /\bheight\s*=/i.test(newAttrs);
    if (!hasWidth || !hasHeight) {
      const d = getDimensions(rawSrc);
      if (d && d.width && d.height) {
        if (!hasWidth) newAttrs += ` width="${d.width}"`;
        if (!hasHeight) newAttrs += ` height="${d.height}"`;
      }
    }

    if (!/\bloading\s*=/i.test(newAttrs)) {
      newAttrs += ' loading="lazy"';
    }
    if (!/\bdecoding\s*=/i.test(newAttrs)) {
      newAttrs += ' decoding="async"';
    }
    return `<img${newAttrs}>`;
  });
}

// Decode HTML entities
const decode = (v = '') => v
  .replace(/&amp;/g, '&')
  .replace(/&quot;/g, '"')
  .replace(/&#39;/g, "'")
  .replace(/&lt;/g, '<')
  .replace(/&gt;/g, '>');

function attr(tag, name) {
  const m = tag.match(new RegExp(`${name}\\s*=\\s*["']([^"']*)["']`, 'i'));
  return m ? decode(m[1]) : '';
}

export function parseBlogPost(html, sourcePath) {
  // 1. Extract Title
  const h1Match = html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i);
  let title = h1Match ? h1Match[1].replace(/<[^>]*>/g, '').trim() : 'Infrastructure & Project Insights';
  title = decode(title);

  // Strip starting brand prefixes for clean, SEO-friendly H1 headers (except when forming natural action sentences like "AARAA Infrastructure Welcomes/Conducts...")
  if (!/^AARAA Infrastructure\s+(?:Welcomes|Conducts)/i.test(title)) {
    title = title
      .replace(/^AARAA Infrastructure Pvt\. Ltd\. (?:Becomes|Undertakes|Secures|Commences)?\s*/i, '')
      .replace(/^Aaraa Infrastructure Pvt\. Ltd\. (?:Becomes|Undertakes|Secures|Commences)?\s*/i, '')
      .replace(/^AARAA Infrastructure's\s*/i, '')
      .replace(/^Aaraa Infrastructure's\s*/i, '')
      .replace(/^AARAA Infrastructure\s+(?:Awarded|Secures|Undertakes|Commences|Strengthens)\s*/i, '')
      .replace(/^Aaraa Infrastructure\s+(?:Awarded|Secures|Undertakes|Commences|Strengthens)\s*/i, '')
      .replace(/^AARAA Infrastructure\s*/i, '')
      .replace(/^Aaraa Infrastructure\s*/i, '')
      .trim();
  }
  if (title) {
    title = title.charAt(0).toUpperCase() + title.slice(1);
  }

  // 2. Extract Category
  // Look for the category badge
  const catMatch = html.match(/<span[^>]*class="[^"]*bg-primary\/10[^"]*"[^>]*>([\s\S]*?)<\/span>/i) ||
                   html.match(/<span class="[^"]*blog-card-cat[^"]*"[^>]*>([\s\S]*?)<\/span>/i) ||
                   html.match(/<span[^>]*class="[^"]*uppercase[^"]*"[^>]*>(Corporate\s*&(?:amp;)?\s*Culture)<\/span>/i);
  const category = catMatch ? catMatch[1].replace(/<[^>]*>/g, '').replace(/&amp;/g, '&').trim() : 'Infrastructure';

  // 3. Extract Subtitle
  const subMatch = html.match(/<p class="[^"]*text-secondary mb-8[^"]*">([\s\S]*?)<\/p>/i) || 
                   html.match(/<p class="[^"]*font-headline-md text-headline-md text-secondary[^"]*">([\s\S]*?)<\/p>/i) ||
                   html.match(/<p class="font-headline-md text-headline-md text-secondary[^"]*">([\s\S]*?)<\/p>/i) ||
                   html.match(/<p class="hero-subtitle[^"]*">([\s\S]*?)<\/p>/i);
  const subtitle = subMatch ? decode(subMatch[1].replace(/<[^>]*>/g, '').trim()) : '';

  // 4. Extract Meta Information
  const dateMatch = html.match(/Published\s*<\/p>[\s\S]*?<p class="[^"]*font-semibold[^"]*">([\s\S]*?)<\/p>/i) ||
                    html.match(/>Published<[\s\S]*?<p class="[^"]*font-semibold[^"]*">([\s\S]*?)<\/p>/i) ||
                    html.match(/Date<\/div>[\s\S]*?<div[^>]*>([\s\S]*?)<\/div>/i) ||
                    html.match(/<span[^>]*itemprop="datePublished"[^>]*>([\s\S]*?)<\/span>/i) ||
                    html.match(/"datePublished":\s*"([^"T]*)/i);
  const date = dateMatch ? dateMatch[1].replace(/<[^>]*>/g, '').trim() : 'November 2026';

  const readTimeMatch = html.match(/Read Time[\s\S]*?<p class="[^"]*font-semibold[^"]*">([\s\S]*?)<\/p>/i) ||
                        html.match(/(\d+\s*min\s*read)/i);
  const readTime = readTimeMatch ? (readTimeMatch[1] || readTimeMatch[0]).trim() : '4 min read';

  const locationMatch = html.match(/Location[\s\S]*?<p class="[^"]*font-semibold[^"]*">([\s\S]*?)<\/p>/i) ||
                        html.match(/Venue<\/div>[\s\S]*?<div[^>]*>([\s\S]*?)<\/div>/i) ||
                        html.match(/<span class="location-badge"[^>]*>([\s\S]*?)<\/span>/i);
  const location = locationMatch ? locationMatch[1].replace(/<[^>]*>/g, '').trim() : 'Chennai, India';

  // 5. Extract Hero Image
  // Find first big image or blog image
  const heroImageMatch = html.match(/<div class="[^"]*h-\[\d+px\][^"]*">[\s\S]*?<img[^>]*src="([^"]*)"/i) ||
                         html.match(/<img [^>]*src="([^"]*\/image\/blog\/[^"]*)"/i) ||
                         html.match(/<img class="[^"]*object-cover[^"]*" src="([^"]*)"[^>]*alt="[^"]*"/i) ||
                         html.match(/<video[^>]*poster="([^"]*)"/i) ||
                         html.match(/<meta property="og:image" content="([^"]*)"/i);
  let heroImage = heroImageMatch ? heroImageMatch[1] : '';
  if (heroImage.startsWith('..')) {
    heroImage = heroImage.substring(2);
  }
  if (heroImage && !heroImage.startsWith('/')) {
    heroImage = '/' + heroImage;
  }
  if (!heroImage || heroImage.includes('logo')) {
    heroImage = '/image-watermarked/project-item/project-item-12.jpg';
  }

  // 6. Extract Article HTML
  const articleMatch = html.match(/<article\b[^>]*>([\s\S]*?)<\/article>/i);
  let articleHtml = articleMatch ? articleMatch[1] : '';

  // Strip any residual <aside> tags from articleHtml to prevent un-styled TOC links in prose text
  articleHtml = articleHtml.replace(/<aside\b[^>]*>[\s\S]*?<\/aside>/gi, '');

  // 7. Extract Quote
  const quoteMatch = html.match(/<blockquote[^>]*>([\s\S]*?)<\/blockquote>/i);
  const quoteText = quoteMatch ? quoteMatch[1].replace(/<[^>]*>/g, '').trim() : '';
  const citeMatch = html.match(/<cite[^>]*>([\s\S]*?)<\/cite>/i);
  const quoteCite = citeMatch ? citeMatch[1].replace(/<[^>]*>/g, '').replace(/\s+/g, ' ').trim() : '';

  // 8. Helper to parse Heading & Description for Gallery Cards
  function parseHeadingAndDescription(rawAlt = '', src = '', cat = '') {
    let alt = decode(rawAlt).trim();
    if (!alt || alt.toLowerCase() === 'gallery image' || alt.toLowerCase().startsWith('image')) {
      const filename = path.basename(src, path.extname(src)).replace(/[-_]/g, ' ');
      alt = filename.charAt(0).toUpperCase() + filename.slice(1);
    }

    // Check for explicit separators: " - ", " – ", " — ", ": ", " | "
    const separators = [/ - /, / – /, / — /, /:\s*/, / \| /];
    for (const sep of separators) {
      if (sep.test(alt)) {
        const parts = alt.split(sep);
        if (parts.length >= 2 && parts[0].trim() && parts[1].trim()) {
          return {
            heading: parts[0].trim(),
            description: parts.slice(1).join(' - ').trim(),
            alt
          };
        }
      }
    }

    // Preposition split (e.g. "Site preparation and civil grading for 180 MWp Waaree project")
    const prepMatch = alt.match(/^(.*?)\s+(for|at|in|with|on)\s+(.*)$/i);
    if (prepMatch && prepMatch[1].trim().length >= 3) {
      const rawHeading = prepMatch[1].trim();
      const heading = rawHeading
        .split(' ')
        .map(w => (w.length > 2 ? w.charAt(0).toUpperCase() + w.slice(1) : w))
        .join(' ');
      return {
        heading,
        description: alt,
        alt
      };
    }

    const words = alt.split(/\s+/);
    if (words.length <= 4) {
      return {
        heading: alt,
        description: `${alt} during site execution for ${cat || 'AARAA Infrastructure project'}.`,
        alt
      };
    }

    const heading = words.slice(0, 4).map(w => (w.length > 2 ? w.charAt(0).toUpperCase() + w.slice(1) : w)).join(' ');
    return {
      heading,
      description: alt,
      alt
    };
  }

  // Extract Gallery Items (Images & Videos) in Document Order
  const searchHtmlForItems = articleHtml || html;
  const mediaItemRegex = /<(img|iframe|video)\b[^>]*>/gi;
  let mediaMatch;
  const galleryImages = [];

  while ((mediaMatch = mediaItemRegex.exec(searchHtmlForItems)) !== null) {
    const fullTag = mediaMatch[0];
    const tagName = mediaMatch[1].toLowerCase();

    if (tagName === 'img') {
      let src = attr(fullTag, 'src');
      if (!src) continue;
      if (src.startsWith('..')) src = src.substring(2);
      if (!src.startsWith('/')) src = '/' + src;
      
      // Ignore hero image, sidebar, author, turnstile or common logos
      if (!src.includes('logo') && !src.includes('brand') && !src.includes('avatar') && !src.includes('turnstile') && !src.includes('blog-post-') && !src.includes('raje') && src !== heroImage) {
        const parsedMeta = parseHeadingAndDescription(attr(fullTag, 'alt') || '', src, category);
        galleryImages.push({
          type: 'image',
          src,
          heading: parsedMeta.heading,
          description: parsedMeta.description,
          alt: parsedMeta.alt
        });
      }
    } else if (tagName === 'iframe' || tagName === 'video') {
      let src = attr(fullTag, 'src');
      if (!src) continue;
      if (src.startsWith('..')) src = src.substring(2);
      if (!src.startsWith('/') && !src.startsWith('http')) src = '/' + src;

      let cleanVideoSrc = src;
      if (cleanVideoSrc.includes('youtu.be/')) {
        const id = cleanVideoSrc.split('youtu.be/')[1]?.split('?')[0];
        cleanVideoSrc = `https://www.youtube.com/embed/${id}`;
      }

      const titleAttr = attr(fullTag, 'title') || attr(fullTag, 'alt') || 'KM Palace Construction Video Walkthrough';
      const parsedMeta = parseHeadingAndDescription(titleAttr, cleanVideoSrc, category);

      if (!galleryImages.some(item => item.src === cleanVideoSrc)) {
        galleryImages.push({
          type: 'video',
          src: cleanVideoSrc,
          heading: parsedMeta.heading || titleAttr,
          description: parsedMeta.description || titleAttr,
          alt: titleAttr,
          poster: attr(fullTag, 'data-poster') || attr(fullTag, 'poster') || null
        });
      }
    }
  }

  // Clean up standalone gallery <img> and <iframe> tags from articleHtml so they don't render twice in prose
  galleryImages.forEach(gItem => {
    const escapedSrc = gItem.src.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const removeMediaRegex = new RegExp(`<(?:img|iframe|video)\\b[^>]*src=["'](?:\\.\\.)?${escapedSrc}["'][^>]*>(?:<\\/(?:iframe|video)>)?`, 'gi');
    articleHtml = articleHtml.replace(removeMediaRegex, '');
  });

  // Strip leftover gallery section markup, containers, overlays and captions from articleHtml
  articleHtml = articleHtml
    .replace(/<section\b[^>]*id=["']gallery["'][^>]*>[\s\S]*?<\/section>/gi, '')
    .replace(/<div\b[^>]*class=["'][^"']*gallery-grid-container[^"']*["'][^>]*>[\s\S]*?<\/div>/gi, '')
    .replace(/<div\b[^>]*class=["'][^"']*gallery-grid[^"']*["'][^>]*>[\s\S]*?<\/div>/gi, '')
    .replace(/<div\b[^>]*class=["'][^"']*gallery-item[^"']*["'][^>]*>[\s\S]*?<\/div>/gi, '')
    .replace(/<div\b[^>]*class=["'][^"']*gallery-overlay[^"']*["'][^>]*>[\s\S]*?<\/div>/gi, '')
    .replace(/<span\b[^>]*class=["'][^"']*gallery-caption[^"']*["'][^>]*>[\s\S]*?<\/span>/gi, '')
    .replace(/<span\b[^>]*class=["'][^"']*gallery-tag[^"']*["'][^>]*>[\s\S]*?<\/span>/gi, '');

  // 9. Extract Table of Contents
  const tocLinks = [];
  const tocRegex = /<a class="[^"]*" href="#([^"]*)">([\s\S]*?)<\/a>/gi;
  let tocMatch;
  while ((tocMatch = tocRegex.exec(html)) !== null) {
    const text = tocMatch[2].replace(/<[^>]*>/g, '').trim();
    if (text && !text.includes('Recent Stories') && !text.includes('Explore')) {
      tocLinks.push({
        id: tocMatch[1],
        title: text
      });
    }
  }

  // 10. Extract Video (if any iframe or video tag exists)
  const videoMatch = html.match(/<iframe[^>]*src="([^"]*)"[^>]*>/i);
  let videoSrc = videoMatch ? videoMatch[1] : (html.match(/<source[^>]*src="([^"]*)"/i)?.[1] || html.match(/<video[^>]*src="([^"]*)"/i)?.[1] || null);

  if (videoSrc) {
    if (videoSrc.startsWith('..')) videoSrc = videoSrc.substring(2);
    if (!videoSrc.startsWith('/') && !videoSrc.startsWith('http')) videoSrc = '/' + videoSrc;
  }

  const videoPosterMatch = html.match(/<video[^>]*poster="([^"]*)"/i);
  const videoPoster = videoPosterMatch ? videoPosterMatch[1] : null;

  const videoHeadingMatch = html.match(/<video[^>]*data-heading="([^"]*)"/i) || html.match(/<h2[^>]*class="[^"]*video-heading[^"]*"[^>]*>([\s\S]*?)<\/h2>/i);
  let videoHeading = videoHeadingMatch ? (videoHeadingMatch[1] || '').replace(/<[^>]*>/g, '').trim() : null;
  if (!videoHeading && videoSrc && videoSrc.includes('mens-day')) {
    videoHeading = "AARAA Men's Day Celebration 2026";
  }

  const videoAspect = (html.includes('data-aspect="16/9"') || html.includes('aspect-video') || (videoSrc && videoSrc.includes('mens-day')) || (!html.includes('aspect-ratio: 9/16') && !html.includes('aspect-ratio:9/16'))) ? '16/9' : '9/16';
  const videoDuration = (videoSrc && videoSrc.includes('mens-day')) ? 'PT47S' : null;

  // Clean raw embedded video block from articleHtml if videoSrc was extracted, preventing duplicate rendering
  if (videoSrc) {
    articleHtml = articleHtml.replace(/<div\b[^>]*>(?:(?!<div\b)[\s\S])*?<video\b[\s\S]*?<\/video>(?:(?!<\/div\b)[\s\S])*?<\/div>/gi, '');
    articleHtml = articleHtml.replace(/<div\b[^>]*class="[^"]*reveal-up[^"]*"[^>]*>\s*<\/div>/gi, '');
  }

  const heroMeta = getDimensions(heroImage);
  const heroWidth = heroMeta?.width || 1200;
  const heroHeight = heroMeta?.height || 675;

  const enrichedGallery = galleryImages.slice(0, 25).map(item => {
    const d = getDimensions(item.src);
    return {
      ...item,
      width: d?.width || 1200,
      height: d?.height || 675
    };
  });

  const finalArticleHtml = enrichArticleImages(articleHtml);

  return {
    sourcePath,
    title,
    category,
    subtitle,
    date,
    readTime,
    location,
    heroImage,
    heroWidth,
    heroHeight,
    quoteText,
    quoteCite,
    galleryImages: enrichedGallery,
    tocLinks,
    videoSrc,
    videoPoster,
    videoHeading,
    videoAspect,
    videoDuration,
    articleHtml: finalArticleHtml
  };
}
