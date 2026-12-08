import test from 'node:test';
import assert from 'node:assert/strict';
import {
  SITE_URL,
  SITE_NAME,
  DEFAULT_OG_IMAGE,
  createPageMetadata,
} from '../src/lib/seo.ts';

test('SITE_URL uses canonical https://www.minis-kitchen.com domain', () => {
  assert.equal(SITE_URL, 'https://www.minis-kitchen.com');
});

test('createPageMetadata builds canonical and Open Graph URLs while preserving defaults', () => {
  const metadata = createPageMetadata({
    title: "Food Menu | Mini's Kitchen Belgium",
    description: 'Browse authentic Indian dishes.',
    path: '/menu',
  });

  assert.equal(metadata.title, "Food Menu | Mini's Kitchen Belgium");
  assert.equal(metadata.description, 'Browse authentic Indian dishes.');
  assert.equal(metadata.alternates?.canonical, '/menu');
  assert.equal(metadata.openGraph?.url, '/menu');
  assert.equal(metadata.openGraph?.siteName, SITE_NAME);
  assert.deepEqual(metadata.openGraph?.images, [DEFAULT_OG_IMAGE]);
});
