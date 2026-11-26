/**
 * Shared time-gated release helper for generateSitemap.cjs and prerender.cjs.
 * Legacy (non-gated) posts remain live so existing indexed URLs never drop abruptly,
 * while newly scheduled drip articles (`releaseGated: true`) unlock strictly once
 * their `scheduledPublishTime` <= `refDate`.
 */
function isBlogReleased(blog, refMs = Date.now(), includeAll = false) {
  if (!blog) return false;
  if (includeAll || !blog.releaseGated || !blog.scheduledPublishTime) return true;
  const pubMs = new Date(blog.scheduledPublishTime).getTime();
  return Number.isNaN(pubMs) ? true : pubMs <= refMs;
}

function compareBlogsByRelease(a, b, refMs) {
  const rawA = a.scheduledPublishTime ? new Date(a.scheduledPublishTime).getTime() : 0;
  const rawB = b.scheduledPublishTime ? new Date(b.scheduledPublishTime).getTime() : 0;
  const tA = Number.isNaN(rawA) ? 0 : rawA;
  const tB = Number.isNaN(rawB) ? 0 : rawB;
  const dueA = tA <= refMs;
  const dueB = tB <= refMs;
  if (dueA !== dueB) return dueA ? -1 : 1;
  return dueA ? tB - tA : tA - tB;
}

function getReleasedBlogs(allBlogs, refDate = new Date(), includeAll = false) {
  const refMs = refDate instanceof Date ? refDate.getTime() : Number(refDate);
  const filtered = (allBlogs || []).filter((b) => isBlogReleased(b, refMs, includeAll));
  return filtered.sort((a, b) => compareBlogsByRelease(a, b, refMs));
}

module.exports = {
  isBlogReleased,
  getReleasedBlogs,
};
