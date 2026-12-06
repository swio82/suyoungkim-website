import { mkdir, writeFile } from 'node:fs/promises';

const account = 'sdanieldrawing';
const accountId = '17841408227796684';
const api = 'https://graph.facebook.com/v27.0/';
const imageDirectory = 'images/drawings/instagram';
const token = process.env.INSTAGRAM_ACCESS_TOKEN;

async function graph(path, fields, options = {}) {
  const url = new URL(path, api);
  url.search = new URLSearchParams({ fields, ...options });
  let response;
  try {
    response = await fetch(url, {
      headers: { Authorization: `Bearer ${token}` },
      redirect: 'error',
      signal: AbortSignal.timeout(15000),
    });
  } catch {
    throw new Error('Instagram API connection failed.');
  }
  if (!response.ok) {
    const error = await response.json().catch(() => null);
    const code = error?.error?.code;
    const subcode = error?.error?.error_subcode;
    const details = [code, subcode].filter(Number.isInteger).join('/');
    throw new Error(`Instagram API returned HTTP ${response.status}${details ? ` (Meta ${details})` : ''}.`);
  }
  return response.json();
}

async function sync() {
  if (!token) throw new Error('INSTAGRAM_ACCESS_TOKEN is required.');
  const profile = await graph(accountId, 'username');
  if (profile.username?.toLowerCase() !== account) {
    throw new Error(`The token must belong to @${account}.`);
  }
  const media = new Map();
  const seenCursors = new Set();
  let after;
  do {
    const { data, paging } = await graph(
      `${accountId}/media`,
      'id,media_type,media_url,permalink,children{media_type,media_url}',
      after ? { limit: '50', after } : { limit: '50' },
    );
    if (!Array.isArray(data)) throw new Error('Instagram did not return a post list.');
    for (const post of data) media.set(post.id, post);
    after = paging?.next ? paging.cursors?.after : undefined;
    if (paging?.next && (!after || seenCursors.has(after))) {
      throw new Error('Instagram did not return a new pagination cursor.');
    }
    if (after) seenCursors.add(after);
  } while (after);

  const posts = [...media.values()].flatMap((post) => {
    const image = post.media_type === 'IMAGE' ? post :
      post.media_type === 'CAROUSEL_ALBUM' ? post.children?.data?.find((item) => item.media_type === 'IMAGE') : null;
    if (!image?.media_url || !/^\d+$/.test(post.id) || !/^https:\/\/www\.instagram\.com\/p\/[\w-]+\/?$/.test(post.permalink)) return [];
    const url = new URL(image.media_url);
    if (url.protocol !== 'https:' || !/\.(cdninstagram\.com|fbcdn\.net)$/.test(url.hostname)) return [];
    return [{ id: post.id, url, postUrl: post.permalink }];
  });
  if (!posts.length) throw new Error('No Instagram image posts were eligible for the gallery.');

  await mkdir(`public/${imageDirectory}`, { recursive: true });
  const drawings = [];
  for (const { id, url, postUrl } of posts) {
    const response = await fetch(url, { redirect: 'error', signal: AbortSignal.timeout(15000) });
    const contentType = response.headers.get('content-type')?.split(';')[0];
    const extension = { 'image/jpeg': 'jpg', 'image/png': 'png', 'image/webp': 'webp' }[contentType];
    if (!response.ok || !extension) throw new Error('An artwork image could not be retrieved.');
    const image = `${imageDirectory}/${id}.${extension}`;
    await writeFile(`public/${image}`, Buffer.from(await response.arrayBuffer()));
    drawings.push({ image, alt: `Drawing by Suyoung Kim on Instagram`, postUrl });
  }
  await writeFile('src/data/instagram-drawings.json', JSON.stringify(drawings, null, 2));
  console.log(`Synced ${drawings.length} Instagram image posts.`);
}

sync().catch((error) => {
  console.error(error instanceof Error ? error.message : 'Instagram sync failed.');
  process.exitCode = 1;
});
