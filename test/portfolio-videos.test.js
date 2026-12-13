import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { initialData } from '../data.js';

test('bundled portfolio videos use local MP4 assets supported by mobile browsers', () => {
  const localVideos = initialData.works.filter(work => work.videoUrl?.startsWith('/videos/'));
  assert.equal(localVideos.length, 3);

  for (const work of localVideos) {
    assert.match(work.videoUrl, /\.mp4$/i);
    const filename = decodeURIComponent(work.videoUrl.split('/').pop());
    assert.equal(existsSync(resolve('public', 'videos', filename)), true);
  }
});
