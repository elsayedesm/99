import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { resolve } from 'node:path';
import {
  getCampaignResultSeedFallback,
  initialCampaignResultSeeds,
  validateCampaignResultPayload
} from '../campaign-results.js';

test('built-in campaign result seeds use valid, existing local images', () => {
  assert.equal(initialCampaignResultSeeds.length, 3);

  for (const seed of initialCampaignResultSeeds) {
    const filename = decodeURIComponent(seed.image.split('/').pop());
    assert.equal(existsSync(resolve('public', 'seeds', filename)), true);
    assert.equal(validateCampaignResultPayload(seed).error, undefined);
  }
});

test('campaign result fallback keeps the built-in cards in a stable order', () => {
  const fallback = getCampaignResultSeedFallback();
  assert.deepEqual(fallback.map(seed => seed.sortOrder), [0, 1, 2]);

  fallback[0].captionAr = 'Changed locally';
  assert.notEqual(getCampaignResultSeedFallback()[0].captionAr, 'Changed locally');
});

test('normalizes campaign result text and applies the default display order', () => {
  const result = validateCampaignResultPayload({
    image: '/api/media/123e4567-e89b-12d3-a456-426614174000',
    captionAr: ' نتيجة الحملة ',
    captionEn: ''
  });

  assert.deepEqual(result, {
    value: {
      image: '/api/media/123e4567-e89b-12d3-a456-426614174000',
      captionAr: 'نتيجة الحملة',
      captionEn: '',
      descriptionAr: '',
      descriptionEn: '',
      sortOrder: 0
    }
  });
});

test('rejects unsafe images and empty bilingual captions', () => {
  assert.equal(validateCampaignResultPayload({
    image: 'javascript:alert(1)',
    captionAr: 'نتيجة',
    captionEn: ''
  }).error, 'Invalid campaign result image');

  assert.equal(validateCampaignResultPayload({
    image: '/seeds/%2e%2e%2f.env',
    captionAr: 'نتيجة',
    captionEn: ''
  }).error, 'Invalid campaign result image');

  assert.equal(validateCampaignResultPayload({
    image: 'https://example.com/result.webp',
    captionAr: ' ',
    captionEn: ''
  }).error, 'Enter at least one caption under 2000 characters');
});

test('rejects captions and sort orders outside the supported limits', () => {
  const payload = {
    image: 'https://example.com/result.webp',
    captionAr: 'نتيجة',
    captionEn: ''
  };

  assert.equal(validateCampaignResultPayload({
    ...payload,
    captionAr: 'x'.repeat(2001)
  }).error, 'Enter at least one caption under 2000 characters');
  assert.equal(validateCampaignResultPayload({
    ...payload,
    sortOrder: 1.5
  }).error, 'Invalid campaign result order');
});

test('normalizes bilingual descriptions and rejects invalid descriptions', () => {
  const payload = {
    image: 'https://example.com/result.webp',
    captionAr: 'نتيجة',
    captionEn: '',
    descriptionAr: '  تفاصيل بالعربية  ',
    descriptionEn: '  English details  '
  };

  assert.deepEqual(validateCampaignResultPayload(payload).value, {
    image: 'https://example.com/result.webp',
    captionAr: 'نتيجة',
    captionEn: '',
    descriptionAr: 'تفاصيل بالعربية',
    descriptionEn: 'English details',
    sortOrder: 0
  });
  assert.equal(validateCampaignResultPayload({
    ...payload,
    descriptionEn: 'x'.repeat(5001)
  }).error, 'Descriptions must be under 5000 characters');
  assert.equal(validateCampaignResultPayload({
    ...payload,
    descriptionAr: 42
  }).error, 'Descriptions must be under 5000 characters');
});
