const { BLOG_POSTS } = require('./blogData.cjs');
const SCHEDULED_BLOGS = BLOG_POSTS;

const stripMarkup = (value = '') => String(value)
  .replace(/<[^>]*>/g, ' ')
  .replace(/&(?:nbsp|amp|quot|#39|lt|gt);/g, ' ')
  .replace(/https?:\/\/\S+/g, ' ');
const words = (value) => stripMarkup(value).trim().split(/\s+/).filter(Boolean).length;
const normalized = (value) => String(value || '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
const titleMap = new Map();
const findings = [];
for (const post of SCHEDULED_BLOGS) {
  const title = normalized(post.title);
  const previous = titleMap.get(title) || [];
  previous.push(post.slug);
  titleMap.set(title, previous);
  const count = words(`${post.excerpt || ''} ${post.content || post.body || ''}`);
  if (count < 500) findings.push({ type: 'short-content-review', slug: post.slug, words: count });
  if (String(post.slug || '').length > 80) findings.push({ type: 'long-slug-review', slug: post.slug, chars: post.slug.length });
}
for (const [title, slugs] of titleMap) {
  if (slugs.length > 1) findings.push({ type: 'duplicate-title-review', title, slugs });
}
console.log(`Reviewed ${SCHEDULED_BLOGS.length} scheduled posts; ${findings.length} editorial findings.`);
for (const finding of findings) console.log(JSON.stringify(finding));
if (!findings.length) console.log('No review candidates found.');
