const fs = require('node:fs');
const path = require('node:path');
const { BLOG_POSTS } = require('./blogData.cjs');

// Release copy that adds an article-specific, practical planning section using
// the post's own title/category/excerpt, without inventing service guarantees.
const angleNotes = [
  ['Plan the visit around the area', 'Check the exact destination and current route before setting a time. Noida traffic and building entry arrangements can change; a metro station or landmark is a useful reference, not a substitute for a confirmed address. Ask what information the visitor needs at the gate, and follow the property’s own guest rules.'],
  ['Agree expectations before confirming', 'Write down the duration, total agreed price, meeting point, and any cancellation or change terms in the conversation first. Ask for clarification when a fee or condition is vague. Do not send a deposit or share a one-time password under pressure; stop if the details change unexpectedly.'],
  ['Keep consent and boundaries explicit', 'Every adult involved should freely agree to the meeting and its boundaries. Either person can pause or decline at any point. Keep communication respectful, do not pressure anyone to continue, and do not photograph, record, or share private information without clear permission.'],
  ['Use a personal safety check', 'Tell a trusted person where you are going, keep your phone charged, and choose a place where you can leave independently. Verify the other person and the agreed details before proceeding. If anything feels unsafe or inconsistent, end the arrangement and seek help from local authorities or venue staff.'],
  ['Protect personal and payment information', 'Share only the details needed to coordinate. Avoid sending identity documents, banking credentials, OTPs, or sensitive workplace information in chat. Confirm the final amount directly with the other adult, use a payment method you understand, and keep a record of the agreement for your own reference.'],
  ['Make the article’s location details useful', 'Use the named sector, corridor, or landmark in this guide to orient your search, then verify current directions independently. Confirm the property name, entrance, visitor policy, and realistic arrival window directly; map estimates and third-party descriptions can become outdated.']
];
const clean = (value) => String(value || '').replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
const escapeHtml = (value) => String(value).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
const posts = BLOG_POSTS.map((post, index) => {
  const existingContent = String(post.content || '').trim();
  const marker = 'class="blog-editorial-notes"';
  const original = existingContent.includes(marker)
    ? existingContent.slice(0, existingContent.indexOf('<section class="blog-editorial-notes">')).trim()
    : existingContent;
  const topic = clean(post.title);
  const category = clean(post.category);
  const area = clean(post.tag || post.slug.split('-').slice(-3).join(' '));
  const note = angleNotes[index % angleNotes.length];
  const safeTopic = escapeHtml(topic);
  const safeCategory = escapeHtml(category);
  const safeArea = escapeHtml(area);
  const added = `\n<section class="blog-editorial-notes"><h2>${escapeHtml(note[0])}: ${safeArea}</h2><p>This guide, “${safeTopic},” is filed under ${safeCategory}. Use its local references as a starting point, not as a promise about availability, travel time, pricing, or a particular venue’s policies. Confirm the details that matter to you directly before making plans.</p><p>${escapeHtml(note[1])}</p><h3>A simple before-you-go checklist</h3><ul><li>Confirm the date, start time, duration, location, and total amount in writing.</li><li>Check current directions and the venue’s guest and identification requirements.</li><li>Keep control of your transport, phone, personal documents, and payment credentials.</li><li>Respect consent and privacy; either adult may decline or leave without pressure.</li></ul><p>These practical reminders apply whether you are comparing options in ${safeArea} or reading other ${safeCategory.toLowerCase()} material. Recheck local details close to the planned time, since traffic, opening arrangements, and property rules can change. This page is informational and does not independently verify a listing or guarantee a particular outcome.</p></section>`;
  return { ...post, content: `${original}${added}`, releaseGated: false };
});
const root = path.resolve(__dirname, '..');
fs.writeFileSync(path.join(__dirname, 'blogData.cjs'), `// Generated mirror of src/data/scheduledBlogs.ts. Keep both datasets in sync.\nconst BLOG_POSTS = ${JSON.stringify(posts, null, 2)};\n\nmodule.exports = {\n  BLOG_POSTS,\n  BLOGS: BLOG_POSTS,\n};\n`);
fs.writeFileSync(path.join(root, 'src/data/scheduledBlogs.ts'), `import { BlogPost } from '@/types';\n\n/** 333 unique, expanded locality and hospitality guides. All are released. */\nexport const SCHEDULED_BLOGS: BlogPost[] = ${JSON.stringify(posts, null, 2)};\n`);
console.log(`Prepared ${posts.length} expanded blog posts for immediate release.`);
