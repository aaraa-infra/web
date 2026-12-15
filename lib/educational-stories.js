import fs from 'node:fs';
import path from 'node:path';

const EDU_SLUG_PATTERN =
  /school|college|university|polytechnic|academic|academia|internship|gmit|srm|vibgyor|orchids|adarsh|dharmambal|adhiparasakthi|boat-apprenticeship/i;

function classifyStory(slug, title) {
  const text = `${slug} ${title}`.toLowerCase();
  if (/orchids|adarsh|vibgyor|school/.test(text)) return 'School Project';
  if (/srm|university/.test(text)) return 'University Project';
  if (/polytechnic|gmit|adhiparasakthi|dharmambal|internship|mou|academia|boat/.test(text)) {
    return 'Academic Collaboration';
  }
  return 'Educational Infrastructure';
}

export function getEducationalStories() {
  const blogDir = path.join(process.cwd(), 'legacy-pages', 'blog');
  if (!fs.existsSync(blogDir)) return [];

  const files = fs
    .readdirSync(blogDir)
    .filter((file) => file.endsWith('.html') && EDU_SLUG_PATTERN.test(file));

  const seenCanonicals = new Set();
  const stories = [];

  for (const file of files) {
    const html = fs.readFileSync(path.join(blogDir, file), 'utf8');
    const h1Match = html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i);
    const title = h1Match
      ? h1Match[1].replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim()
      : file.replace('.html', '').replace(/-/g, ' ');

    const canonicalMatch = html.match(/rel=["']canonical["'][^>]*href=["']([^"']+)["']/i);
    const canonical = canonicalMatch ? canonicalMatch[1].trim() : '';

    if (canonical && seenCanonicals.has(canonical)) {
      continue;
    }
    if (canonical) {
      seenCanonicals.add(canonical);
    }

    const slug = `/blog/${file.replace('.html', '')}`;
    const imgMatches = [...html.matchAll(/<img[^>]*src=["']([^"']+)["']/gi)];
    let image = '';
    for (const m of imgMatches) {
      let src = m[1].trim();
      if (src.startsWith('https://aaraainfrastructure.com/')) {
        src = src.replace('https://aaraainfrastructure.com', '');
      }
      if (!/logo\.png/i.test(src) && !src.startsWith('data:')) {
        image = src;
        break;
      }
    }
    if (!image) {
      if (/vibgyor/i.test(slug)) {
        image = '/image/blog/vibgyor-pune-home-thumb.png';
      } else if (/srm/i.test(slug)) {
        image = '/image/blog/srm_green_pearl.webp';
      } else {
        image = '/image/blog/industry-academia-mou/industry-academia-mou-banner.jpg';
      }
    }

    stories.push({
      slug,
      href: canonical || slug,
      title,
      category: classifyStory(slug, title),
      image,
    });
  }

  return stories;
}
