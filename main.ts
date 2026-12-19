// Entry program for boost-x-daily-20261218-2000.
// The scored entry is the list of X quote posts in POSTS.json;
// this program simply copies that list to the output directory.
import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const sourceDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const parsed = JSON.parse(readFileSync(join(sourceDir, 'POSTS.json'), 'utf8'));
const posts: unknown = parsed.posts;
if (!Array.isArray(posts) || posts.length < 1 || posts.length > 4) {
  throw new Error('POSTS.json must list 1 to 4 posts');
}
const pattern = /^https:\/\/(x|twitter)\.com\/[A-Za-z0-9_]+\/status\/\d+$/;
for (const post of posts) {
  if (typeof post !== 'string' || !pattern.test(post)) {
    throw new Error(`not an X status URL: ${String(post)}`);
  }
}
if (new Set(posts).size !== posts.length) {
  throw new Error('POSTS.json lists a post twice');
}

mkdirSync(outputDir, { recursive: true });
copyFileSync(join(sourceDir, 'POSTS.json'), join(outputDir, 'POSTS.json'));
