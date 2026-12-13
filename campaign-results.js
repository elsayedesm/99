export const initialCampaignResultSeeds = [
  {
    id: '0cc1d361-70ca-4fd8-86c0-69ed49f1c001',
    image: `/seeds/${encodeURIComponent('WhatsApp Image 2026-12-12 at 3.11.54 PM_result.webp')}`,
    captionAr: 'حملة رمضان للعمرة - الأستاذ للسياحة',
    captionEn: 'Ramadan Umrah Campaign - Alostaz Travel',
    descriptionAr: 'حققت حملة رسائل رمضان للعمرة 761 محادثة بدأت، بمتوسط تكلفة 2.08 جنيه للمحادثة وإنفاق إعلاني إجمالي 1,580 جنيهًا.',
    descriptionEn: 'The Ramadan Umrah messaging campaign generated 761 conversations at an average cost of EGP 2.08 per conversation, with total ad spend of EGP 1,580.',
    sortOrder: 0
  },
  {
    id: '0cc1d361-70ca-4fd8-86c0-69ed49f1c002',
    image: `/seeds/${encodeURIComponent('WhatsApp Image 2026-12-12 at 3.12.58 PM_result.webp')}`,
    captionAr: 'حملة رسائل ريلز - كريسبي بوم',
    captionEn: 'Crispy Boom Reel Messaging Campaign',
    descriptionAr: 'حققت حملة كريسبي بوم 169 محادثة بدأت، بمتوسط تكلفة 4.41 جنيه للمحادثة وإنفاق إعلاني إجمالي 745.27 جنيهًا.',
    descriptionEn: 'The Crispy Boom campaign generated 169 conversations at an average cost of EGP 4.41 per conversation, with total ad spend of EGP 745.27.',
    sortOrder: 1
  },
  {
    id: '0cc1d361-70ca-4fd8-86c0-69ed49f1c003',
    image: `/seeds/${encodeURIComponent('WhatsApp Image 2026-12-12 at 3.14.28 PM_result.webp')}`,
    captionAr: 'حملة رسائل السلطان - 6 أكتوبر',
    captionEn: 'El Soltan 6th of October Messaging Campaign',
    descriptionAr: 'حققت حملة السلطان في 6 أكتوبر 229 محادثة بدأت، بمتوسط تكلفة 1.98 جنيه للمحادثة وإنفاق إعلاني إجمالي 452.31 جنيهًا.',
    descriptionEn: 'The El Soltan 6th of October campaign generated 229 conversations at an average cost of EGP 1.98 per conversation, with total ad spend of EGP 452.31.',
    sortOrder: 2
  }
];

export const getCampaignResultSeedFallback = () =>
  initialCampaignResultSeeds.map(seed => ({ ...seed }));

export const validateCampaignResultPayload = (payload) => {
  if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
    return { error: 'Invalid campaign result data' };
  }

  const image = typeof payload.image === 'string' ? payload.image.trim() : '';
  const captionEn = typeof payload.captionEn === 'string' ? payload.captionEn.trim() : '';
  const captionAr = typeof payload.captionAr === 'string' ? payload.captionAr.trim() : '';
  const descriptionEn = payload.descriptionEn === undefined
    ? ''
    : typeof payload.descriptionEn === 'string' ? payload.descriptionEn.trim() : null;
  const descriptionAr = payload.descriptionAr === undefined
    ? ''
    : typeof payload.descriptionAr === 'string' ? payload.descriptionAr.trim() : null;
  const sortOrder = payload.sortOrder === undefined ? 0 : payload.sortOrder;

  let validImage =
    /^\/api\/media\/[0-9a-f-]{36}$/i.test(image) ||
    /^\/seeds\/[A-Za-z0-9._()-]+(?:%20[A-Za-z0-9._()-]+)*$/i.test(image);
  if (!validImage && image.length <= 2048) {
    try {
      const url = new URL(image);
      validImage = (url.protocol === 'http:' || url.protocol === 'https:') && Boolean(url.hostname);
    } catch {
      validImage = false;
    }
  }

  if (!image || image.length > 2048 || !validImage) {
    return { error: 'Invalid campaign result image' };
  }
  if (captionEn.length > 2000 || captionAr.length > 2000 || (!captionEn && !captionAr)) {
    return { error: 'Enter at least one caption under 2000 characters' };
  }
  if (
    descriptionEn === null ||
    descriptionAr === null ||
    descriptionEn.length > 5000 ||
    descriptionAr.length > 5000
  ) {
    return { error: 'Descriptions must be under 5000 characters' };
  }
  if (!Number.isSafeInteger(sortOrder) || sortOrder < 0 || sortOrder > 10000) {
    return { error: 'Invalid campaign result order' };
  }

  return { value: { image, captionEn, captionAr, descriptionEn, descriptionAr, sortOrder } };
};
