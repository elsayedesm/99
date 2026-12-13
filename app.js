// SHOT Marketing Agency - Master JavaScript Engine (Updated with High-End Admin Table Rows)

import { initialData } from './data.js';
import { getCampaignResultSeedFallback } from './campaign-results.js';

// --- `State` Management ---
const STORAGE_KEY = 'shot_agency_data';
const BUNDLED_PORTFOLIO_SEEDS_VERSION = 7;
const BUNDLED_PORTFOLIO_SEED_IDS = new Set([
  'project-padel-el-aqrab',
  'project-berri-kids-room',
  'project-crispy-boom-world-cup',
  'design-one-furniture-home',
  'design-shell-helix-offer',
  'design-planb-breakfast'
]);
const RETIRED_PORTFOLIO_SEED_IDS = new Set(['project-every-pull']);
const LEGACY_VIDEO_URLS = new Map([
  [`/videos/${encodeURIComponent('أجمد ملعب Padel في مول العقرب🔥.webm')}`, '/videos/al-aqrab-padel.mp4'],
  [`/videos/${encodeURIComponent('غرفة اطفال بيري.webm')}`, '/videos/berri-kids-room.mp4'],
  [`/videos/${encodeURIComponent('عروض المونديال من كريسبي بوم.. مبتصدش⚽.webm')}`, '/videos/crispy-boom-world-cup.mp4']
]);

let appData = loadInitialData();
let lang = 'ar';
let theme = localStorage.getItem('shot_theme') || 'dark'; // Default Dark

// Page Router `State`
let currentView = getInitialView(); // 'home' | 'about' | 'works' | 'clients' | 'team' | 'plans' | 'contacts' | 'admin'
if ('scrollRestoration' in window.history) {
  window.history.scrollRestoration = 'manual';
}

let currentFilter = 'all';
let isMobileNavOpen = false;

// Admin Security & Dashboard `State`
let isAdminAuthenticated = false;
let activeAdminTab = 'overview';
let isAdminMobileNavOpen = false;
let campaignResultItems = getCampaignResultSeedFallback();
let campaignResultEditingId = null;
let campaignResultImageFile = null;
let campaignResultImagePreview = '';
let teamEditingId = null;
let teamImageFile = null;
let teamImagePreview = '';
let logoClickCount = 0;
let logoClickTimer = null;
let scrollRevealObserver = null;

const bundledClientLogoFiles = [
  '669706530_122108342685279335_5289132099115957204_n copy.webp',
  '844394464_1456476196424685_8369739374141327851_n copy.webp',
  'Asset 1@4x (2).webp',
  'Asset 1@4x (4).webp',
  'Asset 1@4x(1).webp',
  'Emkan.webp',
  'Gadallah.webp',
  'Layer 0 copy.webp',
  'Layer 0 copy1.webp',
  'Layer 1 copy.webp',
  'Pizza Taste.webp',
  'logo (2).webp',
  'logo(1).webp',
  'logo.webp',
  'profile copy.webp',
  'profile copy1.webp',
  'بروفايل copy1 copy1.webp'
].map((filename, index) => ({
  id: `bundled-client-logo-${index + 1}`,
  image: `/logos/${encodeURI(filename)}`
}));

function normalizeBrandText(value) {
  if (typeof value !== 'string') return value;
  return value.replace(/\bSHOT\b/gi, 'Ninety Nine').replace(/\bshot\b/gi, 'Ninety Nine');
}

function escapeHtml(value) {
  return String(value == null ? '' : value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function isSvgImage(file) {
  return file.type.toLowerCase() === 'image/svg+xml' || /\.svg$/i.test(file.name);
}

function getSafeProjectUrl(value) {
  if (value == null || value === '') return '';
  if (typeof value !== 'string') return null;

  const trimmedValue = value.trim();
  if (!trimmedValue) return '';

  try {
    const url = new URL(trimmedValue);
    return url.protocol === 'http:' || url.protocol === 'https:' ? url.href : null;
  } catch {
    return null;
  }
}

function sanitizeStoredBranding(data) {
  if (!data || typeof data !== 'object') return data;

  if (Array.isArray(data)) {
    return data.map(item => sanitizeStoredBranding(item));
  }

  Object.keys(data).forEach((key) => {
    const value = data[key];
    if (typeof value === 'string') {
      data[key] = normalizeBrandText(value);
    } else if (value && typeof value === 'object') {
      data[key] = sanitizeStoredBranding(value);
    }
  });

  return data;
}

function loadInitialData() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved) {
    try {
      const parsed = JSON.parse(saved);
      const normalized = hydrateAppData(sanitizeStoredBranding(parsed));
      if (JSON.stringify(normalized) !== saved) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(normalized));
      }
      return normalized;
    } catch (e) {
      console.error('Error parsing storage data', e);
    }
  }
  return hydrateAppData(sanitizeStoredBranding(JSON.parse(JSON.stringify(initialData))));
}

function saveLocalData() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(appData));
    return true;
  } catch (e) {
    console.warn('localStorage quota exceeded', e);
    return false;
  }
}

window.addEventListener('storage', (event) => {
  if (event.key !== STORAGE_KEY || !event.newValue) return;

  try {
    const parsed = JSON.parse(event.newValue);
    appData = hydrateAppData(sanitizeStoredBranding(parsed));
    renderApp();
  } catch (error) {
    console.error('Error syncing data from another tab', error);
  }
});

async function syncAppDataFromApi() {
  try {
    const response = await fetch(`${ADMIN_API_BASE}/api/site-content`, { cache: 'no-store' });
    if (!response.ok) {
      return false;
    }

    const data = await response.json();
    if (!data?.data) {
      return false;
    }

    appData = hydrateAppData(sanitizeStoredBranding(data.data));
    saveLocalData();
    return true;
  } catch (error) {
    console.warn('Remote data sync unavailable:', error.message || error);
    return false;
  }
}

async function syncCampaignResultsFromApi() {
  try {
    const response = await fetch(`${ADMIN_API_BASE}/api/campaign-results`, { cache: 'no-store' });
    const payload = await response.json();
    if (!response.ok) throw new Error(payload.message || `Request failed (${response.status})`);
    if (!Array.isArray(payload.results)) throw new Error('Invalid campaign results response');
    campaignResultItems = payload.results;
    return true;
  } catch (error) {
    console.warn('Campaign results sync unavailable:', error.message || error);
    campaignResultItems = getCampaignResultSeedFallback();
    return false;
  }
}

// --- IndexedDB Media Storage (for large video/image files) ---
const IDB_NAME = 'shot_media_db';
const IDB_STORE = 'media';
const mediaUrlCache = new Map();
let mediaCacheReady = false;

function openMediaDB() {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(IDB_NAME, 1);
    req.onupgradeneeded = () => req.result.createObjectStore(IDB_STORE);
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

async function idbPut(key, blob) {
  const db = await openMediaDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(IDB_STORE, 'readwrite');
    tx.objectStore(IDB_STORE).put(blob, key);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

async function idbGet(key) {
  const db = await openMediaDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(IDB_STORE, 'readonly');
    const req = tx.objectStore(IDB_STORE).get(key);
    req.onsuccess = () => resolve(req.result || null);
    req.onerror = () => reject(req.error);
  });
}

function isIdbRef(url) {
  return typeof url === 'string' && url.startsWith('idb:');
}

function idbKeyFromRef(ref) {
  return ref.replace(/^idb:/, '');
}

function dataUrlToBlob(dataUrl) {
  const [header, base64] = dataUrl.split(',');
  const mime = (header.match(/:(.*?);/) || [])[1] || 'application/octet-stream';
  const binary = atob(base64);
  const arr = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) arr[i] = binary.charCodeAt(i);
  return new Blob([arr], { type: mime });
}

async function storeMediaBlob(blobOrFile) {
  const key = `media-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
  await idbPut(key, blobOrFile);
  const ref = `idb:${key}`;
  const blobUrl = URL.createObjectURL(blobOrFile instanceof Blob ? blobOrFile : blobOrFile);
  mediaUrlCache.set(ref, blobUrl);
  return ref;
}

async function cacheMediaRef(ref) {
  if (!isIdbRef(ref)) return ref;
  if (mediaUrlCache.has(ref)) return mediaUrlCache.get(ref);
  const blob = await idbGet(idbKeyFromRef(ref));
  if (blob) {
    const url = URL.createObjectURL(blob);
    mediaUrlCache.set(ref, url);
    return url;
  }
  return '';
}

function resolveMediaUrl(url) {
  if (!url) return url;
  if (isIdbRef(url)) return mediaUrlCache.get(url) || '';
  return url;
}

function getMediaSrc(url) {
  if (!url) return '';
  const resolved = resolveMediaUrl(url);
  if (resolved) return resolved;
  return isIdbRef(url) ? '' : url;
}

async function hydrateIdbMedia() {
  const elements = document.querySelectorAll('[data-media-ref]');
  await Promise.all([...elements].map(async (el) => {
    const ref = el.dataset.mediaRef;
    if (!ref || !isIdbRef(ref)) return;
    const blobUrl = await cacheMediaRef(ref);
    if (!blobUrl) return;
    if (el.tagName === 'IMG' || el.tagName === 'VIDEO') el.src = blobUrl;
  }));
}

function collectMediaRefs(data) {
  const refs = new Set();
  (data.works || []).forEach(w => {
    if (isIdbRef(w.videoUrl)) refs.add(w.videoUrl);
    if (isIdbRef(w.image)) refs.add(w.image);
  });
  return [...refs];
}

async function migrateDataUrlToIdb(url) {
  if (!url || !url.startsWith('data:')) return url;
  return storeMediaBlob(dataUrlToBlob(url));
}

async function migrateWorksMediaToIdb() {
  let changed = false;
  for (const work of appData.works) {
    if (work.videoUrl?.startsWith('data:')) {
      work.videoUrl = await migrateDataUrlToIdb(work.videoUrl);
      changed = true;
    }
    if (work.image?.startsWith('data:') && work.image.length > 100000) {
      work.image = await migrateDataUrlToIdb(work.image);
      changed = true;
    }
  }
  return changed;
}

async function initMediaCache() {
  try {
    const migrated = await migrateWorksMediaToIdb();
    if (migrated) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(appData));
    }
    const refs = collectMediaRefs(appData);
    await Promise.all(refs.map(ref => cacheMediaRef(ref)));
    mediaCacheReady = true;
  } catch (e) {
    console.error('Media cache init failed', e);
    mediaCacheReady = true;
  }
}

function getYouTubeVideoId(url) {
  const match = url.match(/(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([\w-]+)/);
  return match ? match[1] : null;
}

function getYouTubeThumbnail(url) {
  const id = getYouTubeVideoId(url);
  return id ? `https://img.youtube.com/vi/${id}/maxresdefault.jpg` : null;
}

async function getVimeoThumbnail(url) {
  const match = url.match(/vimeo\.com\/(\d+)/);
  if (!match) return null;
  try {
    const res = await fetch(`https://vimeo.com/api/oembed.json?url=${encodeURIComponent(url)}`);
    const data = await res.json();
    return data.thumbnail_url || null;
  } catch {
    return null;
  }
}

function generateVideoThumbnail(srcOrBlob) {
  return new Promise((resolve, reject) => {
    const video = document.createElement('video');
    video.muted = true;
    video.playsInline = true;
    video.preload = 'auto'; // تغيير لضمان تحميل الفريمات
    video.crossOrigin = 'anonymous';
    
    let objUrl = null;
    if (srcOrBlob instanceof Blob || srcOrBlob instanceof File) {
      objUrl = URL.createObjectURL(srcOrBlob);
      video.src = objUrl;
    } else {
      video.src = srcOrBlob;
    }

    video.onloadedmetadata = () => {
      // بنحاول نروح للثانية 2 أو 3 عشان نتفادى السواد في أول الفيديو
      // لو الفيديو قصير جداً بناخد منتصف الفيديو
      let seekTo = 2.5; 
      if (video.duration < seekTo) seekTo = video.duration / 2;
      video.currentTime = seekTo;
    };

    video.onseeked = () => {
      // إضافة تأخير بسيط جداً للتأكد من رندر الفريم
      setTimeout(() => {
        try {
          const canvas = document.createElement('canvas');
          canvas.width = video.videoWidth || 640;
          canvas.height = video.videoHeight || 360;
          const ctx = canvas.getContext('2d');
          ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
          
          // التأكد من أن الصورة مش سواد كامل (اختياري بس بيحسن النتائج)
          const dataUrl = canvas.toDataURL('image/jpeg', 0.8);
          resolve(dataUrl);
        } catch (err) {
          reject(err);
        } finally {
          if (objUrl) URL.revokeObjectURL(objUrl);
        }
      }, 150); 
    };

    video.onerror = () => {
      if (objUrl) URL.revokeObjectURL(objUrl);
      reject(new Error('Video thumbnail failed'));
    };
  });
}

async function getAutoThumbnailForVideo(videoUrl) {
  if (!videoUrl) return null;
  const yt = getYouTubeThumbnail(videoUrl);
  if (yt) return yt;
  const vimeo = await getVimeoThumbnail(videoUrl);
  if (vimeo) return vimeo;
  
  if (isIdbRef(videoUrl)) {
    const blobUrl = resolveMediaUrl(videoUrl) || await cacheMediaRef(videoUrl);
    if (blobUrl) {
      try {
        const res = await fetch(blobUrl);
        const blob = await res.blob();
        return generateVideoThumbnail(blob);
      } catch { /* ignore */ }
    }
  }
  
  if (videoUrl.startsWith('data:video/')) {
    try {
      return generateVideoThumbnail(dataUrlToBlob(videoUrl));
    } catch { /* ignore */ }
  }

  // دعم روابط الفيديو المباشرة
  if (/\.(mp4|webm|ogg|mov)(\?|$)/i.test(videoUrl)) {
    try {
      return generateVideoThumbnail(videoUrl);
    } catch { /* ignore */ }
  }
  
  return null;
}

function updateAdminImagePreview(src) {
  const preview = document.getElementById('adm-w-img-preview');
  const imgInput = document.getElementById('adm-w-img');
  if (!preview || !src) return;
  const resolved = resolveMediaUrl(src) || src;
  const isAr = (localStorage.getItem('shot_lang') || 'ar') === 'ar';
  preview.innerHTML = `
    <div class="media-preview-box" style="margin-top:12px; position:relative; background:rgba(0,0,0,0.5); padding:10px; border-radius:var(--radius-md); border:1px solid var(--border-color);">
      <img src="${resolved}" alt="preview" style="width:100%; max-height:220px; object-fit:cover; border-radius:var(--radius-md); display:block;" />
      <div style="margin-top:8px; display:flex; justify-content:space-between; align-items:center;">
        <span style="font-size:0.8rem; color:var(--accent-green);">${isAr ? '✨ تم إنشاء الصورة تلقائياً من الفيديو' : '✨ Auto-generated from video'}</span>
        <button type="button" class="btn-delete-media" style="padding:6px 14px; background:rgba(239,68,68,0.15); color:#f87171; border:1px solid rgba(239,68,68,0.4); border-radius:var(--radius-md); font-size:0.85rem; font-weight:700; cursor:pointer;">
          ${isAr ? '🗑️ حذف الصورة فقط' : '🗑️ Remove Image Only'}
        </button>
      </div>
    </div>
  `;
  const delBtn = preview.querySelector('.btn-delete-media');
  if (delBtn) {
    delBtn.onclick = () => {
      if (imgInput) imgInput.value = '';
      preview.innerHTML = '';
    };
  }
}

async function autoFillThumbnailFromVideoUrl(videoUrl) {
  const imgInput = document.getElementById('adm-w-img');
  if (!imgInput || imgInput.value.trim()) return;
  const thumb = await getAutoThumbnailForVideo(videoUrl);
  if (!thumb) return;
  if (thumb.startsWith('data:') && thumb.length > 150000) {
    imgInput.value = await uploadMediaToApi(dataUrlToBlob(thumb));
  } else {
    imgInput.value = thumb;
  }
  updateAdminImagePreview(imgInput.value);
}

function normalizeWorkOrder() {
  const works = [...(appData.works || [])].sort((a, b) => {
    const aTime = a?.createdAt ? new Date(a.createdAt).getTime() : 0;
    const bTime = b?.createdAt ? new Date(b.createdAt).getTime() : 0;
    if (aTime !== bTime) return bTime - aTime;
    return 0;
  });

  appData.works = works;
  return works;
}

function hydrateAppData(data) {
  if (!data) return data;

  sanitizeStoredBranding(data);
  if (Array.isArray(data.works)) {
    data.works.forEach((work) => {
      if (LEGACY_VIDEO_URLS.has(work?.videoUrl)) {
        work.videoUrl = LEGACY_VIDEO_URLS.get(work.videoUrl);
      }
    });
  }

  if (!data.campaignResults || typeof data.campaignResults !== 'object' || Array.isArray(data.campaignResults)) {
    data.campaignResults = {};
  }
  ['ar', 'en'].forEach((locale) => {
    const defaults = initialData.campaignResults[locale];
    if (
      !data.campaignResults[locale] ||
      typeof data.campaignResults[locale] !== 'object' ||
      Array.isArray(data.campaignResults[locale])
    ) {
      data.campaignResults[locale] = { ...defaults };
      return;
    }
    if (typeof data.campaignResults[locale].title !== 'string') {
      data.campaignResults[locale].title = defaults.title;
    }
    if (typeof data.campaignResults[locale].description !== 'string') {
      data.campaignResults[locale].description = defaults.description;
    }
  });
  if (data.campaignResults.ar.title === 'أرقام تتحدث عن أدائنا\nونتائج تثبت كفاءة استراتيجياتنا.') {
    data.campaignResults.ar.title = initialData.campaignResults.ar.title;
  }

  const previousAboutDefaults = {
    en: {
      tag: 'ABOUT NINETY NINE',
      title: 'We Turn Bold Ideas Into Viral Commercial Success',
      description: 'Ninety Nine is a full-service creative marketing agency born to redefine how modern brands communicate, convert, and scale. We combine cutting-edge visual storytelling with ruthless digital ad strategy to dominate market attention.'
    },
    ar: {
      tag: 'عن وكالة Ninety Nine',
      title: 'لماذا يحتاج مشروعك إلى وكالة تسويق مثل Ninety Nine؟',
      description: 'وكالة Ninety Nine هي وكالة تسويق متكاملة تأسست لتعيد تعريف كيفية تواصل العلامات التجارية الحديثة وتحقيق أعلى نسب مبيعات. نجمع بين السرد البصري المبتكر وإستراتيجيات الإعلانات المدفوعة للسيطرة على السوق.'
    }
  };
  Object.entries(previousAboutDefaults).forEach(([locale, oldDefaults]) => {
    const aboutData = data.about?.[locale];
    if (!aboutData) return;

    Object.entries(oldDefaults).forEach(([field, oldValue]) => {
      if (aboutData[field] === oldValue) {
        aboutData[field] = initialData.about[locale][field];
      }
    });
  });

  const previousAboutTitles = new Set([
    'ما الخدمات التي نقدمها في Ninety Nine؟',
    'ما الخدمات التي نقدمها في\nNinety Nine؟'
  ]);
  if (previousAboutTitles.has(data.about?.ar?.title)) {
    data.about.ar.title = initialData.about.ar.title;
  }

  const previousHeroTitles = new Set([
    'حول حملاتك الإعلانية إلى قوة بيعية تغلق الصفقات وتضاعف المبيعات',
    'نطلق علامتك التجارية نحو القمة والتفوق'
  ]);
  if (previousHeroTitles.has(data.hero?.ar?.title)) {
    data.hero.ar.title = initialData.hero.ar.title;
  }

  if (data.hero?.ar?.badge === 'وكالة التسويق الرقمي الأولى والرواد في الإبداع') {
    data.hero.ar.badge = initialData.hero.ar.badge;
  }

  if (data.hero?.ar?.subtitle === 'عزز الـ ROI لنشاطك التجاري من خلال تحسين كل مرحلة في الـ Sales Funnel ، للوصول إلى عملاء مستعدين للشراء بنفس ميزانيتك الإعلانية.') {
    data.hero.ar.subtitle = initialData.hero.ar.subtitle;
  }
  if (data.hero?.ar?.primaryCta === 'استعرض أعمالنا') {
    data.hero.ar.primaryCta = initialData.hero.ar.primaryCta;
  }

  const previousWhyChooseUsTitles = new Set([
    'يمكنك إدارة إعلانـــــاتـــــــــك بنفــســك\nلكن هل تستطيع إدارة نموك بنفسك؟',
    'يمكنك إدارة إعلاناتك بنفسك\nلكن هل تستطيع إدارة نموك بنفسك؟',
    'يمكنك إدارة إعلانــاتــك بنفـــسك... لكن لماذا تحتاج إلى Ninety Nine؟',
    'يمكنك إدارة إعلانــــــــاتــــــــك بنفـــــــــسك... لكن لماذا تحتاج إلى Ninety Nine؟',
    'يمكنك إدارة إعلانــــــــاتــــــــك بنفـــــــــسك\nلكن لماذا تحتاج إلى Ninety Nine؟',
    'يمكنك إدارة إعلاناتك بنفسك\nلكن هل تستطيع إدارة\nنموك بنفسك؟'
  ]);
  if (previousWhyChooseUsTitles.has(data.whyChooseUs?.ar?.title)) {
    data.whyChooseUs.ar.title = initialData.whyChooseUs.ar.title;
  }
  if (/^يمكنك إدارة|إدارة نموك بنفسك/.test(data.whyChooseUs?.ar?.title || '') &&
      data.whyChooseUs.ar.title !== initialData.whyChooseUs.ar.title) {
    data.whyChooseUs.ar.title = initialData.whyChooseUs.ar.title;
  }

  const previousWhyChooseUsIntroduction = 'نساعدك على اختصار رحلة طويلة من البحث والتجربة، من خلال تحديد الاستراتيجية التسويقية الأنسب لنشاطك التجاري: هل تحتاج إلى Performance Ads ، أم Brand Awareness ، أم مزيج بينهما؟';
  if (data.whyChooseUs?.ar?.introduction === previousWhyChooseUsIntroduction) {
    data.whyChooseUs.ar.introduction = initialData.whyChooseUs.ar.introduction;
  }
  if (/^وراء كل حملة ناجحة/.test(data.whyChooseUs?.ar?.introduction || '') &&
      data.whyChooseUs.ar.introduction !== initialData.whyChooseUs.ar.introduction) {
    data.whyChooseUs.ar.introduction = initialData.whyChooseUs.ar.introduction;
  }

  const previousServiceIds = new Set(['srv1', 'srv2', 'srv3', 'srv4', 'srv5', 'srv6']);
  if (Array.isArray(data.about?.services) && data.about.services.some(service => previousServiceIds.has(service?.id))) {
    data.about.services = initialData.about.services.map(service => ({ ...service }));
  }

  if (Array.isArray(data.about?.services)) {
    const defaultServiceTitles = new Map(initialData.about.services.map(service => [service.id, service.titleAr]));
    data.about.services.forEach(service => {
      const defaultTitle = defaultServiceTitles.get(service?.id);
      if (defaultTitle && service.titleAr === `(${defaultTitle})`) {
        service.titleAr = defaultTitle;
      }
    });

    const previousContentDescription = 'صياغة رسائل تسويقية تخاطب جمهورك المستهدف، وتعزز تفاعله مع علامتك التجارية.';
    const contentService = data.about.services.find(service => service?.id === 'service-content-copywriting');
    if (contentService?.descAr === previousContentDescription) {
      contentService.descAr = initialData.about.services.find(service => service.id === 'service-content-copywriting').descAr;
    }

    const previousPerformanceDescription = 'إدارة الحملات الإعلانية عبر Meta وTikTok وGoogle لتحقيق أفضل عائد من ميزانيتك الإعلانية.';
    const performanceService = data.about.services.find(service => service?.id === 'service-performance');
    if (performanceService?.descAr === previousPerformanceDescription) {
      performanceService.descAr = initialData.about.services.find(service => service.id === 'service-performance').descAr;
    }

    const previousSalesFunnelDescription = 'تصميم رحلة متكاملة للعميل، بدءًا من مشاهدة الإعلان وحتى إتمام الشراء وتحويله إلى عميل دائم.';
    const salesFunnelService = data.about.services.find(service => service?.id === 'service-sales-funnels');
    if (salesFunnelService?.descAr === previousSalesFunnelDescription) {
      salesFunnelService.descAr = initialData.about.services.find(service => service.id === 'service-sales-funnels').descAr;
    }
  }

  data.clients = Array.isArray(data.clients)
    ? data.clients
      .filter(client => client && typeof client === 'object' && typeof (client.image || client.logo) === 'string' && (client.image || client.logo))
      .map((client, index) => ({
        id: client.id || `client-logo-${index + 1}`,
        image: client.image || client.logo
      }))
    : [];

  data.teamMembers = Array.isArray(data.teamMembers)
    ? data.teamMembers
      .filter(member => member && typeof member === 'object')
      .map((member, index) => ({
        id: typeof member.id === 'string' && member.id ? member.id : `team-member-${index + 1}`,
        name: typeof member.name === 'string' ? member.name : '',
        jobTitle: typeof member.jobTitle === 'string' ? member.jobTitle : '',
        description: typeof member.description === 'string' ? member.description : '',
        image: typeof member.image === 'string' ? member.image : ''
      }))
      .filter(member => member.name && member.jobTitle && member.description && member.image)
    : [];

  if (!(typeof data.portfolioSeedVersion === 'number' && data.portfolioSeedVersion >= BUNDLED_PORTFOLIO_SEEDS_VERSION)) {
    const works = Array.isArray(data.works) ? data.works : [];
    const savedSeeds = new Map(
      works
        .filter(work => BUNDLED_PORTFOLIO_SEED_IDS.has(work?.id))
        .map(work => [work.id, work])
    );
    const seedCreatedAt = Date.now();
    const orderedSeeds = initialData.works
      .filter(work => BUNDLED_PORTFOLIO_SEED_IDS.has(work.id))
      .map(work => ({
        ...(savedSeeds.get(work.id) || work),
        createdAt: seedCreatedAt
      }));
    data.works = [
      ...orderedSeeds,
      ...works.filter(work =>
        !BUNDLED_PORTFOLIO_SEED_IDS.has(work?.id) &&
        !RETIRED_PORTFOLIO_SEED_IDS.has(work?.id)
      )
    ];
    const padelSeed = initialData.works.find(work => work.id === 'project-padel-el-aqrab');
    const padelWork = data.works.find(work => work?.id === 'project-padel-el-aqrab');
    if (padelSeed && padelWork) {
      padelWork.metricsEn = padelSeed.metricsEn;
      padelWork.metricsAr = padelSeed.metricsAr;
      padelWork.videoUrl = padelSeed.videoUrl;
    }
    const worldCupSeed = initialData.works.find(work => work.id === 'project-crispy-boom-world-cup');
    const worldCupWork = data.works.find(work => work?.id === 'project-crispy-boom-world-cup');
    if (worldCupSeed && worldCupWork) {
      worldCupWork.metricsEn = worldCupSeed.metricsEn;
      worldCupWork.metricsAr = worldCupSeed.metricsAr;
      worldCupWork.videoUrl = worldCupSeed.videoUrl;
    }
    const berriSeed = initialData.works.find(work => work.id === 'project-berri-kids-room');
    const berriWork = data.works.find(work => work?.id === 'project-berri-kids-room');
    if (berriSeed && berriWork) {
      berriWork.metricsEn = berriSeed.metricsEn;
      berriWork.metricsAr = berriSeed.metricsAr;
      berriWork.videoUrl = berriSeed.videoUrl;
    }
    data.portfolioSeedVersion = BUNDLED_PORTFOLIO_SEEDS_VERSION;
  }

  if (Array.isArray(data.works)) {
    data.works = [...data.works].sort((a, b) => {
      const aTime = a?.createdAt ? new Date(a.createdAt).getTime() : 0;
      const bTime = b?.createdAt ? new Date(b.createdAt).getTime() : 0;
      if (aTime !== bTime) return bTime - aTime;
      return 0;
    });
  }

  return data;
}

function getLatestWorks(limit = 3) {
  return normalizeWorkOrder().slice(0, limit);
}

async function saveData() {
  normalizeWorkOrder();
  try {
    await migrateWorksMediaToIdb();
    await saveFullSiteDataToApi();
    return true;
  } catch (error) {
    console.error('Could not save site content to the database:', error);
    showToast(
      lang === 'ar'
        ? `تعذر حفظ التغييرات على الخادم: ${error.message}`
        : `Could not save changes to the server: ${error.message}`,
      'error'
    );
    await syncAppDataFromApi();
    return false;
  } finally {
    renderApp();
  }
}

function getWhatsAppUrl() {
  if (appData.settings.whatsapp) return appData.settings.whatsapp;
  const phone = (appData.settings.contactPhone || '').replace(/\D/g, '');
  return phone ? `https://wa.me/${phone}` : '#';
}

function updateWhatsAppButton() {
  const waBtn = document.querySelector('.whatsapp-float');
  if (waBtn) waBtn.href = getWhatsAppUrl();
}

function readFileAsDataURL(file, onProgress) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onprogress = (e) => {
      if (e.lengthComputable && onProgress) {
        const percent = Math.round((e.loaded / e.total) * 100);
        onProgress(percent);
      }
    };
    reader.onload = () => {
      if (onProgress) onProgress(100);
      resolve(reader.result);
    };
    reader.onerror = (err) => reject(err);
    reader.readAsDataURL(file);
  });
}

function setupMediaInput({ urlInputId, fileInputId, previewId, currentValue, isVideoMode = false, onUpdate }) {
  const urlInput = document.getElementById(urlInputId);
  const fileInput = document.getElementById(fileInputId);
  const preview = document.getElementById(previewId);
  if (!preview) return;

  const updatePreview = (src, isVideo = false) => {
    if (!src) {
      preview.innerHTML = '';
      return;
    }
    const displaySrc = resolveMediaUrl(src) || src;
    const isAr = (localStorage.getItem('shot_lang') || 'ar') === 'ar';
    const deleteBtnText = isVideo 
      ? (isAr ? '🗑️ حذف الفيديو فقط' : '🗑️ Remove Video Only') 
      : (isAr ? '🗑️ حذف الصورة فقط' : '🗑️ Remove Image Only');

    if (isVideo) {
      preview.innerHTML = `
        <div class="media-preview-box" style="margin-top:12px; position:relative; background:rgba(0,0,0,0.5); padding:10px; border-radius:var(--radius-md); border:1px solid var(--border-color);">
          <video src="${displaySrc}" controls style="width:100%; max-height:220px; border-radius:var(--radius-md); background:#000; display:block;"></video>
          <div style="margin-top:8px; display:flex; justify-content:flex-end;">
            <button type="button" class="btn-delete-media" style="padding:6px 14px; background:rgba(239,68,68,0.15); color:#f87171; border:1px solid rgba(239,68,68,0.4); border-radius:var(--radius-md); font-size:0.85rem; font-weight:700; cursor:pointer; display:inline-flex; align-items:center; gap:6px; transition:var(--transition);">
              ${deleteBtnText}
            </button>
          </div>
        </div>
      `;
    } else {
      preview.innerHTML = `
        <div class="media-preview-box" style="margin-top:12px; position:relative; background:rgba(0,0,0,0.5); padding:10px; border-radius:var(--radius-md); border:1px solid var(--border-color);">
          <img src="${displaySrc}" alt="preview" style="width:100%; max-height:220px; object-fit:cover; border-radius:var(--radius-md); display:block;" />
          <div style="margin-top:8px; display:flex; justify-content:flex-end;">
            <button type="button" class="btn-delete-media" style="padding:6px 14px; background:rgba(239,68,68,0.15); color:#f87171; border:1px solid rgba(239,68,68,0.4); border-radius:var(--radius-md); font-size:0.85rem; font-weight:700; cursor:pointer; display:inline-flex; align-items:center; gap:6px; transition:var(--transition);">
              ${deleteBtnText}
            </button>
          </div>
        </div>
      `;
    }

    const delBtn = preview.querySelector('.btn-delete-media');
    if (delBtn) {
      delBtn.onclick = () => {
        if (urlInput) urlInput.value = '';
        if (fileInput) fileInput.value = '';
        preview.innerHTML = '';
        if (onUpdate) onUpdate('');
        const isAr = (localStorage.getItem('shot_lang') || 'ar') === 'ar';
        showToast(isVideo ? (isAr ? 'تم حذف الفيديو فقط (تم الاحتفاظ بباقي الخانات)' : 'Video removed (form preserved)') : (isAr ? 'تم حذف الصورة فقط (تم الاحتفاظ بباقي الخانات)' : 'Image removed (form preserved)'));
      };
    }
  };

  if (currentValue) {
    const isVideo = isVideoMode || currentValue.includes('video/') || isIdbRef(currentValue) || /\.(mp4|webm|ogg|mov)(\?|$)/i.test(currentValue);
    if (isIdbRef(currentValue)) {
      cacheMediaRef(currentValue).then(resolved => updatePreview(resolved || currentValue, isVideo));
    } else {
      updatePreview(currentValue, isVideo);
    }
  }

  if (urlInput) {
    urlInput.oninput = () => {
      const val = urlInput.value.trim();
      if (val) {
        const isVideo = isVideoMode || /\.(mp4|webm|ogg|mov)(\?|$)/i.test(val) || val.includes('youtube.com') || val.includes('youtu.be') || val.includes('vimeo.com') || val.includes('drive.google.com') || isIdbRef(val);
        if (isIdbRef(val)) {
          cacheMediaRef(val).then(resolved => updatePreview(resolved || val, isVideo));
        } else {
          updatePreview(val, isVideo);
        }
        if (isVideoMode) autoFillThumbnailFromVideoUrl(val);
      } else {
        updatePreview('', false);
      }
      if (onUpdate) onUpdate(val);
    };
  }

  if (fileInput) {
    const uploadFile = async (file) => {
      if (!file) return;

      const isVideo = isVideoMode;
      const isAr = (localStorage.getItem('shot_lang') || 'ar') === 'ar';
      const clearFileInput = () => {
        fileInput.value = '';
      };

      if (isSvgImage(file)) {
        clearFileInput();
        showToast(isAr ? 'ملفات SVG غير مدعومة' : 'SVG files are not supported', 'error');
        return;
      }
      if (isVideo ? !file.type.startsWith('video/') : !file.type.startsWith('image/')) {
        clearFileInput();
        showToast(
          isAr
            ? (isVideo ? 'اختر ملف فيديو صالحًا' : 'اختر ملف صورة صالحًا')
            : (isVideo ? 'Choose a valid video file' : 'Choose a valid image file'),
          'error'
        );
        return;
      }
      if (file.size > 32 * 1024 * 1024) {
        clearFileInput();
        showToast(isAr ? 'الحد الأقصى لحجم الملف هو 32 ميجابايت' : 'The maximum file size is 32 MB', 'error');
        return;
      }

      preview.innerHTML = `
        <div class="upload-progress-box" style="background:rgba(18,32,24,0.9); border:1px solid var(--accent-green); border-radius:var(--radius-md); padding:16px; margin-top:10px; box-shadow:0 4px 20px rgba(253,163,2,0.2);">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px; font-size:0.9rem; font-weight:700;">
            <span style="color:var(--accent-green); display:flex; align-items:center; gap:8px;">
              ${isVideo ? '🎬' : '📁'} ${isVideo ? (isAr ? 'جاري رفع الفيديو...' : 'Uploading video file...') : (isAr ? 'جاري رفع الصورة...' : 'Uploading image file...')}
            </span>
            <span id="upload-pct-num" style="color:var(--text-primary); font-family:var(--font-en); font-size:1rem; font-weight:900;">0%</span>
          </div>
          <div style="width:100%; height:10px; background:rgba(255,255,255,0.1); border-radius:5px; overflow:hidden;">
            <div id="upload-pct-bar" style="width:0%; height:100%; background:linear-gradient(90deg, #22c55e, var(--accent-green)); transition:width 0.1s ease; border-radius:5px;"></div>
          </div>
        </div>
      `;

      const pctNum = preview.querySelector('#upload-pct-num');
      const pctBar = preview.querySelector('#upload-pct-bar');
      const setProgress = (percent) => {
        if (pctNum) pctNum.textContent = percent + '%';
        if (pctBar) pctBar.style.width = percent + '%';
      };

      try {
        if (isVideo) {
          setProgress(30);
          const mediaUrl = await uploadMediaToApi(file);
          setProgress(70);
          if (urlInput) urlInput.value = mediaUrl;
          updatePreview(mediaUrl, true);
          if (onUpdate) onUpdate(mediaUrl);

          const imgInput = document.getElementById('adm-w-img');
          if (imgInput && !imgInput.value.trim()) {
            try {
              const thumbDataUrl = await generateVideoThumbnail(file);
              if (thumbDataUrl.length > 150000) {
                imgInput.value = await uploadMediaToApi(dataUrlToBlob(thumbDataUrl));
              } else {
                imgInput.value = thumbDataUrl;
              }
              updateAdminImagePreview(imgInput.value);
            } catch (thumbErr) {
              console.warn('Auto thumbnail failed', thumbErr);
            }
          }
          setProgress(100);
          showToast(isAr ? 'تم رفع الفيديو بنجاح! (الصورة التلقائية من الفيديو)' : 'Video uploaded! Thumbnail auto-generated.');
        } else {
          const dataUrl = await readFileAsDataURL(file, setProgress);
          if (dataUrl.length > 200000) {
            const mediaUrl = await uploadMediaToApi(file);
            if (urlInput) urlInput.value = mediaUrl;
            updatePreview(mediaUrl, false);
            if (onUpdate) onUpdate(mediaUrl);
          } else {
            if (urlInput) urlInput.value = dataUrl;
            updatePreview(dataUrl, false);
            if (onUpdate) onUpdate(dataUrl);
          }
          showToast(isAr ? 'تم رفع الصورة بنجاح!' : 'Image uploaded successfully!');
        }
      } catch (error) {
        preview.innerHTML = '';
        showToast(
          isAr ? `تعذر رفع الملف: ${error.message}` : `Could not upload file: ${error.message}`,
          'error'
        );
      } finally {
        clearFileInput();
      }
    };

    fileInput.onchange = (event) => uploadFile(event.target.files?.[0]);

    const dropTarget = fileInput.closest('.media-input-group');
    if (dropTarget) {
      dropTarget.ondragover = (event) => {
        event.preventDefault();
        event.dataTransfer.dropEffect = 'copy';
        dropTarget.classList.add('drag-active');
      };
      dropTarget.ondragleave = (event) => {
        if (!dropTarget.contains(event.relatedTarget)) dropTarget.classList.remove('drag-active');
      };
      dropTarget.ondrop = (event) => {
        event.preventDefault();
        dropTarget.classList.remove('drag-active');
        uploadFile(event.dataTransfer.files?.[0]);
      };
    }
  }
}

function setupStarRatingPicker(containerId, hiddenInputId, initialRating) {
  const container = document.getElementById(containerId);
  const hiddenInput = document.getElementById(hiddenInputId);
  if (!container || !hiddenInput) return;

  let rating = initialRating || 5;
  hiddenInput.value = rating;

  container.querySelectorAll('.star-pick').forEach(star => {
    star.onclick = () => {
      rating = Number(star.dataset.val);
      hiddenInput.value = rating;
      container.querySelectorAll('.star-pick').forEach(s => {
        s.classList.toggle('active', Number(s.dataset.val) <= rating);
      });
    };
  });
}

function getInitialView() {
  const hash = window.location.hash.replace('#', '').toLowerCase();
  const validViews = ['home', 'about', 'works', 'clients', 'team', 'plans', 'contacts', 'admin'];
  return validViews.includes(hash) ? hash : 'home';
}

function scrollToPageTop() {
  window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
}

function navigateTo(view) {
  currentView = view;
  window.location.hash = view;
  isMobileNavOpen = false;
  isAdminMobileNavOpen = false;
  renderApp();
  scrollToPageTop();
}

window.addEventListener('hashchange', () => {
  const view = getInitialView();
  if (view !== currentView) {
    currentView = view;
    renderApp();
    scrollToPageTop();
  }
});

// --- Secret Admin Access Shortcut Listeners ---
window.addEventListener('keydown', (e) => {
  if ((e.ctrlKey || e.metaKey) && e.shiftKey && (e.key === 'A' || e.key === 'a')) {
    e.preventDefault();
    navigateTo('admin');
  }
});

function handleLogoSecretClick() {
  logoClickCount++;
  clearTimeout(logoClickTimer);
  if (logoClickCount >= 3) {
    logoClickCount = 0;
    showToast(lang === 'ar' ? '🔑 تم تفعيل الدخول السري للوحة التحكم' : '🔑 Secret Admin Activated');
    navigateTo('admin');
  } else {
    logoClickTimer = setTimeout(() => { logoClickCount = 0; }, 800);
  }
}

const configuredApiBase = import.meta.env.VITE_API_BASE_URL;
const defaultApiBase = window.location.origin;
const ADMIN_API_BASE = (configuredApiBase || defaultApiBase).replace(/\/+$/, '');
let csrfToken = '';
let csrfTokenExpiresAt = 0;

async function parseApiResponse(response) {
  if (response.status === 204) return {};

  const contentType = response.headers.get('content-type') || '';
  if (!contentType.toLowerCase().includes('json')) {
    throw new Error('The API returned a non-JSON response. Deploy and restart the Node API, and check the API URL/proxy settings.');
  }

  try {
    return await response.json();
  } catch {
    throw new Error(`The API returned invalid JSON (${response.status})`);
  }
}

async function getCsrfToken() {
  if (csrfToken && Date.now() < csrfTokenExpiresAt) return csrfToken;

  const response = await fetch(`${ADMIN_API_BASE}/api/csrf-token`, {
    credentials: 'include'
  });
  const data = await parseApiResponse(response);
  if (!response.ok || typeof data.csrfToken !== 'string') {
    throw new Error(data.message || 'Could not start a secure session');
  }
  csrfToken = data.csrfToken;
  csrfTokenExpiresAt = Date.now() + 50 * 60 * 1000;
  return csrfToken;
}

async function verifyAdminSession() {
  try {
    const response = await fetch(`${ADMIN_API_BASE}/api/admin-check`, {
      credentials: 'include'
    });
    const data = await response.json();
    if (!response.ok || !data.valid) throw new Error(data.message || 'Invalid admin token');
    return true;
  } catch {
    return false;
  }
}

async function loginToAdminDashboard(username, password) {
  try {
    const data = await apiRequest('/api/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password })
    });
    return { ok: true, user: data.user };
  } catch (error) {
    return { ok: false, message: error.message || 'Authentication failed' };
  }
}

async function apiRequest(path, options = {}) {
  const method = (options.method || 'GET').toUpperCase();
  const headers = new Headers(options.headers || {});
  if (!['GET', 'HEAD', 'OPTIONS'].includes(method)) {
    headers.set('X-CSRF-Token', await getCsrfToken());
  }
  const response = await fetch(`${ADMIN_API_BASE}${path}`, {
    ...options,
    headers,
    credentials: 'include'
  });
  const data = await parseApiResponse(response);
  if (!response.ok) throw new Error(data.message || `Request failed (${response.status})`);
  return data;
}

async function uploadMediaToApi(blob) {
  const data = await apiRequest('/api/media', {
    method: 'PUT',
    headers: {
      'Content-Type': blob.type || 'application/octet-stream',
      'X-Media-Type': blob.type || 'application/octet-stream'
    },
    body: blob
  });
  return `${ADMIN_API_BASE}${data.url}`;
}

async function uploadIndexedDbMediaRefs(value) {
  if (typeof value === 'string' && isIdbRef(value)) {
    const blob = await idbGet(idbKeyFromRef(value));
    if (!blob) throw new Error('A locally stored media file is missing. Re-upload it before saving.');
    return uploadMediaToApi(blob);
  }
  if (Array.isArray(value)) {
    for (let index = 0; index < value.length; index++) {
      value[index] = await uploadIndexedDbMediaRefs(value[index]);
    }
    return value;
  }
  if (value && typeof value === 'object') {
    for (const key of Object.keys(value)) {
      value[key] = await uploadIndexedDbMediaRefs(value[key]);
    }
  }
  return value;
}

async function saveFullSiteDataToApi() {
  const payload = await uploadIndexedDbMediaRefs(JSON.parse(JSON.stringify(appData)));
  const result = await apiRequest('/api/site-content', {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(payload)
  });
  appData = hydrateAppData(payload);
  saveLocalData();
  return result;
}

async function loadAdminMessages() {
  const data = await apiRequest('/api/messages');
  appData.messages = data.messages;
}

async function submitMessageToApi(message) {
  return apiRequest('/api/messages', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(message)
  });
}

// --- Icons Helper (SVG Generator) ---
function getIconSvg(name, size = 20) {
  const icons = {
    Megaphone: `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m3 11 18-5v12L3 14v-3z"/><path d="M11.6 16.8 a3 3 0 1 1-5.8-1.6"/></svg>`,
    Video: `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m22 8-6 4 6 4V8z"/><rect width="14" height="12" x="2" y="6" rx="2" ry="2"/></svg>`,
    Share2: `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" x2="15.42" y1="13.51" y2="17.49"/><line x1="15.41" x2="8.59" y1="6.51" y2="10.49"/></svg>`,
    Palette: `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="13.5" cy="6.5" r=".5" fill="currentColor"/><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"/><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"/><circle cx="6.5" cy="12.5" r=".5" fill="currentColor"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.92 0 1.7-.75 1.7-1.67 0-.44-.18-.86-.47-1.16-.3-.3-.47-.72-.47-1.17 0-.92.75-1.67 1.67-1.67H16c3.3 0 6-2.7 6-6 0-4.6-4.5-8.5-10-8.5z"/></svg>`,
    Search: `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>`,
    TrendingUp: `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/><polyline points="16 7 22 7 22 13"/></svg>`,
    Check: `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>`,
    Sun: `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>`,
    Moon: `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>`,
    Star: `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="currentColor" stroke="none"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`,
    Trash: `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/></svg>`,
    Menu: `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/></svg>`,
    X: `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>`,
    LayoutDashboard: `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="7" height="9" x="3" y="3" rx="1"/><rect width="7" height="5" x="14" y="3" rx="1"/><rect width="7" height="9" x="14" y="12" rx="1"/><rect width="7" height="5" x="3" y="16" rx="1"/></svg>`,
    FileText: `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/></svg>`,
    Briefcase: `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="14" x="2" y="7" rx="2" ry="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>`,
    Users: `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`,
    CreditCard: `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="14" x="2" y="5" rx="2"/><line x1="2" x2="22" y1="10" y2="10"/></svg>`,
    Inbox: `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="22 12 16 12 14 15 10 15 8 12 2 12"/><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/></svg>`,
    Sliders: `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="4" x2="4" y1="21" y2="14"/><line x1="4" x2="4" y1="10" y2="3"/><line x1="12" x2="12" y1="21" y2="12"/><line x1="12" x2="12" y1="8" y2="3"/><line x1="20" x2="20" y1="21" y2="16"/><line x1="20" x2="20" y1="12" y2="3"/><line x1="1" x2="7" y1="14" y2="14"/><line x1="9" x2="15" y1="8" y2="8"/><line x1="17" x2="23" y1="16" y2="16"/></svg>`,
    LogOut: `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" x2="9" y1="12" y2="12"/></svg>`
  };
  return icons[name] || '';
}

// --- Toast Notification System ---
function showToast(message, type = 'success') {
  let container = document.querySelector('.toast-container');
  if (!container) {
    container = document.createElement('div');
    container.className = 'toast-container';
    document.body.appendChild(container);
  }
  const toast = document.createElement('div');
  toast.className = 'toast';
  const icon = document.createElement('span');
  icon.textContent = type === 'success' ? '✅' : 'ℹ️';
  const content = document.createElement('span');
  content.textContent = String(message);
  toast.append(icon, document.createTextNode(' '), content);
  container.appendChild(toast);
  setTimeout(() => {
    toast.style.opacity = '0';
    setTimeout(() => toast.remove(), 300);
  }, 3500);
}

// --- Theme & Language Toggles ---
function applyTheme(newTheme) {
  theme = newTheme;
  document.documentElement.setAttribute('data-theme', theme);
  localStorage.setItem('shot_theme', theme);
  renderNavbar();
}

function applyLanguage(newLang) {
  lang = newLang;
  document.documentElement.setAttribute('lang', lang);
  document.documentElement.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');
  localStorage.setItem('shot_lang', lang);
  renderApp();
}

function initializeScrollReveals(root) {
  scrollRevealObserver?.disconnect();
  scrollRevealObserver = null;

  const prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!root || typeof IntersectionObserver === 'undefined' || prefersReducedMotion) return;

  const revealElements = root.querySelectorAll([
    '.hero-container',
    '.page-header-banner',
    '.section-header',
    '.why-choose-card',
    '.conversion-strategy-card',
    '.campaign-result-card',
    '.service-item',
    '.portfolio-filters',
    '.work-card',
    '.client-logo-card',
    '.testimonial-card',
    '.team-card',
    '.plan-card',
    '.contact-info-card',
    '.contact-form',
    '.footer-container > *'
  ].join(','));

  if (!revealElements.length) return;

  scrollRevealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-revealed');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.12,
    rootMargin: '0px 0px -36px 0px'
  });

  revealElements.forEach((element, index) => {
    element.classList.add('scroll-reveal');
    element.style.setProperty('--reveal-delay', `${(index % 4) * 70}ms`);
    scrollRevealObserver.observe(element);
  });
}

// --- Master Multi-Page App Router & Renderer ---
function renderApp() {
  const isAr = lang === 'ar';
  renderNavbar();

  // Floating WhatsApp Button
  let waBtn = document.querySelector('.whatsapp-float');
  if (!waBtn) {
    waBtn = document.createElement('a');
    waBtn.className = 'whatsapp-float';
    waBtn.target = '_blank';
    waBtn.innerHTML = `<svg width="35" height="35" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>`;
    document.body.appendChild(waBtn);
  }
  waBtn.href = getWhatsAppUrl();

  const appView = document.getElementById('app-view');
  if (!appView) return;

  if (currentView === 'admin') {
    initializeScrollReveals(null);
    renderAdminView(appView);
    return;
  }

  // Render Public Dedicated Page Views
  let viewHTML = `<div class="page-wrapper${currentView === 'home' ? ' home-page' : ''}">`;

  if (currentView === 'home') {
    viewHTML += `
      <section class="hero-section">${getHeroHTML()}</section>
      ${bundledClientLogoFiles.length || appData.clients.length
        ? `<div class="client-logos-area"><h2 class="client-logos-title">${isAr ? 'شركاء نجاح نفتخر بها' : 'Partners in Success'}</h2><section class="section client-logos-section">${getClientLogosHTML()}</section></div>`
        : ''}
      <section class="section">${getWhyChooseUsHTML()}</section>
      <section class="section">${getAboutHTML()}</section>
      <section class="section">${getWorksHTML(3)}</section>
      <section class="section">${getCampaignResultsHTML()}</section>
      <section class="section">${getClientsHTML(true, false)}</section>
      <section class="section">${getPlansHTML()}</section>
      <section class="section">${getContactHTML()}</section>
    `;
  } else if (currentView === 'about') {
    viewHTML += `
      <div class="page-header-banner">
        <span class="section-tag">${isAr ? 'عن وكالة Ninety Nine' : 'ABOUT NINETY NINE'}</span>
        <h1 class="gradient-text about-page-title">${isAr ? 'روّاد التسويق الرقمي والإنتاج الإبداعي' : 'Leaders in Performance & Creative Media'}</h1>
      </div>
      <section class="section">${getWhyChooseUsHTML()}</section>
      <section class="section">${getAboutHTML()}</section>
    `;
  } else if (currentView === 'works') {
    viewHTML += `
      <div class="page-header-banner">${getWorksIntroHTML(true)}</div>
      <section class="section">${getWorksHTML(null, false)}</section>
    `;
  } else if (currentView === 'clients') {
    viewHTML += `
      <div class="page-header-banner">${getClientsIntroHTML(true)}</div>
      <section class="section">${getClientsHTML(false)}</section>
    `;
  } else if (currentView === 'team') {
    viewHTML += `
      <div class="page-header-banner">
        <span class="section-tag">${isAr ? 'فريق العمل' : 'OUR TEAM'}</span>
        <h1 class="gradient-text">${isAr ? 'فريقنا' : 'Meet Our Team'}</h1>
      </div>
      <section class="section">${getTeamHTML()}</section>
    `;
  } else if (currentView === 'plans') {
    viewHTML += `
      <div class="page-header-banner">
        <span class="section-tag">${isAr ? '' : 'PLANS & SERVICES'}</span>
        <h1 class="gradient-text plans-page-title">${isAr ? 'باقات نمو متكاملة لمشروعك' : 'Tailored Growth Packages'}</h1>
      </div>
      <section class="section">${getPlansHTML()}</section>
    `;
  } else if (currentView === 'contacts') {
    viewHTML += `
      <div class="page-header-banner">
        <span class="section-tag">${isAr ? 'تواصل معنا الآن' : 'GET IN TOUCH'}</span>
        <h1 class="gradient-text contacts-page-title">${isAr ? 'دعنا نطلق علامتك التجارية للقمة' : 'Let’s Shoot Your Brand To The Moon'}</h1>
      </div>
      <section class="section">${getContactHTML()}</section>
    `;
  }

  viewHTML += '</div>';
  appView.innerHTML = viewHTML;

  // Attach interactive listeners for the rendered view
  attachViewEvents();
  renderFooter();
  initializeScrollReveals(document);
  hydrateIdbMedia();
}

// --- Navbar Renderer ---
function renderNavbar() {
  const isAr = lang === 'ar';
  const navContainer = document.getElementById('navbar');
  if (!navContainer) return;

  navContainer.innerHTML = `
    <div class="navbar-container">
      <!-- Secret Admin Trigger 1: Triple Click Logo -->
      <div class="brand-logo-container" id="secret-logo-btn">
        <img src="/logo.webp" alt="Ninety Nine Marketing Agency" class="brand-logo-img" />
      </div>
      
      <ul class="nav-menu ${isMobileNavOpen ? 'open' : ''}">
        <li><a class="nav-link ${currentView === 'home' ? 'active' : ''}" data-view="home">${isAr ? 'الرئيسية' : 'Home'}</a></li>
        <li><a class="nav-link ${currentView === 'about' ? 'active' : ''}" data-view="about">${isAr ? 'عن الشركة' : 'About'}</a></li>
        <li><a class="nav-link ${currentView === 'works' ? 'active' : ''}" data-view="works">${isAr ? 'أعمالنا' : 'Works'}</a></li>
        <li><a class="nav-link ${currentView === 'clients' ? 'active' : ''}" data-view="clients">${isAr ? 'عملاؤنا' : 'Clients'}</a></li>
        <li><a class="nav-link ${currentView === 'team' ? 'active' : ''}" data-view="team">${isAr ? 'فريقنا' : 'Our Team'}</a></li>
        <li><a class="nav-link ${currentView === 'plans' ? 'active' : ''}" data-view="plans">${isAr ? 'الباقات' : 'Plans'}</a></li>
        <li><a class="nav-link ${currentView === 'contacts' ? 'active' : ''}" data-view="contacts">${isAr ? 'تواصل معنا' : 'Contacts'}</a></li>
      </ul>

      <div class="nav-actions">
        <button class="btn-primary" onclick="window.location.hash='contacts'; navigateTo('contacts');" style="padding: 9px 16px; font-size: 0.8rem;">
          ${isAr ? 'تواصل معنا' : 'Contact us'}
        </button>

        <!-- Mobile Toggle Button -->
        <button class="mobile-toggle" id="mobile-nav-toggle" title="القائمة">
          ${isMobileNavOpen ? getIconSvg('X', 22) : getIconSvg('Menu', 22)}
        </button>
      </div>
    </div>
  `;

  document.getElementById('secret-logo-btn').onclick = handleLogoSecretClick;
  const mobileBtn = document.getElementById('mobile-nav-toggle');
  if (mobileBtn) {
    mobileBtn.onclick = () => {
      isMobileNavOpen = !isMobileNavOpen;
      renderNavbar();
    };
  }

  // Multi-page navigation link click handlers
  navContainer.querySelectorAll('.nav-link').forEach(link => {
    link.onclick = () => navigateTo(link.dataset.view);
  });
}

// --- HTML Section Generators ---
function getSectionConsultationCTAHTML() {
  const isAr = lang === 'ar';
  return `
    <div class="section-consultation-cta">
      <button class="btn-primary" type="button" onclick="window.location.hash='contacts'; navigateTo('contacts');">
        ${isAr ? 'احجز استشارة مجانية' : 'Book a Free Consultation'}
      </button>
    </div>
  `;
}

function getHeroHTML() {
  const isAr = lang === 'ar';
  const heroData = appData.hero[lang];
  const heroTitleLines = isAr
    ? heroData.title.replace(/\s+/g, ' ').trim().split(' بل نحول ')
    : [];
  const heroTitleHTML = isAr && heroTitleLines.length === 2
    ? `
      <span class="hero-title-line hero-title-line-with-icon" dir="rtl">
        <span class="gradient-text">${escapeHtml(`${heroTitleLines[0]} بل نحول`)}</span>
        <img class="hero-title-icon" src="/Frame%202%20%281%29.png" alt="" aria-hidden="true" />
      </span>
      <span class="hero-title-line gradient-text">${escapeHtml(heroTitleLines[1])}</span>
    `
    : `<span class="hero-title-line gradient-text">${escapeHtml(heroData.title)}</span>`;

  return `
    <div class="hero-container">
      <div class="hero-badge">${heroData.badge}</div>
      <h1 class="hero-title">${heroTitleHTML}</h1>
      <p class="hero-subtitle">${heroData.subtitle}</p>
      
      <div class="hero-cta">
        <button class="btn-primary" onclick="window.location.hash='contacts'; navigateTo('contacts');">
          ${heroData.secondaryCta}
        </button>
        <button class="btn-secondary" onclick="window.location.hash='works'; navigateTo('works');">
          ${heroData.primaryCta}
        </button>
      </div>

      <div class="hero-stats">
        ${appData.hero.stats.map(s => `
          <div class="stat-card">
            <div class="stat-number">${s.number}</div>
            <div class="stat-label">${isAr ? s.labelAr : s.labelEn}</div>
          </div>
        `).join('')}
      </div>
    </div>
  `;
}

function getAboutHTML() {
  const isAr = lang === 'ar';
  const aboutData = appData.about[lang];
  const serviceOrder = [
    'service-content-copywriting',
    'service-performance',
    'service-sales-funnels'
  ];
  const serviceImages = {
    'service-performance': '/1c230547ba0584334325c256f5e175c3c69eab42.webp',
    'service-content-copywriting': '/a8d3afe54742367c7be104552b3aed8a7dba8e4a.webp',
    'service-sales-funnels': '/d5e509dfb30d1797d7273fe3319d1e8be035eb75.webp'
  };
  const services = [...appData.about.services].sort((a, b) => {
    const aOrder = serviceOrder.indexOf(a.id);
    const bOrder = serviceOrder.indexOf(b.id);
    return (aOrder < 0 ? serviceOrder.length : aOrder) - (bOrder < 0 ? serviceOrder.length : bOrder);
  });

  return `
    <div class="section-header about-main-header">
      <span class="section-tag">${aboutData.tag}</span>
      <h2 class="section-title gradient-text about-main-title">${aboutData.title}</h2>
      <p class="section-desc">${aboutData.description}</p>
    </div>

    <div class="about-grid">
      <div class="services-list" style="grid-column: span 2">
        ${services.map(srv => `
          <article
            class="service-item${srv.id === 'service-sales-funnels' ? ' service-item-featured' : ''}"
            style="${serviceImages[srv.id] ? `--service-background-image: url('${serviceImages[srv.id]}')` : ''}"
          >
            <div class="service-icon">${getIconSvg(srv.icon, 24)}</div>
            <h4 class="service-title">${isAr ? srv.titleAr : srv.titleEn}</h4>
            <p class="service-desc">${isAr ? srv.descAr : srv.descEn}</p>
          </article>
        `).join('')}
      </div>
    </div>
    ${getSectionConsultationCTAHTML()}
  `;
}

function getWhyChooseUsHTML() {
  const isAr = lang === 'ar';
  const defaultWhyData = initialData.whyChooseUs[lang];
  const whyData = { ...defaultWhyData, ...appData.whyChooseUs?.[lang] };
  const whyChooseImages = {
    partnership: '/fa515f81b6da97c1fdb1d477a9f97210b7f54c34.webp',
    budget: '/2feb351b5f5233db25bd7354706509d6a45b82ff.webp',
    tracking: '/60134b5389a4bdf261b46d27b94b1cff0584cb5a.webp',
    scaling: '/0ea0b2bc4b6fee73b832be2a9e3c524faf82bc14.webp'
  };
  const strategySteps = isAr
    ? [
      {
        number: '1',
        title: 'اجعل قرار الشراء أسهل وأسرع.',
        description: 'وفر تجربة شراء سلسة وعرضًا واضحًا يشجعه على إتمام طلبه دون تردد.',
        image: '/3c35d24c08bd026891eba506759f2d6972ada0ca.webp'
      },
      {
        number: '2',
        title: 'عزز ثقته وحول اهتمامه إلى قرار.',
        description: 'قدم له المعلومات والحوافز المناسبة، وعالج اعتراضاته لتشجيعه على الشراء.',
        image: '/30fa01e1c00c44d80a91838e745176e2c51e37e7.webp'
      },
      {
        number: '3',
        title: 'استعد اهتمامه وحفزه على الشراء.',
        description: 'أعد استهدافه برسائل وعروض مناسبة، وشجعه على العودة وإتمام طلبه.',
        image: '/ebbbbde3bbcd000db1cf9161ea5a2c1b2221085e.webp'
      }
    ]
    : [
      {
        number: '1',
        title: 'Make buying easier and faster.',
        description: 'Offer a smooth purchasing experience and a clear offer that encourages customers to complete their order without hesitation.',
        image: '/3c35d24c08bd026891eba506759f2d6972ada0ca.webp'
      },
      {
        number: '2',
        title: 'Build trust and turn interest into a decision.',
        description: 'Provide the right information and incentives, and address objections to encourage customers to buy.',
        image: '/30fa01e1c00c44d80a91838e745176e2c51e37e7.webp'
      },
      {
        number: '3',
        title: 'Re-engage visitors and encourage a purchase.',
        description: 'Retarget them with relevant messages and offers, and encourage them to return and complete their order.',
        image: '/ebbbbde3bbcd000db1cf9161ea5a2c1b2221085e.webp'
      }
    ];
  const strategyTitle = isAr
    ? 'لا تحتاج دائمًا إلى ميزانية إعلانية أكبر بل إلى استراتيجية تحول المزيد من الزوار إلى عملاء.'
    : "You don't always need a bigger ad budget; you need a strategy that turns more visitors into customers.";
  const strategyDescription = isAr
    ? 'قد تستثمر مئات الآلاف في حملاتك الإعلانية، ومع ذلك تفقد فرصًا بيعية ثمينة بسبب ثغرات في رحلة العميل. في Ninety Nine، نحلل سلوك جمهورك، ونطور رسائلك التسويقية، ونحسن تجربة الشراء؛ لنساعدك على تحقيق أقصى استفادة من ميزانياتك الإعلانية وزيادة العائد من استثماراتك.'
    : 'You may invest hundreds of thousands in advertising campaigns and still lose valuable sales opportunities because of gaps in the customer journey. At Ninety Nine, we analyze audience behavior, refine your marketing messages, and improve the buying experience to help you get the most from your ad budget and increase returns.';
  const previousDefaultTitle = isAr ? 'لماذا تختارنا؟' : 'Why Choose Us?';
  if (whyData.title === previousDefaultTitle) {
    whyData.title = defaultWhyData.title;
  }

  const whyTitleHTML = isAr
    ? escapeHtml(whyData.title).replace(/\n/g, '<br>')
    : escapeHtml(whyData.title);
  const whyIntroductionHTML = isAr
    ? escapeHtml(whyData.introduction)
      .replace('مدروسة، وقرارات مبنية على البيانات،', 'مدروسة، وقرارات مبنية على البيانات،<br>')
      .replace('وخبرة تعرف أين تستثمر ميزانيتك وكيف تحوّل إنفاقك الإعلاني', 'وخبرة تعرف أين تستثمر ميزانيتك وكيف تحوّل<br>إنفاقك الإعلاني')
    : escapeHtml(whyData.introduction);

  return `
    <div class="section-header why-choose-header why-choose-main-header">
      <span class="section-tag">${whyData.tag}</span>
      <h2 class="section-title gradient-text why-choose-main-title">${whyTitleHTML}</h2>
      <p class="section-desc why-choose-intro">${whyIntroductionHTML}</p>
    </div>

    <div class="why-choose-grid">
      ${appData.whyChooseUs.items.map(item => `
        <div class="why-choose-card">
          ${whyChooseImages[item.id] ? `<img class="why-choose-image" src="${whyChooseImages[item.id]}" alt="" loading="lazy" />` : ''}
          <h3 class="why-choose-title">${isAr ? item.titleAr : item.titleEn}</h3>
          <p class="why-choose-desc">${isAr ? item.descAr : item.descEn}</p>
        </div>
      `).join('')}
    </div>

    <div class="conversion-strategy">
      <h3 class="conversion-strategy-title">${strategyTitle}</h3>
      <p class="conversion-strategy-description">${strategyDescription}</p>
      <div class="conversion-strategy-grid">
        ${strategySteps.map(step => `
          <article class="conversion-strategy-card">
            <span class="conversion-strategy-number">${step.number}</span>
            <h4 class="conversion-strategy-card-title">${step.title}</h4>
            <img class="conversion-strategy-image" src="${step.image}" alt="" loading="lazy" />
            <p class="conversion-strategy-card-description">${step.description}</p>
          </article>
        `).join('')}
      </div>
      <button class="btn-primary conversion-strategy-cta" onclick="window.location.hash='contacts'; navigateTo('contacts');">
        ${isAr ? 'احجز استشارة مجانية' : 'Book a Free Consultation'}
      </button>
    </div>
  `;
}

function getCategoryLabel(category) {
  const labels = {
    video: 'فيديو',
    ads: 'إعلانات',
    branding: 'هوية تجارية',
    social: 'تواصل اجتماعي'
  };
  return labels[category] || category;
}

function getServiceLabel(service) {
  const labels = {
    'Performance Ads': 'الإعلانات الممولة',
    'Media Production': 'إنتاج الفيديوهات',
    'Social Media': 'إدارة منصات التواصل',
    Branding: 'تصميم الهوية البصرية',
    'Full Package': 'باقة متكاملة'
  };
  return labels[service] || service;
}

function getWorksIntroHTML(isPageHeader = false) {
  const isAr = lang === 'ar';
  const titleTag = isPageHeader ? 'h1' : 'h2';
  const titleClass = `${isPageHeader ? 'gradient-text works-main-title' : 'section-title gradient-text works-main-title'}${isAr ? ' works-main-title-ar' : ''}`;

  return `
    <span class="section-tag">${isAr ? '' : 'OUR SUCCESS PARTNERS'}</span>
    <${titleTag} class="${titleClass}">${isAr ? 'مشاريع صنعت فرقًا حقيقيًا<br>ونتائج تتحدث عن نفسها.' : 'Projects that made a real difference, with results that speak for themselves.'}</${titleTag}>
    <p class="section-desc works-intro-desc">${isAr
      ? 'من بناء العلامات التجارية إلى الحملات الإعلانية وإطلاق المنتجات، نضع استراتيجياتنا موضع التنفيذ لنصنع قصص نجاح تعكس قيمة الإبداع والتسويق القائم على النتائج.'
      : 'We are proud to partner with leading companies, showrooms, and brands across diverse industries in Egypt and beyond. They trusted our strategies, and together we have built success stories and achieved measurable growth.'}</p>
  `;
}

function getWorksHTML(limit = null, showIntro = true) {
  const isAr = lang === 'ar';
  const categories = [
    { id: 'all', labelEn: 'All Projects', labelAr: 'جميع الأعمال' },
    { id: 'video', labelEn: 'Video Commercials', labelAr: 'إعلانات الفيديو' },
    { id: 'ads', labelEn: 'Performance Ads', labelAr: 'حملات ممولة' },
    { id: 'branding', labelEn: 'Branding Identity', labelAr: 'هوية بصريّة' },
    { id: 'social', labelEn: 'Social Media', labelAr: 'مواقع التواصل' }
  ];

  const orderedWorks = normalizeWorkOrder();
  const filteredWorks = currentFilter === 'all' ? orderedWorks : orderedWorks.filter(w => w.category === currentFilter);
  const sourceWorks = limit ? orderedWorks : filteredWorks;
  const videoWorks = sourceWorks.filter(w => w.category === 'video');
  const otherWorks = sourceWorks.filter(w => w.category !== 'video');
  const displayedVideoWorks = limit ? videoWorks.slice(0, limit) : videoWorks;
  const displayedOtherWorks = limit ? otherWorks.slice(0, limit) : otherWorks;
  const latestWorks = limit ? getLatestWorks(limit) : sourceWorks;
  const isVideoGrid = latestWorks.length > 0 && latestWorks.every(w => w.category === 'video');
  const shouldSeparateSections = limit === null
    ? currentFilter === 'all'
    : videoWorks.length > 0 && otherWorks.length > 0;

  const renderGrid = (works, videos = false) => `
    <div class="works-grid${videos ? ' works-grid--videos' : ''}">
      ${works.map(w => `
        <div class="work-card${w.category === 'video' ? ' work-card--video' : ''}" data-id="${w.id}">
          <div class="work-img-wrapper">
            ${w.image
              ? `<img data-media-ref="${w.image}" src="${getMediaSrc(w.image)}" alt="${isAr ? w.titleAr : w.titleEn}" class="work-img" />`
              : w.videoUrl
                ? `<video src="${getMediaSrc(w.videoUrl)}" class="work-img" muted playsinline preload="metadata" data-frame-preview aria-hidden="true"></video>`
                : ''}
            ${w.videoUrl ? '<div class="work-play-overlay">▶</div>' : ''}
            <span class="work-category-badge">${getCategoryLabel(w.category)}</span>
          </div>
          <div class="work-info">
            <h3 class="work-title">${isAr ? w.titleAr : w.titleEn}</h3>
            <p class="work-summary">${isAr ? w.summaryAr : w.summaryEn}</p>
            <div class="work-metrics">
              <span class="metric-tag">🔥 ${isAr ? w.metricsAr : w.metricsEn}</span>
            </div>
          </div>
        </div>
      `).join('')}
    </div>
  `;
  const renderSection = (title, works, videos = false, description = '') => works.length
    ? `
      <section class="works-category-section">
        ${title ? `<h2 class="gradient-text works-category-title${description ? ' works-category-title--with-description' : ''}">${title}</h2>` : ''}
        ${description ? `<p class="works-category-description">${description}</p>` : ''}
        ${renderGrid(works, videos)}
      </section>
    `
    : '';
  const worksContent = shouldSeparateSections
    ? `${renderSection(
      '',
      displayedVideoWorks,
      true
    )}${renderSection(
      isAr
        ? 'تصميمات تصنع الانطباع الأول\nوتبرز هويـــــــة علامتك التجارية.'
        : 'Designs, Ads & Other Projects',
      displayedOtherWorks,
      false,
      isAr
        ? 'نستعرض مجموعة من أعمالنا في تصميم محتوى السوشيال ميديا لمختلف العلامات التجارية والقطاعات، حيث تلتقي الأفكار الإبداعية مع الهوية البصرية لصناعة محتوى يستحق المشاهدة.'
        : 'Explore a selection of our social media design work across brands and industries, where creative ideas meet visual identity to create content worth watching.'
    )}`
    : renderGrid(latestWorks, isVideoGrid);

  return `
    ${showIntro ? `<div class="section-header works-section-header">${getWorksIntroHTML()}</div>` : ''}

    ${limit === null ? `
      <div class="portfolio-filters">
        ${categories.map(c => `
          <button class="filter-btn ${currentFilter === c.id ? 'active' : ''}" data-cat="${c.id}">
            ${isAr ? c.labelAr : c.labelEn}
          </button>
        `).join('')}
      </div>
    ` : ''}

    ${worksContent}

    ${limit !== null ? `
      <div style="display:flex; justify-content:center; margin-top:28px;">
        <button class="btn-secondary works-view-more" onclick="navigateTo('works')">
          ${isAr ? 'للمزيد' : 'View More'}
        </button>
      </div>
    ` : ''}
    ${getSectionConsultationCTAHTML()}
  `;
}

function getCampaignResultsHTML() {
  const isAr = lang === 'ar';
  const content = appData.campaignResults[isAr ? 'ar' : 'en'];

  return `
    <div class="section-header campaign-results-header">
      <h2 class="section-title gradient-text campaign-results-title">${escapeHtml(content.title)}</h2>
      <p class="section-desc">${escapeHtml(content.description)}</p>
    </div>
    ${campaignResultItems.length ? `
      <div class="campaign-results-grid">
        ${campaignResultItems.map(result => {
          const caption = isAr ? (result.captionAr || result.captionEn) : (result.captionEn || result.captionAr);
          return `
            <article
              class="campaign-result-card"
              data-result-id="${escapeHtml(result.id)}"
              role="button"
              tabindex="0"
              aria-haspopup="dialog"
              aria-label="${escapeHtml(`${caption} - ${isAr ? 'عرض التفاصيل' : 'View details'}`)}"
            >
              <img
                class="campaign-result-image"
                data-media-ref="${escapeHtml(result.image)}"
                src="${escapeHtml(getMediaSrc(result.image))}"
                alt="${escapeHtml(caption)}"
                loading="lazy"
              />
              <p class="campaign-result-caption">${escapeHtml(caption)}</p>
              <span class="campaign-result-details-link" aria-hidden="true">${isAr ? 'عرض التفاصيل' : 'View details'} <span>↗</span></span>
            </article>
          `;
        }).join('')}
      </div>
    ` : ''}
    ${getSectionConsultationCTAHTML()}
  `;
}

function getClientsIntroHTML(isPageHeader = false) {
  const isAr = lang === 'ar';
  const titleTag = isPageHeader ? 'h1' : 'h2';
  const titleClass = isPageHeader
    ? 'gradient-text clients-intro-title'
    : 'section-title gradient-text clients-intro-title';

  return `
    <span class="section-tag">${isAr ? '' : 'CLIENTS & TESTIMONIALS'}</span>
    <${titleTag} class="${titleClass}">${isAr ? 'نجاحات عملائنا خير دليل<br>على قيمة مـــــــا نقدمه.' : 'Our Clients’ Feedback Is the Best Proof of Our Results!'}</${titleTag}>
    <p class="section-desc clients-intro-desc">${isAr
      ? 'استمع إلى تجارب أصحاب الأعمال الذين شهدوا نقلة حقيقية في مبيعاتهم ونمو أعمالهم بعد الشراكة مع Ninety Nine.'
      : 'Hear from business owners who saw a real transformation in sales and business growth after partnering with Ninety Nine.'}</p>
  `;
}

function getClientLogosHTML() {
  const isAr = lang === 'ar';
  const clientLogos = [...bundledClientLogoFiles, ...appData.clients];
  const logosPerLoop = clientLogos.length
    ? Math.max(1, Math.ceil(1200 / (clientLogos.length * 274)))
    : 0;
  const loopLogos = Array.from({ length: logosPerLoop }, () => clientLogos).flat();
  return `
    ${clientLogos.length ? `
      <div class="clients-marquee" aria-label="${isAr ? 'شعارات شركاء النجاح' : 'Client partner logos'}">
        <div class="clients-marquee-track">
          ${[0, 1, 2].map(copy => `
            <div class="clients-marquee-group"${copy ? ' aria-hidden="true"' : ''}>
              ${loopLogos.map(c => `
                <div class="client-logo-card">
                  <img src="${getMediaSrc(c.image)}" alt="" loading="lazy" />
                </div>
              `).join('')}
            </div>
          `).join('')}
        </div>
      </div>
    ` : ''}
  `;
}

function getTestimonialsHTML() {
  const isAr = lang === 'ar';
  return `
    <div class="testimonials-grid">
      ${appData.testimonials.map(t => `
        <div class="testimonial-card">
          <p class="testimonial-quote">"${isAr ? t.quoteAr : t.quoteEn}"</p>
          <div class="stars">${Array(t.rating).fill(getIconSvg('Star', 18)).join('')}</div>
          <div class="client-profile">
            <div class="client-name">
              <span>${isAr ? t.nameAr : t.nameEn}</span>
              <span class="verified-badge" role="img" aria-label="${isAr ? 'حساب موثق' : 'Verified account'}">${getIconSvg('Check', 9)}</span>
            </div>
            <div class="client-role">${isAr ? t.roleAr : t.roleEn}</div>
          </div>
        </div>
      `).join('')}
    </div>
    ${getSectionConsultationCTAHTML()}
  `;
}

function getClientsHTML(showIntro = true, showLogos = true) {
  return `
    ${showIntro ? `<div class="section-header clients-section-header">${getClientsIntroHTML()}</div>` : ''}
    ${showLogos ? getClientLogosHTML() : ''}
    ${getTestimonialsHTML()}
  `;
}

function getTeamHTML() {
  const isAr = lang === 'ar';
  return appData.teamMembers.length
    ? `
      <div class="team-grid">
        ${appData.teamMembers.map(member => `
          <article class="team-card" data-id="${escapeHtml(member.id)}" role="button" tabindex="0" aria-haspopup="dialog" aria-label="${escapeHtml(`${member.name} - ${member.jobTitle}`)}">
            <img class="team-card-image" data-media-ref="${escapeHtml(member.image)}" src="${escapeHtml(getMediaSrc(member.image))}" alt="${escapeHtml(member.name)}" loading="lazy" />
            <div class="team-card-content">
              <h2 class="team-card-name">${escapeHtml(member.name)}</h2>
              <p class="team-card-role">${escapeHtml(member.jobTitle)}</p>
            </div>
          </article>
        `).join('')}
      </div>
    `
    : `<p class="team-empty-state">${isAr ? 'سيتم إضافة أعضاء فريقنا قريباً.' : 'Our team will be introduced here soon.'}</p>`;
}

function getPlansHTML() {
  const isAr = lang === 'ar';
  return `
    <div class="section-header plans-section-header">
      <span class="section-tag">${isAr ? '' : 'PLANS & SERVICES'}</span>
      <h2 class="section-title gradient-text plans-main-title">${isAr ? 'اخـــــــتر البــــــــــــــــــــــــاقة المنـــــــــاسبة\nواترك لنا مهمة تطوير حضورك الرقمي.' : 'Choose the Right Package\nand Let Us Develop Your Digital Presence.'}</h2>
      <p class="section-desc">${isAr ? 'سواء كنت تبدأ رحلتك التسويقية أو تسعى لتوسيع نشاطك، نقدم لك باقات متكاملة تجمع بين صناعة المحتوى وإدارة الحملات الإعلانية والاستراتيجيات التسويقية، وفقًا لاحتياجات مشروعك وأهدافه.' : 'Whether you are starting your marketing journey or looking to scale your business, our integrated packages combine content creation, campaign management, and marketing strategies tailored to your project needs and goals.'}</p>
    </div>

    <div class="plans-grid">
      ${appData.plans.map(p => {
        const features = isAr ? p.featuresAr : p.featuresEn;
        return `
          <div class="plan-card ${p.popular ? 'popular' : ''}">
            ${p.popular ? `<span class="popular-tag">${isAr ? 'الأكثر طلباً' : 'MOST POPULAR'}</span>` : ''}
            <h3 class="plan-name">${isAr ? p.nameAr : p.nameEn}</h3>
            <ul class="plan-features">
              ${features.map(f => `<li>${getIconSvg('Check', 18)} <span>${f}</span></li>`).join('')}
            </ul>
            <button class="btn-primary plan-order-btn" data-id="${p.id}" style="width:100%; justify-content:center;">
              ${isAr ? 'اطلب الباقة الآن' : 'Request Plan Now'}
            </button>
          </div>
        `;
      }).join('')}
    </div>
  `;
}

function getSocialLinksHTML() {
  const platforms = [
    {
      url: appData.settings.facebook,
      label: 'Facebook',
      path: 'M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z'
    },
    {
      url: appData.settings.instagram,
      label: 'Instagram',
      path: 'M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z'
    },
    {
      url: appData.settings.tiktok,
      label: 'TikTok',
      path: 'M12.53.02C13.84 0 15.14.01 16.44 0c.08 1.52.63 3.09 1.73 4.12 1.1 1.07 2.6 1.56 4.08 1.72v4c-1.38-.05-2.76-.38-4-.98-.54-.25-1.05-.57-1.55-.9-.01 2.86.01 5.72-.02 8.58-.08 1.37-.53 2.73-1.34 3.84-1.3 1.85-3.55 3.06-5.82 3.1-1.39.08-2.78-.3-3.96-1.05-1.96-1.24-3.29-3.5-3.33-5.83-.13-1.45.27-2.93 1.03-4.17 1.23-2.03 3.49-3.34 5.86-3.4.42-.03.84-.01 1.26.05v4.21c-.94-.31-2-.22-2.85.29-.62.36-1.1.94-1.35 1.61-.21.52-.26 1.1-.16 1.66.17 1.06.98 2 2 2.36.64.22 1.34.23 1.99.04 1.03-.3 1.88-1.17 2.1-2.22.08-.37.09-.76.09-1.14V.02z'
    },
    {
      url: appData.settings.linkedin,
      label: 'LinkedIn',
      path: 'M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.35V9h3.414v1.561h.049c.476-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.124 2.062 2.062 0 0 1 0 4.124zM7.119 20.452H3.554V9h3.565v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z'
    }
  ].filter(platform => platform.url);

  return `
    <div class="contact-social-links">
      ${platforms.map(({ url, label, path }) => `
        <a href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer" class="contact-social-link" aria-label="${label}">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="${path}"/></svg>
        </a>
      `).join('')}
    </div>
  `;
}

function getContactHTML() {
  const isAr = lang === 'ar';
  return `
    <div class="section-header ${isAr ? 'contact-section-header-ar' : ''}">
      <span class="section-tag">${isAr ? '' : 'GET IN TOUCH'}</span>
      <h2 class="section-title gradient-text ${isAr ? 'contact-section-title-ar' : ''}">${isAr ? 'لنجعل أهدافك التسويقية واقعًا ملموسًا.' : 'Let’s Shoot Your Brand To The Top'}</h2>
      ${isAr ? '<p class="section-desc contact-section-desc">أخبرنا عن مشروعك وطموحاتك، وسيعمل فريقنا على فهم احتياجاتك،<br>واقتراح الحلول التسويقية المناسبة لتحقيق أهدافك.</p>' : ''}
    </div>

    <div class="contact-container">
      <div class="contact-info-card">
        <div class="info-item">
          <div class="info-icon">
            <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"></rect><path d="m3 7 9 6 9-6"></path></svg>
          </div>
          <div class="info-details">
            <p>${appData.settings.contactEmail}</p>
          </div>
        </div>
        <div class="info-item">
          <div class="info-icon">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2A19.8 19.8 0 0 1 3 5.18 2 2 0 0 1 5 3h3a2 2 0 0 1 2 1.72c.12.9.34 1.78.65 2.62a2 2 0 0 1-.45 2.11L9 10.66a16 16 0 0 0 4.34 4.34l1.21-1.2a2 2 0 0 1 2.11-.46c.84.31 1.72.53 2.62.65A2 2 0 0 1 22 16.92z"></path></svg>
          </div>
          <div class="info-details">
            <p class="contact-phone-number" dir="ltr">${escapeHtml(appData.settings.contactPhone).replace(/0(10|11|12|15)(\d{8})/g, '0<span class="phone-prefix">$1</span>$2')}</p>
          </div>
        </div>
        <div class="info-item">
          <div class="info-icon">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0z"></path><circle cx="12" cy="10" r="2.5"></circle></svg>
          </div>
          <div class="info-details">
            <p>${isAr ? appData.settings.officeAddressAr : appData.settings.officeAddressEn}</p>
          </div>
        </div>

        ${appData.settings.contactPhone || appData.settings.whatsapp ? `
          <a class="contact-whatsapp-link" href="${getWhatsAppUrl()}" target="_blank" rel="noopener noreferrer">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
            ${isAr ? 'تواصل معنا واتساب' : 'Chat with us on WhatsApp'}
          </a>
        ` : ''}

        ${getSocialLinksHTML()}
      </div>

      <div class="contact-form">
        <form id="public-contact-form">
          <div class="form-group">
            <label class="form-label">${isAr ? 'الاسم بالكامل' : 'Your Name'}</label>
            <input type="text" id="cf-name" class="form-input" required placeholder="${isAr ? 'مثال: عبد العزيز علي' : 'Alex Smith'}" />
          </div>
          <div class="form-group">
            <label class="form-label">${isAr ? 'البريد الإلكتروني' : 'Email Address'}</label>
            <input type="email" id="cf-email" class="form-input" required placeholder="alex@company.com" />
          </div>
          <div class="form-group">
            <label class="form-label">${isAr ? 'رقم الجوال' : 'Phone Number'}</label>
            <input type="tel" id="cf-phone" class="form-input" required placeholder="+966 50 123 4567" />
          </div>
          <div class="form-group">
            <label class="form-label">${isAr ? 'الخدمة المطلوبة' : 'Service Needed'}</label>
            <input type="text" id="cf-service" class="form-input" required placeholder="${isAr ? 'مثال: الإعلانات الممولة' : 'e.g. Performance Ads'}" />
          </div>
          <div class="form-group">
            <label class="form-label">${isAr ? 'تفاصيل المشروع' : 'Project Details'}</label>
            <textarea id="cf-msg" class="form-textarea" rows="4" required placeholder="${isAr ? 'اكتب نبذة عن مشروعك وأهدافك...' : 'Tell us about your brand goals...'}" ></textarea>
          </div>
          <button type="submit" class="btn-primary" style="width:100%; justify-content:center; padding:15px;">
             ${isAr ? 'إرسال الرسالة إلى فريق التسويق' : 'Send Message To Agency'}
          </button>
        </form>
      </div>
    </div>
  `;
}

function attachViewEvents() {
  const isAr = lang === 'ar';

  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.onclick = () => {
      currentFilter = btn.dataset.cat;
      const worksContainer = document.getElementById('app-view');
      if (worksContainer) renderApp();
    };
  });

  document.querySelectorAll('.work-card').forEach(card => {
    const previewVideo = card.querySelector('video[data-frame-preview]');
    if (previewVideo) {
      const seekPreviewFrame = () => {
        if (Number.isFinite(previewVideo.duration) && previewVideo.duration > 0) {
          previewVideo.currentTime = Math.min(1, previewVideo.duration / 2);
        }
      };
      if (previewVideo.readyState >= 1) {
        seekPreviewFrame();
      } else {
        previewVideo.addEventListener('loadedmetadata', seekPreviewFrame, { once: true });
      }
    }

    card.onclick = () => {
      const item = appData.works.find(w => w.id === card.dataset.id);
      if (item) openProjectModal(item);
    };
  });

  document.querySelectorAll('.campaign-result-card').forEach(card => {
    const openResultDetails = () => {
      const item = campaignResultItems.find(result => result.id === card.dataset.resultId);
      if (item) openCampaignResultModal(item, card);
    };

    card.onclick = openResultDetails;
    card.onkeydown = event => {
      if (event.key !== 'Enter' && event.key !== ' ') return;
      event.preventDefault();
      openResultDetails();
    };
  });

  document.querySelectorAll('.team-card').forEach(card => {
    const openMemberProfile = () => {
      const member = appData.teamMembers.find(item => item.id === card.dataset.id);
      if (member) openTeamMemberModal(member, card);
    };

    card.onclick = openMemberProfile;
    card.onkeydown = event => {
      if (event.key !== 'Enter' && event.key !== ' ') return;
      event.preventDefault();
      openMemberProfile();
    };
  });

  document.querySelectorAll('.plan-order-btn').forEach(btn => {
    btn.onclick = () => {
      const plan = appData.plans.find(p => p.id === btn.dataset.id);
      if (plan) openOrderModal(plan);
    };
  });

  const contactForm = document.getElementById('public-contact-form');
  if (contactForm) {
    contactForm.onsubmit = async (e) => {
      e.preventDefault();
      const newMsg = {
        name: document.getElementById('cf-name').value,
        email: document.getElementById('cf-email').value,
        phone: document.getElementById('cf-phone').value,
        service: document.getElementById('cf-service').value,
        budget: 'Standard',
        message: document.getElementById('cf-msg').value,
        date: new Date().toISOString().replace('T', ' ').slice(0, 16),
        read: false
      };
      try {
        const result = await submitMessageToApi(newMsg);
        appData.messages.unshift({ ...newMsg, id: result.id });
        saveLocalData();
        contactForm.reset();
        showToast(isAr ? 'شكراً لتواصلك! تم استلام رسالتك وسيتم الرد خلال ساعات.' : 'Thank you! Message sent to Ninety Nine agency inbox.');
      } catch (error) {
        console.error('Could not submit contact message:', error);
        showToast(
          isAr ? 'تعذر إرسال الرسالة. حاول مرة أخرى لاحقاً.' : 'Could not send your message. Please try again later.',
          'error'
        );
      }
    };
  }
}

function getVideoEmbedHTML(url) {
  if (!url) return null;
  if (url.includes('...[local-video]')) {
    return `<div style="padding:40px; text-align:center; background:rgba(239,68,68,0.1); border:1px solid rgba(239,68,68,0.3); border-radius:var(--radius-md); margin-bottom:20px; color:#f87171;">⚠️ ${lang === 'ar' ? 'الفيديو تالف — يرجى إعادة رفعه' : 'Video corrupted — please re-upload'}</div>`;
  }
  const resolved = resolveMediaUrl(url) || url;
  // YouTube
  const ytMatch = resolved.match(/(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([\w-]+)/);
  if (ytMatch) {
    return `<iframe src="https://www.youtube.com/embed/${ytMatch[1]}?autoplay=1" style="width:100%; height:400px; border:none; border-radius:var(--radius-md); margin-bottom:20px; background:#000;" allow="autoplay; encrypted-media" allowfullscreen></iframe>`;
  }
  // Vimeo
  const vimeoMatch = resolved.match(/vimeo\.com\/(\d+)/);
  if (vimeoMatch) {
    return `<iframe src="https://player.vimeo.com/video/${vimeoMatch[1]}?autoplay=1" style="width:100%; height:400px; border:none; border-radius:var(--radius-md); margin-bottom:20px; background:#000;" allow="autoplay" allowfullscreen></iframe>`;
  }
  // Google Drive
  const driveMatch = resolved.match(/drive\.google\.com\/file\/d\/([\w-]+)/);
  if (driveMatch) {
    return `<iframe src="https://drive.google.com/file/d/${driveMatch[1]}/preview" style="width:100%; height:400px; border:none; border-radius:var(--radius-md); margin-bottom:20px; background:#000;" allow="autoplay" allowfullscreen></iframe>`;
  }
  // Direct video file, blob URL, or IndexedDB-resolved URL
  if (/\.(mp4|webm|ogg|mov)(\?|$)/i.test(resolved) || resolved.startsWith('data:video/') || resolved.startsWith('blob:')) {
    return `<video controls playsinline webkit-playsinline preload="metadata" style="width:100%; max-height:420px; border-radius:var(--radius-md); margin-bottom:20px; background:#000;" src="${resolved}"></video>`;
  }
  if (isIdbRef(url)) {
    return `<div style="padding:40px; text-align:center; background:rgba(0,0,0,0.3); border-radius:var(--radius-md); margin-bottom:20px;">⏳ ${lang === 'ar' ? 'جاري تحميل الفيديو...' : 'Loading video...'}</div>`;
  }
  return `<video controls playsinline webkit-playsinline preload="metadata" style="width:100%; max-height:420px; border-radius:var(--radius-md); margin-bottom:20px; background:#000;" src="${resolved}"></video>`;
}

function closeProjectModal() {
  const modal = document.getElementById('project-modal');
  if (modal) {
    // Stop any playing video/iframe
    const video = modal.querySelector('video');
    if (video) { video.pause(); video.src = ''; }
    const iframe = modal.querySelector('iframe');
    if (iframe) { iframe.src = ''; }
    modal.classList.remove('active');
  }
}

function openTeamMemberModal(member, trigger) {
  const isAr = lang === 'ar';
  let modal = document.getElementById('team-member-modal');
  if (!modal) {
    modal = document.createElement('div');
    modal.id = 'team-member-modal';
    modal.className = 'modal-overlay';
    document.body.appendChild(modal);
  }

  modal.innerHTML = `
    <div class="modal-card team-profile-modal" role="dialog" aria-modal="true" aria-labelledby="team-profile-name">
      <button class="modal-close" type="button" aria-label="${isAr ? 'إغلاق' : 'Close'}">&times;</button>
      <div class="team-profile-layout">
        <img class="team-profile-image" data-media-ref="${escapeHtml(member.image)}" src="${escapeHtml(getMediaSrc(member.image))}" alt="${escapeHtml(member.name)}" />
        <div class="team-profile-details">
          <h2 class="team-profile-name" id="team-profile-name">${escapeHtml(member.name)}</h2>
          <p class="team-profile-role">${escapeHtml(member.jobTitle)}</p>
          <p class="team-profile-description">${escapeHtml(member.description)}</p>
        </div>
      </div>
    </div>
  `;
  modal.classList.add('active');

  const closeButton = modal.querySelector('.modal-close');
  const close = () => {
    modal.classList.remove('active');
    if (trigger.isConnected) trigger.focus();
  };
  closeButton.onclick = close;
  modal.onclick = event => {
    if (event.target === modal) close();
  };
  modal.onkeydown = event => {
    if (event.key === 'Escape') close();
  };
  closeButton.focus();

  if (isIdbRef(member.image) && !resolveMediaUrl(member.image)) {
    cacheMediaRef(member.image).then(blobUrl => {
      const image = modal.querySelector('.team-profile-image');
      if (blobUrl && modal.classList.contains('active') && image?.dataset.mediaRef === member.image) {
        image.src = blobUrl;
      }
    }).catch(error => {
      console.error('Could not load the team member photo:', error);
    });
  }
}

function openCampaignResultModal(result, trigger) {
  const isAr = lang === 'ar';
  const caption = isAr
    ? (result.captionAr || result.captionEn)
    : (result.captionEn || result.captionAr);
  const description = isAr
    ? (result.descriptionAr || result.descriptionEn)
    : (result.descriptionEn || result.descriptionAr);
  let modal = document.getElementById('campaign-result-modal');
  if (!modal) {
    modal = document.createElement('div');
    modal.id = 'campaign-result-modal';
    modal.className = 'modal-overlay';
    document.body.appendChild(modal);
  }

  modal.innerHTML = `
    <div class="modal-card campaign-result-modal-card" role="dialog" aria-modal="true" aria-labelledby="campaign-result-modal-title">
      <button class="modal-close" type="button" aria-label="${isAr ? 'إغلاق' : 'Close'}">&times;</button>
      <img
        class="campaign-result-modal-image"
        src="${escapeHtml(getMediaSrc(result.image))}"
        alt="${escapeHtml(caption)}"
      />
      <div class="campaign-result-modal-copy" dir="${isAr ? 'rtl' : 'ltr'}">
        <h2 id="campaign-result-modal-title">${escapeHtml(caption)}</h2>
        ${description ? `<p>${escapeHtml(description)}</p>` : ''}
      </div>
    </div>
  `;
  modal.classList.add('active');

  const closeButton = modal.querySelector('.modal-close');
  const close = () => {
    modal.classList.remove('active');
    if (trigger.isConnected) trigger.focus();
  };
  closeButton.onclick = close;
  modal.onclick = event => {
    if (event.target === modal) close();
  };
  modal.onkeydown = event => {
    if (event.key === 'Escape') close();
  };
  closeButton.focus();
}

function openProjectModal(item) {
  const isAr = lang === 'ar';
  const projectUrl = getSafeProjectUrl(item.projectUrl);
  let modal = document.getElementById('project-modal');
  if (!modal) {
    modal = document.createElement('div');
    modal.id = 'project-modal';
    modal.className = 'modal-overlay';
    document.body.appendChild(modal);
  }

  const hasVideo = !!item.videoUrl;
  const resolvedVideo = resolveMediaUrl(item.videoUrl);
  let mediaHTML;
  if (hasVideo) {
    if (isIdbRef(item.videoUrl) && !resolvedVideo) {
      mediaHTML = `<div style="padding:40px; text-align:center; background:rgba(0,0,0,0.3); border-radius:var(--radius-md); margin-bottom:20px;">⏳ ${isAr ? 'جاري تحميل الفيديو...' : 'Loading video...'}</div>`;
    } else {
      mediaHTML = getVideoEmbedHTML(resolvedVideo || item.videoUrl);
    }
  } else {
    mediaHTML = `<img class="project-modal-image" data-media-ref="${item.image || ''}" src="${getMediaSrc(item.image)}" alt="${escapeHtml(isAr ? item.titleAr : item.titleEn)}" />`;
  }

  modal.innerHTML = `
    <div class="modal-card project-modal-card">
      <button class="modal-close" onclick="closeProjectModal()">&times;</button>
      ${mediaHTML}
      <span class="work-category-badge" style="position:static; display:inline-block; margin-bottom:12px;">${getCategoryLabel(item.category)}</span>
      <h2 style="font-size:1.8rem; margin-bottom:10px;">${isAr ? item.titleAr : item.titleEn}</h2>
      <p style="color:var(--accent-green); font-weight:700; margin-bottom:16px;">👤 ${isAr ? 'العميل:' : 'Client:'} ${isAr ? item.clientAr : item.clientEn}</p>
      <p style="color:var(--text-secondary); margin-bottom:20px; font-size:1.05rem; line-height:1.7;">${isAr ? item.detailsAr : item.detailsEn}</p>
      <div style="background:var(--bg-card); padding:16px; border-radius:var(--radius-md); border:1px solid var(--border-color); display:flex; gap:10px; align-items:center;">
        <span style="font-size:1.3rem;">📊</span>
        <span style="font-weight:800; color:var(--accent-green);">${isAr ? item.metricsAr : item.metricsEn}</span>
      </div>
      ${projectUrl ? `
        <a class="btn-primary work-project-link" href="${escapeHtml(projectUrl)}" target="_blank" rel="noopener noreferrer">
          ${isAr ? 'زيارة المشروع' : 'Visit Project'}
        </a>
      ` : ''}
    </div>
  `;
  modal.classList.add('active');

  const projectVideo = modal.querySelector('video');
  if (projectVideo) {
    projectVideo.muted = false;
    const playRequest = projectVideo.play();
    if (playRequest && typeof playRequest.catch === 'function') {
      playRequest.catch((error) => {
        if (error.name !== 'NotAllowedError') {
          console.warn('Could not start project video playback:', error);
        }
      });
    }
  }

  if (hasVideo && isIdbRef(item.videoUrl) && !resolvedVideo) {
    cacheMediaRef(item.videoUrl).then(blobUrl => {
      if (blobUrl && modal.classList.contains('active')) {
        const videoContainer = modal.querySelector('.modal-card');
        if (videoContainer) {
          const loadingEl = videoContainer.querySelector('div');
          if (loadingEl) {
            loadingEl.outerHTML = getVideoEmbedHTML(blobUrl);
          }
        }
      }
    });
  } else if (!hasVideo && isIdbRef(item.image) && !resolveMediaUrl(item.image)) {
    cacheMediaRef(item.image).then(blobUrl => {
      const img = modal.querySelector('img[data-media-ref]');
      if (img && blobUrl) img.src = blobUrl;
    });
  }

  modal.onclick = (e) => {
    if (e.target === modal) closeProjectModal();
  };
}

function openOrderModal(plan) {
  const isAr = lang === 'ar';
  let modal = document.getElementById('order-modal');
  if (!modal) {
    modal = document.createElement('div');
    modal.id = 'order-modal';
    modal.className = 'modal-overlay';
    document.body.appendChild(modal);
  }

  modal.innerHTML = `
    <div class="modal-card">
      <button class="modal-close" onclick="document.getElementById('order-modal').classList.remove('active')">&times;</button>
      <h2 style="font-size:1.6rem; margin-bottom:8px;">${isAr ? 'طلب الاشتراك في الباقة' : 'Complete Plan Order'}</h2>
      <p style="color:var(--accent-green); font-size:1.2rem; font-weight:800; margin-bottom:20px;">
        ${isAr ? plan.nameAr : plan.nameEn}
      </p>

      <form id="order-form">
        <div class="form-group">
          <label class="form-label">${isAr ? 'الاسم بالكامل' : 'Full Name'}</label>
          <input type="text" id="ord-name" class="form-input" required placeholder="${isAr ? 'مثال: محمد أحمد' : 'John Doe'}" />
        </div>
        <div class="form-group">
          <label class="form-label">${isAr ? 'البريد الإلكتروني' : 'Email Address'}</label>
          <input type="email" id="ord-email" class="form-input" required placeholder="name@company.com" />
        </div>
        <div class="form-group">
          <label class="form-label">${isAr ? 'رقم الهاتف / الواتساب' : 'Phone / WhatsApp'}</label>
          <input type="tel" id="ord-phone" class="form-input" required placeholder="+966 50 000 0000" />
        </div>
        <button type="submit" class="btn-primary" style="width:100%; justify-content:center; padding:14px; margin-top:10px;">
          ${isAr ? 'تأكيد إرسال الطلب' : 'Confirm Order'}
        </button>
      </form>
    </div>
  `;
  modal.classList.add('active');

  document.getElementById('order-form').onsubmit = async (e) => {
    e.preventDefault();
    const newMsg = {
      name: document.getElementById('ord-name').value,
      email: document.getElementById('ord-email').value,
      phone: document.getElementById('ord-phone').value,
      service: `Plan Order: ${isAr ? plan.nameAr : plan.nameEn}`,
      budget: '-',
      message: `Subscription requested for ${plan.nameEn}`,
      date: new Date().toISOString().replace('T', ' ').slice(0, 16),
      read: false
    };
    try {
      const result = await submitMessageToApi(newMsg);
      appData.messages.unshift({ ...newMsg, id: result.id });
      saveLocalData();
      modal.classList.remove('active');
      showToast(isAr ? 'تم استلام طلبك بنجاح! سيتواصل معك فريق التسويق فوراً' : 'Order received!');
    } catch (error) {
      console.error('Could not submit plan order:', error);
      showToast(
        isAr ? 'تعذر إرسال الطلب. حاول مرة أخرى لاحقاً.' : 'Could not submit your order. Please try again later.',
        'error'
      );
    }
  };
}

function renderFooter() {
  const isAr = lang === 'ar';
  const container = document.getElementById('footer');
  if (!container) return;

  container.innerHTML = `
    <div class="footer-container">
      <div class="footer-brand">
        <img src="logo.webp" alt="Ninety Nine Logo" style="height:48px;" />
        <p>${isAr ? 'وكالة Ninety Nine للتسويق الرقمي وإنتاج الفيديوهات الإعلانية. نبتكر الاستراتيجيات ونحقق العوائد الاستثنائية.' : 'Ninety Nine Agency - High Impact Digital Marketing & Commercial Media Studio.'}</p>
        ${getSocialLinksHTML()}
      </div>

      <div class="footer-col">
        <h4>${isAr ? 'صفحات الموقع' : 'Pages'}</h4>
        <ul class="footer-links">
          <li><a onclick="navigateTo('home')">${isAr ? 'الرئيسية' : 'Home'}</a></li>
          <li><a onclick="navigateTo('about')">${isAr ? 'عن الشركة' : 'About'}</a></li>
          <li><a onclick="navigateTo('works')">${isAr ? 'معرض الأعمال' : 'Works'}</a></li>
          <li><a onclick="navigateTo('clients')">${isAr ? 'عملاؤنا' : 'Clients'}</a></li>
          <li><a onclick="navigateTo('team')">${isAr ? 'فريقنا' : 'Our Team'}</a></li>
          <li><a onclick="navigateTo('plans')">${isAr ? 'الباقات' : 'Plans'}</a></li>
          <li><a onclick="navigateTo('contacts')">${isAr ? 'تواصل معنا' : 'Contacts'}</a></li>
        </ul>
      </div>

      <div class="footer-col footer-contact-details">
        <div class="info-item">
          <div class="info-icon">
            <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"></rect><path d="m3 7 9 6 9-6"></path></svg>
          </div>
          <div class="info-details">
            <p>${escapeHtml(appData.settings.contactEmail)}</p>
          </div>
        </div>
        <div class="info-item">
          <div class="info-icon">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2A19.8 19.8 0 0 1 3 5.18 2 2 0 0 1 5 3h3a2 2 0 0 1 2 1.72c.12.9.34 1.78.65 2.62a2 2 0 0 1-.45 2.11L9 10.66a16 16 0 0 0 4.34 4.34l1.21-1.2a2 2 0 0 1 2.11-.46c.84.31 1.72.53 2.62.65A2 2 0 0 1 22 16.92z"></path></svg>
          </div>
          <div class="info-details">
            <p class="contact-phone-number" dir="ltr">${escapeHtml(appData.settings.contactPhone).replace(/0(10|11|12|15)(\d{8})/g, '0<span class="phone-prefix">$1</span>$2')}</p>
          </div>
        </div>
        <div class="info-item">
          <div class="info-icon">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0z"></path><circle cx="12" cy="10" r="2.5"></circle></svg>
          </div>
          <div class="info-details">
            <p>${escapeHtml(isAr ? appData.settings.officeAddressAr : appData.settings.officeAddressEn)}</p>
          </div>
        </div>
        ${appData.settings.contactPhone || appData.settings.whatsapp ? `
          <a class="contact-whatsapp-link" href="${escapeHtml(getWhatsAppUrl())}" target="_blank" rel="noopener noreferrer">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
            ${isAr ? 'تواصل معنا عبر واتساب' : 'Chat with us on WhatsApp'}
          </a>
        ` : ''}
      </div>
    </div>

    <div class="footer-bottom">
      <div>© 2026 وكالة Ninety Nine للتسويق. جميع الحقوق محفوظة.</div>
      <div>تم بناؤه بدقة و ابتكار بواسطة <a href="https://wa.me/elsayed.a.esmail?s=p" target="_blank" style="color:var(--accent-green); text-decoration:underline;">Elsayed A Esmail</a></div>
    </div>
  `;
}

// =========================================================
// PREMIUM FULLSCREEN ADMIN CONTROL CENTER & RESPONSIVE NAV
// =========================================================
function renderAdminView(container) {
  const isAr = lang === 'ar';

  if (!isAdminAuthenticated) {
    verifyAdminSession().then(async (valid) => {
      if (valid) {
        try {
          await loadAdminMessages();
          isAdminAuthenticated = true;
          renderAdminView(container);
        } catch (error) {
          console.error('Could not load admin messages:', error);
          showToast(isAr ? 'تعذر تحميل صندوق الرسائل من قاعدة البيانات' : 'Could not load the database inbox', 'error');
          await apiRequest('/api/logout', { method: 'POST' }).catch(logoutError => {
            console.error('Could not clear the failed admin session:', logoutError);
          });
          isAdminAuthenticated = false;
          container.innerHTML = '';
          renderAdminLoginView(container);
        }
        return;
      }
      container.innerHTML = '';
      renderAdminLoginView(container);
    }).catch(error => {
      console.error('Could not verify admin session:', error);
      renderAdminLoginView(container);
    });

    container.innerHTML = `
      <div class="admin-login-screen">
        <div class="modal-card" style="max-width:440px; text-align:center;">
          <img src="logo.webp" style="height:60px; margin:0 auto 20px;" />
          <h2 style="font-size:1.6rem; margin-bottom:8px;">${isAr ? 'التحقق من صلاحية الدخول' : 'Verifying Admin Access'}</h2>
          <p style="color:var(--text-muted); font-size:0.9rem; margin-bottom:24px;">
            ${isAr ? 'جاري التحقق من الجلسة الآمنة...' : 'Checking secure admin session...'}
          </p>
        </div>
      </div>
    `;
    return;
  }

  renderAuthenticatedAdminView(container);
}

function renderAdminLoginView(container) {
  const isAr = lang === 'ar';
  container.innerHTML = `
    <div class="admin-login-screen">
      <div class="modal-card" style="max-width:440px; text-align:center;">
        <img src="logo.webp" style="height:60px; margin:0 auto 20px;" />
        <h2 style="font-size:1.6rem; margin-bottom:8px;">${isAr ? 'دخول لوحة التحكم الآمنة' : 'Secure Admin Login'}</h2>
        <p style="color:var(--text-muted); font-size:0.9rem; margin-bottom:24px;">
          ${isAr ? 'أدخل اسم المستخدم وكلمة المرور' : 'Enter your admin username and password'}
        </p>

        <form id="admin-login-form">
          <input type="text" id="admin-username" class="form-input" style="margin-bottom:14px;" placeholder="${isAr ? 'اسم المستخدم' : 'Username'}" required autofocus />
          <input type="password" id="admin-password" class="form-input" style="margin-bottom:20px;" placeholder="${isAr ? 'كلمة المرور' : 'Password'}" required />
          <div style="display:flex; gap:12px;">
            <button type="button" class="btn-secondary" onclick="navigateTo('home')" style="flex:1; justify-content:center;">
              ${isAr ? 'إلغاء' : 'Cancel'}
            </button>
            <button type="submit" class="btn-primary" style="flex:1.5; justify-content:center;">
              🔓 ${isAr ? 'دخول اللوحة' : 'Authenticate'}
            </button>
          </div>
        </form>
      </div>
    </div>
  `;

  document.getElementById('admin-login-form').onsubmit = async (e) => {
    e.preventDefault();
    const username = document.getElementById('admin-username').value.trim();
    const password = document.getElementById('admin-password').value;

    if (!username || !password) {
      showToast(isAr ? 'يرجى إدخال اسم المستخدم وكلمة المرور' : 'Please enter username and password', 'error');
      return;
    }

    const result = await loginToAdminDashboard(username, password);
    if (result.ok) {
      try {
        await loadAdminMessages();
        isAdminAuthenticated = true;
        renderAdminView(container);
        showToast(isAr ? 'مرحباً بك في لوحة تحكم Ninety Nine الإدارية' : 'Welcome to Ninety Nine Admin Panel');
      } catch (error) {
        console.error('Could not load admin messages:', error);
        await apiRequest('/api/logout', { method: 'POST' }).catch(logoutError => {
          console.error('Could not clear the failed admin session:', logoutError);
        });
        showToast(isAr ? 'تعذر تحميل صندوق الرسائل من قاعدة البيانات' : 'Could not load the database inbox', 'error');
      }
    } else {
      showToast(isAr ? 'فشل تسجيل الدخول: ' + result.message : 'Login failed: ' + result.message, 'error');
    }
  };
}

function renderAuthenticatedAdminView(container) {
  const isAr = lang === 'ar';
  const unreadCount = appData.messages.filter(m => !m.read).length;

  container.innerHTML = `
    <div class="admin-fullscreen-overlay">
      <!-- Admin Sidebar / Mobile Drawer Menu -->
      <aside class="admin-sidebar ${isAdminMobileNavOpen ? 'open' : ''}">
        <div class="admin-sidebar-header">
          <div class="admin-brand-box">
            <img src="logo.webp" />
            <span style="font-weight:900; font-size:1.15rem; color:var(--accent-green);">الإدارة</span>
          </div>
          <span class="admin-badge-live">مباشر</span>
        </div>

        <ul class="admin-nav-list">
          <li class="admin-nav-item">
            <button class="${activeAdminTab === 'overview' ? 'active' : ''}" data-tab="overview">
              <span>${getIconSvg('LayoutDashboard', 18)} ${isAr ? 'نظرة عامة والإحصائيات' : 'Overview'}</span>
            </button>
          </li>
          <li class="admin-nav-item">
            <button class="${activeAdminTab === 'stats' ? 'active' : ''}" data-tab="stats">
              <span>${getIconSvg('TrendingUp', 18)} ${isAr ? 'إحصاءات الصفحة' : 'Stats Cards'}</span>
            </button>
          </li>
          <li class="admin-nav-item">
            <button class="${activeAdminTab === 'content' ? 'active' : ''}" data-tab="content">
              <span>${getIconSvg('FileText', 18)} ${isAr ? 'محتوى الواجهة الرئيسية' : 'Hero Content'}</span>
            </button>
          </li>
          <li class="admin-nav-item">
            <button class="${activeAdminTab === 'about' ? 'active' : ''}" data-tab="about">
              <span>${getIconSvg('FileText', 18)} ${isAr ? 'محتوى صفحة من نحن' : 'About Page'}</span>
            </button>
          </li>
          <li class="admin-nav-item">
            <button class="${activeAdminTab === 'works' ? 'active' : ''}" data-tab="works">
              <span>${getIconSvg('Briefcase', 18)} ${isAr ? 'إدارة معرض الأعمال' : 'Portfolio Works'}</span>
            </button>
          </li>
          <li class="admin-nav-item">
            <button class="${activeAdminTab === 'campaign-results' ? 'active' : ''}" data-tab="campaign-results">
              <span>${getIconSvg('TrendingUp', 18)} ${isAr ? 'نتائج الحملات' : 'Campaign Results'}</span>
            </button>
          </li>
          <li class="admin-nav-item">
            <button class="${activeAdminTab === 'clients' ? 'active' : ''}" data-tab="clients">
              <span>${getIconSvg('Users', 18)} ${isAr ? 'شعارات العملاء والتقييمات' : 'Clients & Reviews'}</span>
            </button>
          </li>
          <li class="admin-nav-item">
            <button class="${activeAdminTab === 'team' ? 'active' : ''}" data-tab="team">
              <span>${getIconSvg('Users', 18)} ${isAr ? 'إدارة فريق العمل' : 'Team Members'}</span>
            </button>
          </li>
          <li class="admin-nav-item">
            <button class="${activeAdminTab === 'plans' ? 'active' : ''}" data-tab="plans">
              <span>${getIconSvg('CreditCard', 18)} ${isAr ? 'إدارة الباقات والخدمات' : 'Plans & Services'}</span>
            </button>
          </li>
          <li class="admin-nav-item">
            <button class="${activeAdminTab === 'messages' ? 'active' : ''}" data-tab="messages">
              <span>${getIconSvg('Inbox', 18)} ${isAr ? 'صندوق الوارد والطلبات' : 'Messages Inbox'}</span>
              ${unreadCount > 0 ? `<span class="badge-status badge-red">${unreadCount}</span>` : ''}
            </button>
          </li>
          <li class="admin-nav-item">
            <button class="${activeAdminTab === 'settings' ? 'active' : ''}" data-tab="settings">
              <span>${getIconSvg('Sliders', 18)} ${isAr ? 'الإعدادات والنسخ' : 'Settings'}</span>
            </button>
          </li>
        </ul>

        <div class="admin-sidebar-footer">
          <div class="admin-user-info">
            <div class="admin-avatar">S</div>
            <div>
              <div style="font-weight:800; font-size:0.95rem;">إدارة Ninety Nine</div>
              <div style="color:var(--text-muted); font-size:0.78rem;">مدير النظام</div>
            </div>
          </div>
          <button class="btn-secondary" id="admin-exit-btn" style="width:100%; justify-content:center; padding:10px; border-color:rgba(239,68,68,0.4); color:#f87171;">
            ${getIconSvg('LogOut', 18)} ${isAr ? 'الخروج للموقع' : 'Exit Admin'}
          </button>
        </div>
      </aside>

      <!-- Admin Main Viewport -->
      <main class="admin-main-viewport">
        <header class="admin-topbar">
          <div class="admin-topbar-title">
            ${getAdminTabHeader(activeAdminTab)}
          </div>
          
          <div style="display:flex; align-items:center; gap:12px;">
            <button class="btn-secondary" onclick="navigateTo('home')" style="padding:8px 16px; font-size:0.88rem;">
              🌐 ${isAr ? 'معاينة الموقع' : 'View Site'}
            </button>
            
            <!-- Mobile Admin Navigation Hamburger Button -->
            <button class="admin-mobile-toggle" id="admin-mobile-toggle-btn" title="قائمة الإدارة">
              ${isAdminMobileNavOpen ? getIconSvg('X', 22) : getIconSvg('Menu', 22)}
            </button>
          </div>
        </header>

        <div class="admin-content-area">
          ${renderAdminTabBody(activeAdminTab)}
        </div>
      </main>
    </div>
  `;

  // Attach mobile admin drawer toggle click
  const adminMobileToggle = document.getElementById('admin-mobile-toggle-btn');
  if (adminMobileToggle) {
    adminMobileToggle.onclick = () => {
      isAdminMobileNavOpen = !isAdminMobileNavOpen;
      renderAdminView(container);
    };
  }

  // Sidebar Tab Switching
  container.querySelectorAll('.admin-nav-list button').forEach(btn => {
    btn.onclick = () => {
      activeAdminTab = btn.dataset.tab;
      isAdminMobileNavOpen = false;
      renderAdminView(container);
    };
  });

  document.getElementById('admin-exit-btn').onclick = async () => {
    try {
      await apiRequest('/api/logout', { method: 'POST' });
      isAdminAuthenticated = false;
      isAdminMobileNavOpen = false;
      navigateTo('home');
    } catch (error) {
      console.error('Could not end admin session:', error);
      showToast(isAr ? 'تعذر إنهاء جلسة الإدارة' : 'Could not end the admin session', 'error');
    }
  };

  attachAdminTabBodyEvents(activeAdminTab, container);
}

function getAdminTabHeader(tab) {
  const isAr = lang === 'ar';
  const headers = {
    overview: isAr ? '📊 نظرة عامة وتحليلات الأداء الحية' : '📊 Realtime Performance Analytics',
    stats: isAr ? '📈 تحكم في إحصاءات الصفحة' : '📈 Hero Stats Manager',
    content: isAr ? '📝 محرر عناوين ونصوص الواجهة' : '📝 Main Hero & Text Editor',
    about: isAr ? 'ℹ️ تعديل محتوى صفحة عن الشركة' : 'ℹ️ About Page Editor',
    works: isAr ? '💼 إدارة مشاريع وقصص نجاح البورتفوليو' : '💼 Portfolio Projects Management',
    'campaign-results': isAr ? '📊 إدارة نتائج الحملات' : '📊 Campaign Results Management',
    clients: isAr ? '👥 إدارة شركاء النجاح وتقييمات العملاء' : '👥 Clients & Reviews Management',
    team: isAr ? '👥 إدارة فريق العمل' : '👥 Team Members Management',
    plans: isAr ? '💳 تخصيص أسعار ومزايا باقات النمو' : '💳 Pricing Packages Manager',
    messages: isAr ? '📬 صندوق رسائل اتصل بنا وطلبات الباقات' : '📬 Incoming Inquiries & Orders Inbox',
    settings: isAr ? '⚙️ إعدادات الحماية وتخزين البيانات' : '⚙️ Security & Data Backup Settings'
  };
  return headers[tab] || '';
}

function renderAdminTabBody(tab) {
  const isAr = lang === 'ar';

  if (tab === 'overview') {
    const unreadCount = appData.messages.filter(m => !m.read).length;
    const recentMessages = appData.messages.slice(0, 4);

    return `
      <!-- Welcome Header Banner -->
      <div style="background: linear-gradient(135deg, rgba(253, 163, 2, 0.15) 0%, rgba(29, 20, 8, 0.95) 100%); border: 1px solid var(--accent-green); border-radius: var(--radius-lg); padding: 24px 30px; margin-bottom: 28px; display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 16px;">
        <div>
          <h2 style="font-size: 1.6rem; margin-bottom: 6px;" class="gradient-text">${isAr ? '🚀 مرحباً بك في لوحة تحكم Ninety Nine الإدارية' : '🚀 Welcome to Ninety Nine Executive Command Center'}</h2>
          <p style="color: var(--text-secondary); font-size: 0.95rem; margin: 0;">
            ${isAr ? 'إليك الملخص التكتيكي للأداء والطلبات والتحليلات الحية للموقع اليوم.' : 'Here is your live tactical overview of website metrics, portfolio, and leads.'}
          </p>
        </div>
        <div style="display: flex; gap: 10px;">
          <span class="pill-badge pill-green">🟢 ${isAr ? 'النظام يعمل بكفاءة' : 'System Operational'}</span>
          ${unreadCount > 0 ? `<span class="pill-badge pill-red">📬 ${unreadCount} ${isAr ? 'طلبات غير مقروءة' : 'Unread'}</span>` : ''}
        </div>
      </div>

      <!-- Top KPI Metric Cards -->
      <div class="admin-metrics-row">
        <div class="admin-metric-box">
          <div class="metric-header">
            <div class="metric-icon-wrap">${getIconSvg('Inbox', 22)}</div>
            <span class="metric-trend pill-badge ${unreadCount > 0 ? 'pill-red' : 'pill-green'}">${unreadCount > 0 ? `${unreadCount} ${isAr ? 'جديد' : 'New'}` : (isAr ? 'مستقر' : 'Up to date')}</span>
          </div>
          <div class="metric-val">${appData.messages.length}</div>
          <div class="metric-lbl">${isAr ? 'إجمالي الطلبات والاستفسارات' : 'Total Inquiries'}</div>
        </div>

        <div class="admin-metric-box">
          <div class="metric-header">
            <div class="metric-icon-wrap">${getIconSvg('Briefcase', 22)}</div>
            <span class="metric-trend pill-badge pill-blue">🎬 ${appData.works.filter(w => w.category==='video').length} ${isAr ? 'فيديو' : 'Videos'}</span>
          </div>
          <div class="metric-val">${appData.works.length}</div>
          <div class="metric-lbl">${isAr ? 'مشاريع البورتفوليو النشطة' : 'Portfolio Projects'}</div>
        </div>

        <div class="admin-metric-box">
          <div class="metric-header">
            <div class="metric-icon-wrap">${getIconSvg('Users', 22)}</div>
            <span class="metric-trend pill-badge pill-green">⭐ 5.0 / 5.0</span>
          </div>
          <div class="metric-val">${appData.testimonials.length}</div>
          <div class="metric-lbl">${isAr ? 'تقييمات العملاء وشركاء النجاح' : 'Client Testimonials'}</div>
        </div>

        <div class="admin-metric-box">
          <div class="metric-header">
            <div class="metric-icon-wrap">${getIconSvg('CreditCard', 22)}</div>
            <span class="metric-trend pill-badge pill-purple">${isAr ? 'باقات النمو' : 'Growth Plans'}</span>
          </div>
          <div class="metric-val">${appData.plans.length}</div>
          <div class="metric-lbl">${isAr ? 'باقات الخدمات المتوفرة' : 'Active Service Plans'}</div>
        </div>
      </div>

      <!-- Main Overview Content Grid (Quick Actions & System Status) -->
      <div class="overview-grid-two-col">
        <!-- Quick Control Actions Card -->
        <div class="admin-card">
          <div class="admin-card-header">
            <h3 style="font-size: 1.25rem; display: flex; align-items: center; gap: 10px;">
              ⚡ <span>${isAr ? 'إجراءات الإدارة السريعة' : 'Quick Admin Actions'}</span>
            </h3>
            <span style="font-size: 0.82rem; color: var(--accent-green); font-weight: 700;">${isAr ? 'نقرة واحدة للتنفيذ' : '1-Click Execution'}</span>
          </div>

          <div class="overview-action-grid">
            <button class="action-tile-btn" onclick="openEditWorkModal()">
              <div class="action-tile-icon">➕</div>
              <div>
                <div>${isAr ? 'إضافة مشروع جديد' : 'Add New Work'}</div>
                <div style="font-size:0.75rem; color:var(--text-muted); font-weight:normal;">${isAr ? 'بورتفوليو، فيديو أو هوية' : 'Portfolio, Video, Ads'}</div>
              </div>
            </button>

            <button class="action-tile-btn" onclick="openEditTestimonialModal()">
              <div class="action-tile-icon">⭐</div>
              <div>
                <div>${isAr ? 'إضافة تقييم جديد' : 'Add Testimonial'}</div>
                <div style="font-size:0.75rem; color:var(--text-muted); font-weight:normal;">${isAr ? 'رأي عميل وتقييم بالنجوم' : 'Client Review & Rating'}</div>
              </div>
            </button>

            <button class="action-tile-btn" onclick="openEditPlanModal()">
              <div class="action-tile-icon">💳</div>
              <div>
                <div>${isAr ? 'إضافة باقة جديدة' : 'Add Service Plan'}</div>
                <div style="font-size:0.75rem; color:var(--text-muted); font-weight:normal;">${isAr ? 'باقة نمو ومزايا جديدة' : 'New Plan & Features'}</div>
              </div>
            </button>

            <button class="action-tile-btn" onclick="activeAdminTab='content'; renderApp();">
              <div class="action-tile-icon">📝</div>
              <div>
                <div>${isAr ? 'تعديل نصوص الواجهة' : 'Edit Hero Text'}</div>
                <div style="font-size:0.75rem; color:var(--text-muted); font-weight:normal;">${isAr ? 'العناوين والأوصاف الرئيسية' : 'Titles & Descriptions'}</div>
              </div>
            </button>

            <button class="action-tile-btn" onclick="activeAdminTab='messages'; renderApp();">
              <div class="action-tile-icon">📬</div>
              <div>
                <div>${isAr ? 'صندوق الوارد والطلبات' : 'View All Messages'}</div>
                <div style="font-size:0.75rem; color:var(--text-muted); font-weight:normal;">${isAr ? `إجمالي ${appData.messages.length} رسالة` : `${appData.messages.length} Inquiries`}</div>
              </div>
            </button>

            <button class="action-tile-btn" onclick="activeAdminTab='settings'; renderApp();">
              <div class="action-tile-icon">⚙️</div>
              <div>
                <div>${isAr ? 'إعدادات الواتساب والحماية' : 'Security & WhatsApp'}</div>
                <div style="font-size:0.75rem; color:var(--text-muted); font-weight:normal;">${isAr ? 'رقم الواتساب والرمز السري' : 'PIN & Contact Info'}</div>
              </div>
            </button>
          </div>
        </div>

        <!-- System & Security Health Status Card -->
        <div class="admin-card">
          <div class="admin-card-header">
            <h3 style="font-size: 1.25rem; display: flex; align-items: center; gap: 10px;">
              🖥️ <span>${isAr ? 'حالة السيرفر والتطبيق' : 'System Health & Security'}</span>
            </h3>
            <span class="pill-badge pill-green">🟢 مباشر</span>
          </div>

          <div class="sys-status-list">
            <div class="sys-status-item">
              <div class="sys-status-label">
                <span>⚡</span>
                <span>${isAr ? 'حالة خادم الويب' : 'Web Server Status'}</span>
              </div>
              <span style="color: var(--accent-green); font-weight: 800;">متصل بنسبة 100٪</span>
            </div>

            <div class="sys-status-item">
              <div class="sys-status-label">
                <span>💾</span>
                <span>${isAr ? 'الحفظ في قاعدة البيانات' : 'Database Persistence'}</span>
              </div>
              <span class="pill-badge pill-blue">${isAr ? 'MySQL' : 'MySQL'}</span>
            </div>

            <div class="sys-status-item">
              <div class="sys-status-label">
                <span>🔒</span>
                <span>${isAr ? 'حماية لوحة التحكم' : 'Admin Authentication'}</span>
              </div>
              <span style="font-weight: 800; color: var(--accent-green); font-family: var(--font-en);">JWT</span>
            </div>

            <div class="sys-status-item">
              <div class="sys-status-label">
                <span>🌐</span>
                <span>${isAr ? 'لغة واجهة الموقع' : 'Current Language'}</span>
              </div>
              <span class="pill-badge pill-purple">العربية (من اليمين إلى اليسار)</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Recent Inquiries Section -->
      <div class="admin-table-card">
        <div style="padding: 20px 24px; display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid var(--glass-border);">
          <h3 style="font-size: 1.2rem; display: flex; align-items: center; gap: 10px;">
            📬 <span>${isAr ? 'أحدث طلبات الاتصال والاستفسارات' : 'Recent Incoming Inquiries'}</span>
          </h3>
          <button class="btn-secondary" onclick="activeAdminTab='messages'; renderApp();" style="padding: 6px 14px; font-size: 0.85rem;">
            ${isAr ? 'عرض كافة الرسائل (' + appData.messages.length + ')' : 'View All Inquiries'}
          </button>
        </div>

        ${recentMessages.length === 0 ? `<p style="padding:24px; color:var(--text-muted);">${isAr ? 'لا توجد رسائل حالياً' : 'No recent messages'}</p>` : `
          <table class="admin-table-styled">
            <thead>
              <tr>
                <th>${isAr ? 'الراسل' : 'Sender'}</th>
                <th>${isAr ? 'رقم التواصل' : 'Contact'}</th>
                <th>${isAr ? 'نوع الخدمة' : 'Service'}</th>
                <th>${isAr ? 'التاريخ' : 'Date'}</th>
                <th>${isAr ? 'الحالة' : 'Status'}</th>
              </tr>
            </thead>
            <tbody>
              ${recentMessages.map(m => `
                <tr style="${!m.read ? 'background:rgba(253,163,2,0.1);' : ''}">
                  <td><strong style="color:var(--text-primary);">${escapeHtml(m.name)}</strong></td>
                  <td><span style="font-family:var(--font-en); font-size:0.9rem; color:var(--text-secondary);">📞 ${escapeHtml(m.phone)}</span></td>
                  <td><span class="pill-badge pill-purple">${escapeHtml(m.service)}</span></td>
                  <td><span class="pill-badge pill-blue">⏱️ ${escapeHtml(m.date)}</span></td>
                  <td>
                    ${!m.read 
                      ? `<span class="pill-badge pill-red">${isAr ? '🔴 غير مقروء' : 'Unread'}</span>` 
                      : `<span class="pill-badge pill-green">${isAr ? '🟢 مقروء' : 'Read'}</span>`}
                  </td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        `}
      </div>
    `;
  }

  if (tab === 'stats') {
    return `
      <div class="admin-card">
        <form id="admin-stats-form">
          <h3 style="color:var(--accent-green); margin-bottom:18px;">📈 ${isAr ? 'إحصاءات الصفحة الرئيسية' : 'Hero Statistics Cards'}</h3>
          <p style="color:var(--text-muted); margin-bottom:24px;">${isAr ? 'اضبط النص والرقم لكل بطاقة من الأربع بطاقات الإحصاء في الصفحة الرئيسية.' : 'Manage each of the four stat cards displayed on the homepage.'}</p>

          ${appData.hero.stats.map((stat, index) => `
            <div class="admin-card" style="padding:20px; margin-bottom:18px; background: rgba(253,163,2,0.03); border: 1px solid var(--border-color);">
              <h4 style="margin-bottom:16px; color:var(--accent-green);">${isAr ? 'بطاقة الإحصاء' : 'Stat Card'} ${index + 1}</h4>
              <div class="form-group">
                <label class="form-label">${isAr ? 'القيمة/الرقم' : 'Number / Value'}</label>
                <input type="text" id="stat-number-${index}" class="form-input" value="${stat.number}" />
              </div>
              <div class="form-group">
                <label class="form-label">${isAr ? 'العنوان بالعربي' : 'Arabic Label'}</label>
                <input type="text" id="stat-label-ar-${index}" class="form-input" value="${stat.labelAr}" />
              </div>
              <div class="form-group">
                <label class="form-label">${isAr ? 'العنوان بالإنجليزية' : 'English Label'}</label>
                <input type="text" id="stat-label-en-${index}" class="form-input" value="${stat.labelEn}" />
              </div>
            </div>
          `).join('')}

          <button type="submit" class="btn-primary" style="margin-top:8px;">💾 ${isAr ? 'حفظ كل إحصاءات الصفحة' : 'Save All Stats'}</button>
        </form>
      </div>
    `;
  }

  if (tab === 'content') {
    return `
      <div class="admin-card">
        <form id="admin-content-form">
          <h3 style="color:var(--accent-green); margin-bottom:16px;">🇸🇦 ${isAr ? 'محتوى الواجهة باللغة العربية' : 'Arabic Interface Content'}</h3>
          <div class="form-group">
            <label class="form-label">العنوان الرئيسي</label>
            <input type="text" id="adm-hero-title-ar" class="form-input" value="${appData.hero.ar.title}" />
          </div>
          <div class="form-group">
            <label class="form-label">الوصف الفرعي</label>
            <textarea id="adm-hero-sub-ar" class="form-textarea" rows="2">${appData.hero.ar.subtitle}</textarea>
          </div>

          <h3 style="color:var(--accent-green); margin-top:30px; margin-bottom:16px;">🇺🇸 محتوى الواجهة باللغة الإنجليزية</h3>
          <div class="form-group">
            <label class="form-label">العنوان الرئيسي (بالإنجليزية)</label>
            <input type="text" id="adm-hero-title-en" class="form-input" value="${appData.hero.en.title}" />
          </div>
          <div class="form-group">
            <label class="form-label">الوصف الفرعي (بالإنجليزية)</label>
            <textarea id="adm-hero-sub-en" class="form-textarea" rows="2">${appData.hero.en.subtitle}</textarea>
          </div>

          <button type="submit" class="btn-primary" style="margin-top:16px;">💾 ${isAr ? 'حفظ التعديلات فوراً' : 'Save Changes'}</button>
        </form>
      </div>
    `;
  }

  if (tab === 'about') {
    return `
      <div class="admin-card">
        <form id="admin-about-form">
          <h3 style="color:var(--accent-green); margin-bottom:16px;">🇸🇦 ${isAr ? 'عن الشركة (عربي)' : 'About (Arabic)'}</h3>
          <div class="form-group">
            <label class="form-label">العنوان الفرعي</label>
            <input type="text" id="adm-about-tag-ar" class="form-input" value="${appData.about.ar.tag}" />
          </div>
          <div class="form-group">
            <label class="form-label">${isAr ? 'العنوان الرئيسي' : 'Title'}</label>
            <input type="text" id="adm-about-title-ar" class="form-input" value="${appData.about.ar.title}" />
          </div>
          <div class="form-group">
            <label class="form-label">${isAr ? 'الوصف' : 'Description'}</label>
            <textarea id="adm-about-desc-ar" class="form-textarea" rows="4">${appData.about.ar.description}</textarea>
          </div>

          <h3 style="color:var(--accent-green); margin-top:30px; margin-bottom:16px;">🇺🇸 عن الشركة (بالإنجليزية)</h3>
          <div class="form-group">
            <label class="form-label">العنوان الفرعي (بالإنجليزية)</label>
            <input type="text" id="adm-about-tag-en" class="form-input" value="${appData.about.en.tag}" />
          </div>
          <div class="form-group">
            <label class="form-label">العنوان الرئيسي (بالإنجليزية)</label>
            <input type="text" id="adm-about-title-en" class="form-input" value="${appData.about.en.title}" />
          </div>
          <div class="form-group">
            <label class="form-label">الوصف (بالإنجليزية)</label>
            <textarea id="adm-about-desc-en" class="form-textarea" rows="4">${appData.about.en.description}</textarea>
          </div>

          <button type="submit" class="btn-primary" style="margin-top:16px;">💾 ${isAr ? 'حفظ تعديلات صفحة About' : 'Save About Page'}</button>
        </form>
      </div>
    `;
  }

  if (tab === 'works') {
    return `
      <div class="admin-table-card">
        <div style="padding:24px; display:flex; justify-content:space-between; align-items:center; border-bottom:1px solid var(--glass-border);">
          <h3 style="font-size:1.3rem;">💼 ${isAr ? 'مشاريع وقصص نجاح البورتفوليو' : 'Portfolio Projects'}</h3>
          <button class="btn-primary" id="add-work-trigger">➕ ${isAr ? 'إضافة مشروع جديد' : 'Add Work'}</button>
        </div>

        <table class="admin-table-styled">
          <thead>
            <tr>
              <th>${isAr ? 'المشروع والصورة' : 'Project & Preview'}</th>
              <th>${isAr ? 'التصنيف' : 'Category'}</th>
              <th>${isAr ? 'العميل' : 'Client'}</th>
              <th>${isAr ? 'النتائج' : 'Metrics'}</th>
              <th>${isAr ? 'إجراء' : 'Action'}</th>
            </tr>
          </thead>
          <tbody>
            ${appData.works.map(w => `
              <tr>
                <td>
                  <div class="admin-row-item">
                    <img data-media-ref="${w.image || ''}" src="${getMediaSrc(w.image)}" alt="${w.titleAr}" class="admin-row-thumb" />
                    <div class="admin-row-info">
                      <div class="admin-row-title">${isAr ? w.titleAr : w.titleEn}</div>
                    </div>
                  </div>
                </td>
                <td><span class="pill-badge pill-green">🎬 ${getCategoryLabel(w.category)}</span></td>
                <td><span class="pill-badge pill-blue">👤 ${isAr ? w.clientAr : w.clientEn}</span></td>
                <td><span style="font-weight:800; color:var(--accent-green);">${isAr ? w.metricsAr : w.metricsEn}</span></td>
                <td>
                  <div style="display:flex; gap:8px;">
                    <button class="icon-btn edit-work-btn" data-id="${w.id}" style="width:38px; height:38px; color:var(--accent-green); border-color:var(--border-color);" title="${isAr ? 'تعديل' : 'Edit'}">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
                    </button>
                    <button class="icon-btn delete-work-btn" data-id="${w.id}" style="width:38px; height:38px; color:#f87171; border-color:rgba(239,68,68,0.4);" title="${isAr ? 'حذف' : 'Delete'}">
                      ${getIconSvg('Trash', 18)}
                    </button>
                  </div>
                </td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    `;
  }

  if (tab === 'campaign-results') {
    const editingResult = campaignResultItems.find(item => item.id === campaignResultEditingId);
    const imagePreview = campaignResultImagePreview || editingResult?.image || '';

    return `
      <div class="admin-card">
        <form id="campaign-results-content-form">
          <h3 style="color:var(--accent-green); margin-bottom:18px;">${isAr ? 'عنوان ووصف القسم' : 'Section Heading & Description'}</h3>
          <div class="form-group">
            <label class="form-label">${isAr ? 'العنوان بالعربية' : 'Arabic title'}</label>
            <input id="campaign-results-title-ar" class="form-input" maxlength="500" value="${escapeHtml(appData.campaignResults.ar.title)}" />
          </div>
          <div class="form-group">
            <label class="form-label">${isAr ? 'الوصف بالعربية' : 'Arabic description'}</label>
            <textarea id="campaign-results-description-ar" class="form-textarea" rows="3" maxlength="3000">${escapeHtml(appData.campaignResults.ar.description)}</textarea>
          </div>
          <div class="form-group">
            <label class="form-label">${isAr ? 'العنوان بالإنجليزية' : 'English title'}</label>
            <input id="campaign-results-title-en" class="form-input" maxlength="500" value="${escapeHtml(appData.campaignResults.en.title)}" />
          </div>
          <div class="form-group">
            <label class="form-label">${isAr ? 'الوصف بالإنجليزية' : 'English description'}</label>
            <textarea id="campaign-results-description-en" class="form-textarea" rows="3" maxlength="3000">${escapeHtml(appData.campaignResults.en.description)}</textarea>
          </div>
          <button type="submit" class="btn-primary">💾 ${isAr ? 'حفظ عنوان ووصف القسم' : 'Save Section Copy'}</button>
        </form>
      </div>

      <section class="admin-table-card campaign-results-admin-list">
        <div class="campaign-results-admin-header">
          <h3>${isAr ? 'بطاقات نتائج الحملات' : 'Campaign Result Cards'}</h3>
          <span class="pill-badge pill-green">${campaignResultItems.length} ${isAr ? 'بطاقة' : 'cards'}</span>
        </div>
        <div class="campaign-results-admin-grid">
          ${campaignResultItems.length ? campaignResultItems.map(item => `
            <article class="campaign-result-admin-card">
              <img src="${escapeHtml(getMediaSrc(item.image))}" alt="" loading="lazy" />
              <p>${escapeHtml(item.captionAr || item.captionEn)}</p>
              <div class="campaign-result-admin-actions">
                <button class="btn-secondary campaign-result-edit-btn" data-id="${escapeHtml(item.id)}" type="button">${isAr ? 'تعديل' : 'Edit'}</button>
                <button class="icon-btn campaign-result-delete-btn" data-id="${escapeHtml(item.id)}" type="button" aria-label="${isAr ? 'حذف بطاقة النتيجة' : 'Delete result card'}" title="${isAr ? 'حذف' : 'Delete'}">${getIconSvg('Trash', 18)}</button>
              </div>
            </article>
          `).join('') : `
            <p class="campaign-results-empty">${isAr ? 'لا توجد بطاقات نتائج بعد. أضف صورة وتعليقًا لعرضهما هنا.' : 'No result cards yet. Add an image and captions to display them here.'}</p>
          `}
        </div>
      </section>

      <div class="admin-card campaign-result-editor">
        <h3 style="color:var(--accent-green); margin-bottom:18px;">${editingResult ? (isAr ? 'تعديل بطاقة نتيجة' : 'Edit Result Card') : (isAr ? 'إضافة بطاقة نتيجة' : 'Add Result Card')}</h3>
        <form id="campaign-result-form">
          <div class="form-group">
            <label class="form-label" for="campaign-result-image">${isAr ? 'صورة نتيجة الحملة' : 'Campaign result image'}</label>
            <input id="campaign-result-image" class="form-input" type="file" accept="image/*" />
            <small class="campaign-result-upload-status" id="campaign-result-upload-status" aria-live="polite"></small>
            <img class="campaign-result-editor-preview" id="campaign-result-image-preview" src="${escapeHtml(getMediaSrc(imagePreview))}" alt=""${imagePreview ? '' : ' hidden'} />
          </div>
          <div class="form-group">
            <label class="form-label" for="campaign-result-caption-ar">${isAr ? 'التعليق بالعربية' : 'Arabic caption'}</label>
            <textarea id="campaign-result-caption-ar" class="form-textarea" rows="2" maxlength="2000">${escapeHtml(editingResult?.captionAr || '')}</textarea>
          </div>
          <div class="form-group">
            <label class="form-label" for="campaign-result-caption-en">${isAr ? 'التعليق بالإنجليزية' : 'English caption'}</label>
            <textarea id="campaign-result-caption-en" class="form-textarea" rows="2" maxlength="2000">${escapeHtml(editingResult?.captionEn || '')}</textarea>
          </div>
          <div class="form-group">
            <label class="form-label" for="campaign-result-description-ar">${isAr ? 'الوصف بالعربية' : 'Arabic description'}</label>
            <textarea id="campaign-result-description-ar" class="form-textarea" rows="4" maxlength="5000">${escapeHtml(editingResult?.descriptionAr || '')}</textarea>
          </div>
          <div class="form-group">
            <label class="form-label" for="campaign-result-description-en">${isAr ? 'الوصف بالإنجليزية' : 'English description'}</label>
            <textarea id="campaign-result-description-en" class="form-textarea" rows="4" maxlength="5000">${escapeHtml(editingResult?.descriptionEn || '')}</textarea>
          </div>
          <div class="campaign-result-editor-actions">
            <button type="submit" class="btn-primary">${isAr ? '💾 حفظ بطاقة النتيجة' : '💾 Save Result Card'}</button>
            ${editingResult ? `<button type="button" class="btn-secondary" id="campaign-result-cancel-edit">${isAr ? 'إلغاء التعديل' : 'Cancel Edit'}</button>` : ''}
          </div>
        </form>
      </div>
    `;
  }

  if (tab === 'clients') {
    const clientLogos = appData.clients.filter(client => client.image);
    return `
      <div class="client-management-stack">
        <section class="admin-table-card client-logo-manager">
          <div class="client-logo-manager-header">
            <div>
              <h3 style="font-size:1.3rem;">🏷️ ${isAr ? 'شعارات شركاء النجاح' : 'Client Brand Logos'}</h3>
              <p>${isAr ? 'أضف شعارات العملاء كصور فقط، ويمكنك سحب عدة صور وإفلاتها هنا.' : 'Add client logos as images. Drag and drop multiple files here.'}</p>
            </div>
            <span class="pill-badge pill-green">${clientLogos.length} ${isAr ? 'شعار' : 'logos'}</span>
          </div>

          <div class="client-logo-dropzone" id="client-logo-dropzone" role="button" tabindex="0" aria-controls="client-logo-files">
            <input id="client-logo-files" type="file" accept="image/*" multiple hidden />
            <span class="client-logo-drop-icon">↥</span>
            <strong>${isAr ? 'اسحب صور الشعارات وأفلتها هنا' : 'Drop logo images here'}</strong>
            <span>${isAr ? 'أو اضغط لاختيار الصور — PNG أو JPG أو WebP' : 'or click to browse — PNG, JPG, or WebP'}</span>
            <span class="client-logo-upload-status" id="client-logo-upload-status" aria-live="polite"></span>
          </div>

          <div class="client-logo-admin-grid">
            ${clientLogos.length ? clientLogos.map(client => `
              <div class="client-logo-admin-item">
                <div class="client-logo-admin-preview">
                  <img src="${getMediaSrc(client.image)}" alt="" loading="lazy" />
                </div>
                <button class="icon-btn delete-client-logo-btn" data-id="${client.id}" type="button" title="${isAr ? 'حذف الشعار' : 'Delete logo'}" aria-label="${isAr ? 'حذف الشعار' : 'Delete logo'}">
                  ${getIconSvg('Trash', 18)}
                </button>
              </div>
            `).join('') : `
              <p class="client-logo-empty">${isAr ? 'لا توجد شعارات مضافة بعد.' : 'No logos added yet.'}</p>
            `}
          </div>
        </section>

        <div class="admin-table-card">
        <div style="padding:24px; display:flex; justify-content:space-between; align-items:center; border-bottom:1px solid var(--glass-border);">
          <h3 style="font-size:1.3rem;">👥 ${isAr ? 'تقييمات وآراء العملاء' : 'Client Testimonials'}</h3>
          <button class="btn-primary" id="add-test-trigger">➕ ${isAr ? 'إضافة تقييم جديد' : 'Add Testimonial'}</button>
        </div>

        <table class="admin-table-styled">
          <thead>
            <tr>
              <th>${isAr ? 'اسم العميل' : 'Client Name'}</th>
              <th>${isAr ? 'المسمى الوظيفي والشركة' : 'Role & Company'}</th>
              <th>${isAr ? 'التقييم' : 'Rating'}</th>
              <th>${isAr ? 'الرأي' : 'Quote'}</th>
              <th>${isAr ? 'إجراء' : 'Action'}</th>
            </tr>
          </thead>
          <tbody>
            ${appData.testimonials.map(t => `
              <tr>
                <td>
                  <div class="admin-row-item">
                    <div class="admin-avatar" style="width:42px; height:42px; font-size:1.1rem; flex-shrink:0;">${(isAr ? t.nameAr : t.nameEn).charAt(0)}</div>
                    <div class="admin-row-info">
                      <div class="admin-row-title">${isAr ? t.nameAr : t.nameEn}</div>
                    </div>
                  </div>
                </td>
                <td><span class="pill-badge pill-purple">${isAr ? t.roleAr : t.roleEn}</span></td>
                <td><span class="pill-badge pill-green">⭐ ${t.rating}.0 / 5.0</span></td>
                <td style="max-width:320px; color:var(--text-secondary); font-style:italic;">
                  "${(isAr ? t.quoteAr : t.quoteEn).slice(0, 80)}..."
                </td>
                <td>
                  <div style="display:flex; gap:8px;">
                    <button class="icon-btn edit-test-btn" data-id="${t.id}" style="width:38px; height:38px; color:var(--accent-green); border-color:var(--border-color);" title="${isAr ? 'تعديل' : 'Edit'}">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
                    </button>
                    <button class="icon-btn delete-test-btn" data-id="${t.id}" style="width:38px; height:38px; color:#f87171; border-color:rgba(239,68,68,0.4);" title="${isAr ? 'حذف الرأي' : 'Delete Testimonial'}">
                      ${getIconSvg('Trash', 18)}
                    </button>
                  </div>
                </td>
              </tr>
            `).join('')}
          </tbody>
        </table>
        </div>
      </div>
    `;
  }

  if (tab === 'team') {
    const editingMember = appData.teamMembers.find(member => member.id === teamEditingId);
    const previewImage = teamImagePreview || editingMember?.image || '';
    return `
      <div class="team-admin-stack">
        <section class="admin-table-card team-member-manager">
          <div class="team-admin-header">
            <div>
              <h3>${isAr ? (editingMember ? 'تعديل بيانات عضو الفريق' : 'إضافة عضو جديد للفريق') : (editingMember ? 'Edit Team Member' : 'Add a Team Member')}</h3>
              <p>${isAr ? 'أضف صورة العضو واسمه ومسمّاه الوظيفي ووصفاً قصيراً عنه.' : 'Add a photo, name, job title, and a short description.'}</p>
            </div>
            <span class="pill-badge pill-green">${appData.teamMembers.length} ${isAr ? 'أعضاء' : 'members'}</span>
          </div>
          <form id="team-member-form" class="team-member-form">
            <div class="team-member-dropzone ${previewImage ? 'has-image' : ''}" id="team-member-dropzone" role="button" tabindex="0" aria-controls="team-member-image">
              <input id="team-member-image" type="file" accept="image/*" hidden />
              ${previewImage
                ? `<img id="team-member-image-preview" src="${escapeHtml(previewImage)}" alt="${isAr ? 'معاينة صورة العضو' : 'Team member image preview'}" />`
                : `<span class="client-logo-drop-icon">↥</span><strong>${isAr ? 'اسحب صورة العضو وأفلتها هنا' : 'Drop a team member photo here'}</strong><span>${isAr ? 'أو اضغط لاختيار صورة' : 'or click to choose an image'}</span>`}
              <span class="team-member-upload-status" id="team-member-upload-status" aria-live="polite"></span>
            </div>
            <div class="team-member-fields">
              <label class="form-group">
                <span class="form-label">${isAr ? 'الاسم' : 'Name'}</span>
                <input class="form-input" id="team-member-name" type="text" maxlength="255" required value="${escapeHtml(editingMember?.name || '')}" />
              </label>
              <label class="form-group">
                <span class="form-label">${isAr ? 'المسمى الوظيفي' : 'Job title'}</span>
                <input class="form-input" id="team-member-job-title" type="text" maxlength="255" required value="${escapeHtml(editingMember?.jobTitle || '')}" />
              </label>
              <label class="form-group team-member-description-field">
                <span class="form-label">${isAr ? 'وصف قصير' : 'Short description'}</span>
                <textarea class="form-textarea" id="team-member-description" rows="3" maxlength="2000" required>${escapeHtml(editingMember?.description || '')}</textarea>
              </label>
              <div class="team-member-form-actions">
                ${editingMember ? `<button class="btn-secondary" id="cancel-team-edit" type="button">${isAr ? 'إلغاء التعديل' : 'Cancel edit'}</button>` : ''}
                <button class="btn-primary" type="submit">${isAr ? (editingMember ? 'حفظ التعديلات' : 'إضافة عضو الفريق') : (editingMember ? 'Save changes' : 'Add team member')}</button>
              </div>
            </div>
          </form>
        </section>

        <section class="admin-table-card team-member-list">
          <h3>${isAr ? 'أعضاء الفريق' : 'Team members'}</h3>
          ${appData.teamMembers.length ? `
            <div class="team-admin-grid">
              ${appData.teamMembers.map(member => `
                <article class="team-admin-card">
                  <img src="${escapeHtml(getMediaSrc(member.image))}" alt="" loading="lazy" />
                  <div class="team-admin-card-info">
                    <strong>${escapeHtml(member.name)}</strong>
                    <span>${escapeHtml(member.jobTitle)}</span>
                    <p>${escapeHtml(member.description)}</p>
                  </div>
                  <div class="team-admin-card-actions">
                    <button class="btn-secondary edit-team-member-btn" data-id="${escapeHtml(member.id)}" type="button">${isAr ? 'تعديل' : 'Edit'}</button>
                    <button class="icon-btn delete-team-member-btn" data-id="${escapeHtml(member.id)}" type="button" title="${isAr ? 'حذف العضو' : 'Delete member'}" aria-label="${isAr ? 'حذف العضو' : 'Delete member'}">${getIconSvg('Trash', 18)}</button>
                  </div>
                </article>
              `).join('')}
            </div>
          ` : `<p class="team-admin-empty">${isAr ? 'لم تتم إضافة أعضاء إلى الفريق بعد.' : 'No team members have been added yet.'}</p>`}
        </section>
      </div>
    `;
  }

  if (tab === 'plans') {
    return `
      <div class="admin-table-card">
        <div style="padding:24px; display:flex; justify-content:space-between; align-items:center; border-bottom:1px solid var(--glass-border);">
          <h3 style="font-size:1.3rem;">💳 ${isAr ? 'إدارة الباقات والخدمات' : 'Plans & Services Management'}</h3>
          <button class="btn-primary" id="add-plan-trigger">➕ ${isAr ? 'إضافة باقة جديدة' : 'Add Plan'}</button>
        </div>

        <table class="admin-table-styled">
          <thead>
            <tr>
              <th>${isAr ? 'اسم الباقة' : 'Plan Name'}</th>
              <th>${isAr ? 'المميزات' : 'Features'}</th>
              <th>${isAr ? 'الحالة' : 'Status'}</th>
              <th>${isAr ? 'إجراء' : 'Action'}</th>
            </tr>
          </thead>
          <tbody>
            ${appData.plans.map(p => `
              <tr>
                <td>
                  <div class="admin-row-info">
                    <div class="admin-row-title">${isAr ? p.nameAr : p.nameEn}</div>
                    <div class="admin-row-subtitle">${p.nameEn}</div>
                  </div>
                </td>
                <td style="max-width:300px; color:var(--text-muted); font-size:0.85rem;">
                  ${(isAr ? p.featuresAr : p.featuresEn).join(', ').slice(0, 80)}...
                </td>
                <td>
                  ${p.popular ? `<span class="pill-badge pill-green">${isAr ? 'الأكثر طلباً' : 'Popular'}</span>` : '-'}
                </td>
                <td>
                  <div style="display:flex; gap:8px;">
                    <button class="icon-btn edit-plan-btn" data-id="${p.id}" style="width:38px; height:38px; color:var(--accent-green); border-color:var(--border-color);" title="${isAr ? 'تعديل' : 'Edit'}">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
                    </button>
                    <button class="icon-btn delete-plan-btn" data-id="${p.id}" style="width:38px; height:38px; color:#f87171; border-color:rgba(239,68,68,0.4);" title="${isAr ? 'حذف' : 'Delete'}">
                      ${getIconSvg('Trash', 18)}
                    </button>
                  </div>
                </td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    `;
  }

  if (tab === 'messages') {
    return `
      <div class="admin-table-card">
        <div style="padding:24px; border-bottom:1px solid var(--glass-border);">
          <h3 style="font-size:1.3rem;">📬 ${isAr ? 'صندوق الرسائل والطلبات الواردة' : 'Inbox Inquiries'}</h3>
        </div>

        ${appData.messages.length === 0 ? `<p style="padding:30px; color:var(--text-muted);">${isAr ? 'لا توجد رسائل حالياً' : 'No messages yet.'}</p>` : `
          <table class="admin-table-styled">
            <thead>
              <tr>
                <th>${isAr ? 'التاريخ والوقت' : 'Date'}</th>
                <th>${isAr ? 'بيانات الراسل' : 'Contact Person'}</th>
                <th>${isAr ? 'نوع الخدمة' : 'Service'}</th>
                <th>${isAr ? 'الحالة' : 'Status'}</th>
                <th>${isAr ? 'إجراء' : 'Action'}</th>
              </tr>
            </thead>
            <tbody>
              ${appData.messages.map(m => `
                <tr style="${!m.read ? 'background:rgba(253,163,2,0.12);' : ''}">
                  <td><span class="pill-badge pill-blue">⏱️ ${escapeHtml(m.date)}</span></td>
                  <td>
                    <div class="admin-row-info">
                      <div class="admin-row-title">${escapeHtml(m.name)}</div>
                      <div class="admin-row-subtitle">📞 ${escapeHtml(m.phone)} | ✉️ ${escapeHtml(m.email)}</div>
                    </div>
                  </td>
                  <td><span class="pill-badge pill-purple">${escapeHtml(getServiceLabel(m.service))}</span></td>
                  <td>
                    ${!m.read 
                      ? `<button class="pill-badge pill-red mark-read-btn" data-id="${escapeHtml(m.id)}" style="cursor:pointer;">🔴 غير مقروء (اضغط للتعليم كقراءة)</button>`
                      : `<span class="pill-badge pill-green">🟢 تم الاطلاع</span>`}
                  </td>
                  <td>
                    <button class="icon-btn delete-msg-btn" data-id="${escapeHtml(m.id)}" style="width:38px; height:38px; color:#f87171; border-color:rgba(239,68,68,0.4);" title="${isAr ? 'حذف الرسالة' : 'Delete Message'}">
                      ${getIconSvg('Trash', 18)}
                    </button>
                  </td>
                </tr>
                <tr style="${!m.read ? 'background:rgba(253,163,2,0.06);' : ''}">
                  <td colspan="5" style="padding-top:0; padding-bottom:20px;">
                    <div style="background:rgba(18,30,24,0.7); padding:16px; border-radius:var(--radius-md); border:1px solid var(--border-color); color:var(--text-secondary); font-style:italic;">
                      💬 "${escapeHtml(m.message)}"
                    </div>
                  </td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        `}
      </div>
    `;
  }

  if (tab === 'settings') {
    return `
      <div class="admin-card">
        <h3 style="font-size:1.3rem; margin-bottom:20px;">⚙️ ${isAr ? 'إعدادات الحماية والبيانات' : 'Security Settings'}</h3>
        <form id="admin-settings-form">
          <div class="form-group">
            <label class="form-label">${isAr ? 'البريد الإلكتروني الرسمي' : 'Contact Email'}</label>
            <input type="email" id="adm-email" class="form-input" value="${appData.settings.contactEmail}" required />
          </div>
          <div class="form-group">
            <label class="form-label">${isAr ? 'رقم الواتساب والاتصال' : 'WhatsApp Phone'}</label>
            <input type="text" id="adm-phone" class="form-input" value="${appData.settings.contactPhone}" required />
          </div>
          <div class="form-group">
            <label class="form-label">${isAr ? 'رابط زر الواتساب (اختياري)' : 'WhatsApp Button Link (optional)'}</label>
            <input type="text" id="adm-whatsapp" class="form-input" value="${appData.settings.whatsapp || ''}" placeholder="https://wa.me/966500000000" />
            <small style="color:var(--text-muted); font-size:0.8rem; margin-top:6px; display:block;">
              ${isAr ? 'اتركه فارغاً ليتم توليد الرابط تلقائياً من رقم الهاتف' : 'Leave empty to auto-generate from phone number'}
            </small>
          </div>
          <div class="form-group">
            <label class="form-label">${isAr ? 'رابط الفيسبوك' : 'Facebook URL'}</label>
            <input type="text" id="adm-fb" class="form-input" value="${appData.settings.facebook || ''}" />
          </div>
          <div class="form-group">
            <label class="form-label">${isAr ? 'رابط الانستجرام' : 'Instagram URL'}</label>
            <input type="text" id="adm-insta" class="form-input" value="${appData.settings.instagram || ''}" />
          </div>
          <div class="form-group">
            <label class="form-label">${isAr ? 'رابط تيك توك' : 'TikTok URL'}</label>
            <input type="text" id="adm-tiktok" class="form-input" value="${appData.settings.tiktok || ''}" />
          </div>
          <div class="form-group">
            <label class="form-label">${isAr ? 'رابط لينكدإن' : 'LinkedIn URL'}</label>
            <input type="text" id="adm-linkedin" class="form-input" value="${appData.settings.linkedin || ''}" />
          </div>
          <button type="submit" class="btn-primary" style="margin-top:10px;">💾 ${isAr ? 'حفظ الإعدادات' : 'Save Settings'}</button>
        </form>

        <hr style="border:none; border-top:1px solid var(--glass-border); margin:30px 0;" />
        <h4 style="color:var(--accent-green); margin-bottom:12px;">🔐 ${isAr ? 'بيانات دخول لوحة التحكم' : 'Admin Login Credentials'}</h4>
        <p style="color:var(--text-muted); margin-bottom:20px;">
          ${isAr
            ? 'أدخل كلمة المرور الحالية للتأكيد. اترك اسم المستخدم أو كلمة المرور الجديدة فارغًا إذا كنت لا تريد تغييرها.'
            : 'Confirm with your current password. Leave the new username or password blank to keep it unchanged.'}
        </p>
        <form id="admin-credentials-form">
          <div class="form-group">
            <label class="form-label" for="admin-current-password">${isAr ? 'كلمة المرور الحالية' : 'Current Password'}</label>
            <input type="password" id="admin-current-password" class="form-input" autocomplete="current-password" maxlength="256" required />
          </div>
          <div class="form-group">
            <label class="form-label" for="admin-new-username">${isAr ? 'اسم المستخدم الجديد (اختياري)' : 'New Username (optional)'}</label>
            <input type="text" id="admin-new-username" class="form-input" autocomplete="username" maxlength="50" />
          </div>
          <div class="form-group">
            <label class="form-label" for="admin-new-password">${isAr ? 'كلمة المرور الجديدة (اختياري)' : 'New Password (optional)'}</label>
            <input type="password" id="admin-new-password" class="form-input" autocomplete="new-password" minlength="12" maxlength="72" />
          </div>
          <div class="form-group">
            <label class="form-label" for="admin-confirm-password">${isAr ? 'تأكيد كلمة المرور الجديدة' : 'Confirm New Password'}</label>
            <input type="password" id="admin-confirm-password" class="form-input" autocomplete="new-password" minlength="12" maxlength="72" />
          </div>
          <button type="submit" class="btn-primary">${isAr ? 'تحديث بيانات الدخول' : 'Update Login Credentials'}</button>
        </form>

        <hr style="border:none; border-top:1px solid var(--glass-border); margin:30px 0;" />
        
        <h4 style="color:#f87171; margin-bottom:12px;">🚨 ${isAr ? 'إعادة ضبط البيانات للافتراضي' : 'Reset All Data'}</h4>
        <button class="btn-secondary" id="reset-data-btn" style="border-color:#f87171; color:#f87171;">
          🔄 ${isAr ? 'استعادة البيانات الأصلية بالكامل' : 'Reset Factory Defaults'}
        </button>
      </div>
    `;
  }

  return '';
}

function getManagedMediaPath(mediaUrl) {
  try {
    const url = new URL(mediaUrl, ADMIN_API_BASE);
    if (url.origin !== new URL(ADMIN_API_BASE).origin) return null;
    return /^\/api\/media\/[a-f0-9-]+$/i.test(url.pathname) ? url.pathname : null;
  } catch {
    return null;
  }
}

async function deleteManagedMedia(mediaUrl) {
  const mediaPath = getManagedMediaPath(mediaUrl);
  if (!mediaPath) return;
  await apiRequest(mediaPath, {
    method: 'DELETE'
  });
}

function attachAdminTabBodyEvents(tab, container) {
  const isAr = lang === 'ar';

  if (tab === 'campaign-results') {
    attachCampaignResultsAdminEvents(container, isAr);
    return;
  }

  if (tab === 'team') {
    attachTeamAdminEvents(container, isAr);
    return;
  }

  if (tab === 'stats') {
    const form = document.getElementById('admin-stats-form');
    if (form) {
      form.onsubmit = async (e) => {
        e.preventDefault();

        appData.hero.stats = appData.hero.stats.map((stat, index) => ({
          ...stat,
          number: document.getElementById(`stat-number-${index}`).value.trim() || stat.number,
          labelAr: document.getElementById(`stat-label-ar-${index}`).value.trim() || stat.labelAr,
          labelEn: document.getElementById(`stat-label-en-${index}`).value.trim() || stat.labelEn
        }));

        if (await saveData()) {
          showToast(isAr ? 'تم تحديث إحصاءات الصفحة بنجاح' : 'Hero stats updated successfully');
        }
      };
    }
  }

  if (tab === 'content') {
    const form = document.getElementById('admin-content-form');
    if (form) {
      form.onsubmit = async (e) => {
        e.preventDefault();
        appData.hero.ar.title = document.getElementById('adm-hero-title-ar').value;
        appData.hero.ar.subtitle = document.getElementById('adm-hero-sub-ar').value;
        appData.hero.en.title = document.getElementById('adm-hero-title-en').value;
        appData.hero.en.subtitle = document.getElementById('adm-hero-sub-en').value;
        if (await saveData()) {
          showToast(isAr ? 'تم تحديث المحتوى بنجاح' : 'Content updated');
        }
      };
    }
  }

  if (tab === 'about') {
    const form = document.getElementById('admin-about-form');
    if (form) {
      form.onsubmit = async (e) => {
        e.preventDefault();
        appData.about.ar.tag = document.getElementById('adm-about-tag-ar').value;
        appData.about.ar.title = document.getElementById('adm-about-title-ar').value;
        appData.about.ar.description = document.getElementById('adm-about-desc-ar').value;
        appData.about.en.tag = document.getElementById('adm-about-tag-en').value;
        appData.about.en.title = document.getElementById('adm-about-title-en').value;
        appData.about.en.description = document.getElementById('adm-about-desc-en').value;
        if (await saveData()) {
          showToast(isAr ? 'تم تحديث صفحة About بنجاح' : 'About page updated');
        }
      };
    }
  }

  if (tab === 'works') {
    container.querySelectorAll('.edit-work-btn').forEach(btn => {
      btn.onclick = () => {
        const item = appData.works.find(w => w.id === btn.dataset.id);
        if (item) openEditWorkModal(item);
      };
    });

    container.querySelectorAll('.delete-work-btn').forEach(btn => {
      btn.onclick = async () => {
        if (confirm(isAr ? 'هل أنت متأكد من حذف هذا المشروع؟' : 'Delete this project?')) {
          appData.works = appData.works.filter(w => w.id !== btn.dataset.id);
          if (await saveData()) {
            showToast(isAr ? 'تم حذف المشروع' : 'Work deleted');
          }
        }
      };
    });

    const addBtn = document.getElementById('add-work-trigger');
    if (addBtn) {
      addBtn.onclick = () => openEditWorkModal();
    }
  }

  if (tab === 'clients') {
    const dropzone = document.getElementById('client-logo-dropzone');
    const fileInput = document.getElementById('client-logo-files');
    const uploadStatus = document.getElementById('client-logo-upload-status');

    const uploadFiles = async (files) => {
      const selectedFiles = [...files];
      if (!selectedFiles.length) return;

      const uploadedLogos = [];
      const failures = [];
      for (const [index, file] of selectedFiles.entries()) {
        if (!file.type.startsWith('image/') || isSvgImage(file)) {
          failures.push(file.name);
          continue;
        }
        if (file.size > 32 * 1024 * 1024) {
          failures.push(file.name);
          continue;
        }

        if (uploadStatus) {
          uploadStatus.textContent = isAr
            ? `جاري رفع ${index + 1} من ${selectedFiles.length}: ${file.name}`
            : `Uploading ${index + 1} of ${selectedFiles.length}: ${file.name}`;
        }
        try {
          const image = await uploadMediaToApi(file);
          const id = globalThis.crypto?.randomUUID?.() || `client-logo-${Date.now()}-${index}`;
          uploadedLogos.push({ id, image });
        } catch (error) {
          console.error(`Could not upload client logo "${file.name}":`, error);
          failures.push(file.name);
        }
      }

      if (uploadedLogos.length) {
        appData.clients.push(...uploadedLogos);
        const saved = await saveData();
        if (!saved) {
          appData.clients = appData.clients.filter(client => !uploadedLogos.some(uploaded => uploaded.id === client.id));
          saveLocalData();
          await Promise.all(uploadedLogos.map(client => deleteManagedMedia(client.image).catch((error) => {
            console.error('Could not clean up an unsaved client logo:', error);
          })));
          renderApp();
        } else {
          showToast(isAr ? `تمت إضافة ${uploadedLogos.length} شعار بنجاح` : `Added ${uploadedLogos.length} logo${uploadedLogos.length === 1 ? '' : 's'}`);
        }
      }

      if (uploadStatus) uploadStatus.textContent = '';
      if (failures.length) {
        const message = isAr
          ? `تعذر رفع ${failures.length} ملف. استخدم صورًا غير SVG وحجم كل ملف أقل من 32 ميجابايت.`
          : `Could not upload ${failures.length} file(s). Use non-SVG images under 32 MB each.`;
        showToast(message, 'error');
      }
      if (fileInput) fileInput.value = '';
    };

    if (dropzone && fileInput) {
      dropzone.onclick = (event) => {
        if (event.target !== fileInput) fileInput.click();
      };
      dropzone.onkeydown = (event) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          fileInput.click();
        }
      };
      fileInput.onchange = () => uploadFiles(fileInput.files);
      dropzone.ondragover = (event) => {
        event.preventDefault();
        dropzone.classList.add('drag-active');
      };
      dropzone.ondragleave = (event) => {
        if (!dropzone.contains(event.relatedTarget)) dropzone.classList.remove('drag-active');
      };
      dropzone.ondrop = (event) => {
        event.preventDefault();
        dropzone.classList.remove('drag-active');
        uploadFiles(event.dataTransfer.files);
      };
    }

    container.querySelectorAll('.delete-client-logo-btn').forEach(button => {
      button.onclick = async () => {
        const client = appData.clients.find(item => item.id === button.dataset.id);
        if (!client) return;
        appData.clients = appData.clients.filter(item => item.id !== client.id);
        const saved = await saveData();
        if (!saved) {
          appData.clients.push(client);
          saveLocalData();
          renderApp();
          return;
        }
        try {
          await deleteManagedMedia(client.image);
        } catch (error) {
          console.error('Could not delete the removed client logo asset:', error);
          showToast(isAr ? 'تم حذف الشعار من الموقع، لكن تعذر حذف ملف الصورة من التخزين' : 'Logo removed, but its stored image could not be deleted', 'error');
          return;
        }
        showToast(isAr ? 'تم حذف الشعار' : 'Logo deleted');
      };
    });

    container.querySelectorAll('.edit-test-btn').forEach(btn => {
      btn.onclick = () => {
        const item = appData.testimonials.find(t => t.id === btn.dataset.id);
        if (item) openEditTestimonialModal(item);
      };
    });

    container.querySelectorAll('.delete-test-btn').forEach(btn => {
      btn.onclick = async () => {
        if (confirm(isAr ? 'هل أنت متأكد من حذف هذا التقييم؟' : 'Delete this testimonial?')) {
          appData.testimonials = appData.testimonials.filter(t => t.id !== btn.dataset.id);
          if (await saveData()) {
            showToast(isAr ? 'تم حذف التقييم' : 'Testimonial deleted');
          }
        }
      };
    });

    const addBtn = document.getElementById('add-test-trigger');
    if (addBtn) {
      addBtn.onclick = () => openEditTestimonialModal();
    }
  }

  if (tab === 'plans') {
    container.querySelectorAll('.edit-plan-btn').forEach(btn => {
      btn.onclick = () => {
        const item = appData.plans.find(p => p.id === btn.dataset.id);
        if (item) openEditPlanModal(item);
      };
    });

    container.querySelectorAll('.delete-plan-btn').forEach(btn => {
      btn.onclick = async () => {
        if (confirm(isAr ? 'حذف هذه الباقة؟' : 'Delete this plan?')) {
          appData.plans = appData.plans.filter(p => p.id !== btn.dataset.id);
          await saveData();
        }
      };
    });

    const addBtn = document.getElementById('add-plan-trigger');
    if (addBtn) {
      addBtn.onclick = () => openEditPlanModal();
    }
  }

  if (tab === 'messages') {
    container.querySelectorAll('.mark-read-btn').forEach(btn => {
      btn.onclick = async () => {
        const msg = appData.messages.find(m => m.id === btn.dataset.id);
        if (!msg) return;
        try {
          await apiRequest(`/api/messages/${encodeURIComponent(msg.id)}`, {
            method: 'PUT',
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({ read: true })
          });
          msg.read = true;
          saveLocalData();
          renderAdminView(container);
        } catch (error) {
          console.error('Could not update message status:', error);
          showToast(isAr ? 'تعذر تحديث حالة الرسالة' : 'Could not update message status', 'error');
        }
      };
    });

    container.querySelectorAll('.delete-msg-btn').forEach(btn => {
      btn.onclick = async () => {
        try {
          await apiRequest(`/api/messages/${encodeURIComponent(btn.dataset.id)}`, {
            method: 'DELETE',
          });
          appData.messages = appData.messages.filter(m => m.id !== btn.dataset.id);
          saveLocalData();
          renderAdminView(container);
          showToast(isAr ? 'تم حذف الرسالة' : 'Message deleted');
        } catch (error) {
          console.error('Could not delete message:', error);
          showToast(isAr ? 'تعذر حذف الرسالة' : 'Could not delete message', 'error');
        }
      };
    });
  }

  if (tab === 'settings') {
    const form = document.getElementById('admin-settings-form');
    if (form) {
      form.onsubmit = async (e) => {
        e.preventDefault();
        appData.settings.contactEmail = document.getElementById('adm-email').value;
        appData.settings.contactPhone = document.getElementById('adm-phone').value;
        appData.settings.whatsapp = document.getElementById('adm-whatsapp').value.trim();
        appData.settings.facebook = document.getElementById('adm-fb').value;
        appData.settings.instagram = document.getElementById('adm-insta').value;
        appData.settings.tiktok = document.getElementById('adm-tiktok').value;
        appData.settings.linkedin = document.getElementById('adm-linkedin').value;
        if (await saveData()) {
          updateWhatsAppButton();
          showToast(isAr ? 'تم حفظ الإعدادات' : 'Settings saved');
        }
      };
    }

    const credentialsForm = document.getElementById('admin-credentials-form');
    if (credentialsForm) {
      credentialsForm.onsubmit = async (event) => {
        event.preventDefault();
        const currentPassword = document.getElementById('admin-current-password').value;
        const newUsername = document.getElementById('admin-new-username').value.trim();
        const newPassword = document.getElementById('admin-new-password').value;
        const confirmPassword = document.getElementById('admin-confirm-password').value;

        if (newPassword !== confirmPassword) {
          showToast(isAr ? 'كلمتا المرور الجديدتان غير متطابقتين' : 'The new passwords do not match', 'error');
          return;
        }
        if (!newUsername && !newPassword) {
          showToast(isAr ? 'أدخل اسم مستخدم أو كلمة مرور جديدة' : 'Enter a new username or password', 'error');
          return;
        }

        const submitButton = credentialsForm.querySelector('button[type="submit"]');
        submitButton.disabled = true;
        try {
          await apiRequest('/api/admin/credentials', {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ currentPassword, newUsername, newPassword })
          });
          credentialsForm.reset();
          showToast(isAr
            ? 'تم تحديث بيانات الدخول. تم إنهاء الجلسات الأخرى.'
            : 'Login credentials updated. Other sessions have been signed out.');
        } catch (error) {
          console.error('Could not update admin credentials:', error);
          showToast(
            isAr ? `تعذر تحديث بيانات الدخول: ${error.message}` : `Could not update login credentials: ${error.message}`,
            'error'
          );
        } finally {
          submitButton.disabled = false;
        }
      };
    }

    const resetBtn = document.getElementById('reset-data-btn');
    if (resetBtn) {
      resetBtn.onclick = async () => {
        if (confirm(isAr ? 'هل أنت تأكد من استعادة بيانات المصنع الأصلي؟' : 'Are you sure you want to reset data?')) {
          appData = JSON.parse(JSON.stringify(initialData));
          if (await saveData()) {
            showToast(isAr ? 'تمت استعادة بيانات المصنع' : 'Factory reset!');
          }
        }
      };
    }
  }
}

function attachCampaignResultsAdminEvents(container, isAr) {
  const contentForm = document.getElementById('campaign-results-content-form');
  if (contentForm) {
    contentForm.onsubmit = async event => {
      event.preventDefault();
      appData.campaignResults.ar.title = document.getElementById('campaign-results-title-ar').value.trim();
      appData.campaignResults.ar.description = document.getElementById('campaign-results-description-ar').value.trim();
      appData.campaignResults.en.title = document.getElementById('campaign-results-title-en').value.trim();
      appData.campaignResults.en.description = document.getElementById('campaign-results-description-en').value.trim();
      if (await saveData()) {
        showToast(isAr ? 'تم حفظ محتوى قسم النتائج' : 'Campaign results section copy saved');
      }
    };
  }

  container.querySelectorAll('.campaign-result-edit-btn').forEach(button => {
    button.onclick = () => {
      const item = campaignResultItems.find(result => result.id === button.dataset.id);
      if (!item) return;
      if (campaignResultImagePreview.startsWith('blob:')) URL.revokeObjectURL(campaignResultImagePreview);
      campaignResultEditingId = item.id;
      campaignResultImageFile = null;
      campaignResultImagePreview = '';
      renderAdminView(container);
    };
  });

  container.querySelectorAll('.campaign-result-delete-btn').forEach(button => {
    button.onclick = async () => {
      const item = campaignResultItems.find(result => result.id === button.dataset.id);
      if (!item || !confirm(isAr ? 'هل تريد حذف بطاقة النتيجة؟' : 'Delete this result card?')) return;
      try {
        await apiRequest(`/api/campaign-results/${encodeURIComponent(item.id)}`, { method: 'DELETE' });
        campaignResultItems = campaignResultItems.filter(result => result.id !== item.id);
        if (campaignResultEditingId === item.id) {
          campaignResultEditingId = null;
          campaignResultImageFile = null;
          campaignResultImagePreview = '';
        }
        renderAdminView(container);
        try {
          await deleteManagedMedia(item.image);
        } catch (error) {
          console.error('Could not delete the removed campaign result image:', error);
          showToast(isAr ? 'تم حذف البطاقة، لكن تعذر حذف الصورة من التخزين' : 'Result card deleted, but its stored image could not be removed', 'error');
          return;
        }
        showToast(isAr ? 'تم حذف بطاقة النتيجة' : 'Result card deleted');
      } catch (error) {
        console.error('Could not delete campaign result:', error);
        showToast(isAr ? `تعذر حذف بطاقة النتيجة: ${error.message}` : `Could not delete result card: ${error.message}`, 'error');
      }
    };
  });

  const form = document.getElementById('campaign-result-form');
  const fileInput = document.getElementById('campaign-result-image');
  const preview = document.getElementById('campaign-result-image-preview');
  if (fileInput && preview) {
    fileInput.onchange = () => {
      const file = fileInput.files?.[0];
      if (!file) return;
      if (!file.type.startsWith('image/') || isSvgImage(file) || file.size > 32 * 1024 * 1024) {
        showToast(isAr ? 'اختر صورة غير SVG ولا يتجاوز حجمها 32 ميجابايت' : 'Choose a non-SVG image under 32 MB', 'error');
        fileInput.value = '';
        return;
      }
      if (campaignResultImagePreview.startsWith('blob:')) URL.revokeObjectURL(campaignResultImagePreview);
      campaignResultImageFile = file;
      campaignResultImagePreview = URL.createObjectURL(file);
      preview.src = campaignResultImagePreview;
      preview.hidden = false;
    };
  }

  if (form) {
    form.onsubmit = async event => {
      event.preventDefault();
      const original = campaignResultItems.find(item => item.id === campaignResultEditingId);
      const captionAr = document.getElementById('campaign-result-caption-ar').value.trim();
      const captionEn = document.getElementById('campaign-result-caption-en').value.trim();
      const descriptionAr = document.getElementById('campaign-result-description-ar').value.trim();
      const descriptionEn = document.getElementById('campaign-result-description-en').value.trim();
      if (!captionAr && !captionEn) {
        showToast(isAr ? 'أدخل تعليقًا بالعربية أو الإنجليزية على الأقل' : 'Enter a caption in Arabic or English', 'error');
        return;
      }
      if (!campaignResultImageFile && !original?.image) {
        showToast(isAr ? 'اختر صورة لبطاقة النتيجة' : 'Choose an image for the result card', 'error');
        return;
      }

      let uploadedImage = '';
      const previousImage = original?.image || '';
      const status = document.getElementById('campaign-result-upload-status');
      try {
        let image = previousImage;
        if (campaignResultImageFile) {
          if (status) status.textContent = isAr ? 'جاري رفع الصورة...' : 'Uploading image...';
          image = await uploadMediaToApi(campaignResultImageFile);
          uploadedImage = image;
        }

        const resultPayload = {
          image,
          captionAr,
          captionEn,
          descriptionAr,
          descriptionEn,
          sortOrder: original?.sortOrder ?? campaignResultItems.length
        };
        const response = await apiRequest(
          original
            ? `/api/campaign-results/${encodeURIComponent(original.id)}`
            : '/api/campaign-results',
          {
            method: original ? 'PUT' : 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(resultPayload)
          }
        );
        const savedResult = response.result;
        campaignResultItems = original
          ? campaignResultItems.map(item => item.id === original.id ? savedResult : item)
          : [...campaignResultItems, savedResult];
        campaignResultItems.sort((a, b) => a.sortOrder - b.sortOrder);
        if (campaignResultImagePreview.startsWith('blob:')) URL.revokeObjectURL(campaignResultImagePreview);
        campaignResultEditingId = null;
        campaignResultImageFile = null;
        campaignResultImagePreview = '';
        renderAdminView(container);

        if (previousImage && previousImage !== image) {
          try {
            await deleteManagedMedia(previousImage);
          } catch (error) {
            console.error('Could not delete the replaced campaign result image:', error);
            showToast(isAr ? 'تم حفظ البطاقة، لكن تعذر حذف الصورة القديمة' : 'Card saved, but the previous image could not be removed', 'error');
            return;
          }
        }
        showToast(isAr ? 'تم حفظ بطاقة النتيجة' : 'Result card saved');
      } catch (error) {
        console.error('Could not save campaign result:', error);
        if (uploadedImage) {
          await deleteManagedMedia(uploadedImage).catch(cleanupError => {
            console.error('Could not clean up an unsaved campaign result image:', cleanupError);
          });
        }
        if (status) status.textContent = '';
        showToast(isAr ? `تعذر حفظ بطاقة النتيجة: ${error.message}` : `Could not save result card: ${error.message}`, 'error');
      }
    };
  }

  const cancelEditButton = document.getElementById('campaign-result-cancel-edit');
  if (cancelEditButton) {
    cancelEditButton.onclick = () => {
      if (campaignResultImagePreview.startsWith('blob:')) URL.revokeObjectURL(campaignResultImagePreview);
      campaignResultEditingId = null;
      campaignResultImageFile = null;
      campaignResultImagePreview = '';
      renderAdminView(container);
    };
  }
}

function attachTeamAdminEvents(container, isAr) {
  const form = document.getElementById('team-member-form');
  const dropzone = document.getElementById('team-member-dropzone');
  const fileInput = document.getElementById('team-member-image');

  const selectImage = (file) => {
    if (!file) return;
    if (!file.type.startsWith('image/') || isSvgImage(file) || file.size > 32 * 1024 * 1024) {
      showToast(isAr ? 'اختر صورة غير SVG ولا يتجاوز حجمها 32 ميجابايت' : 'Choose a non-SVG image under 32 MB', 'error');
      if (fileInput) fileInput.value = '';
      return;
    }

    if (teamImagePreview.startsWith('blob:')) URL.revokeObjectURL(teamImagePreview);
    teamImageFile = file;
    teamImagePreview = URL.createObjectURL(file);
    renderAdminView(container);
  };

  if (dropzone && fileInput) {
    dropzone.onclick = event => {
      if (event.target !== fileInput) fileInput.click();
    };
    dropzone.onkeydown = event => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        fileInput.click();
      }
    };
    fileInput.onchange = () => selectImage(fileInput.files?.[0]);
    dropzone.ondragover = event => {
      event.preventDefault();
      dropzone.classList.add('drag-active');
    };
    dropzone.ondragleave = event => {
      if (!dropzone.contains(event.relatedTarget)) dropzone.classList.remove('drag-active');
    };
    dropzone.ondrop = event => {
      event.preventDefault();
      dropzone.classList.remove('drag-active');
      selectImage(event.dataTransfer.files?.[0]);
    };
  }

  if (form) {
    form.onsubmit = async event => {
      event.preventDefault();
      const name = document.getElementById('team-member-name').value.trim();
      const jobTitle = document.getElementById('team-member-job-title').value.trim();
      const description = document.getElementById('team-member-description').value.trim();
      const original = appData.teamMembers.find(member => member.id === teamEditingId);
      const previousMembers = [...appData.teamMembers];
      let image = original?.image || '';
      let uploadedImage = '';
      let changedMembers = false;

      if (!name || !jobTitle || !description) {
        showToast(isAr ? 'يرجى استكمال بيانات عضو الفريق' : 'Please complete all team member fields', 'error');
        return;
      }
      try {
        if (teamImageFile) {
          const status = document.getElementById('team-member-upload-status');
          if (status) status.textContent = isAr ? 'جاري رفع الصورة...' : 'Uploading image...';
          image = await uploadMediaToApi(teamImageFile);
          uploadedImage = image;
        }
        if (!image) {
          showToast(isAr ? 'يرجى اختيار صورة لعضو الفريق' : 'Please choose a team member photo', 'error');
          return;
        }

        const member = {
          id: original?.id || globalThis.crypto?.randomUUID?.() || `team-member-${Date.now()}`,
          name,
          jobTitle,
          description,
          image
        };
        if (original) {
          appData.teamMembers = appData.teamMembers.map(item => item.id === original.id ? member : item);
        } else {
          appData.teamMembers.push(member);
        }
        changedMembers = true;

        teamEditingId = null;
        teamImageFile = null;
        if (teamImagePreview.startsWith('blob:')) URL.revokeObjectURL(teamImagePreview);
        teamImagePreview = '';
        const saved = await saveData();
        if (!saved) {
          appData.teamMembers = previousMembers;
          saveLocalData();
          changedMembers = false;
          if (uploadedImage) await deleteManagedMedia(uploadedImage).catch(error => {
            console.error('Could not clean up an unsaved team member image:', error);
          });
          renderApp();
          return;
        }
        if (original && uploadedImage && original.image !== uploadedImage) {
          try {
            await deleteManagedMedia(original.image);
          } catch (error) {
            console.error('Could not delete the replaced team member image:', error);
            showToast(isAr ? 'تم تحديث العضو، لكن تعذر حذف الصورة القديمة' : 'Member updated, but the old image could not be deleted', 'error');
            return;
          }
        }
        showToast(isAr ? (original ? 'تم تحديث بيانات عضو الفريق' : 'تمت إضافة عضو الفريق') : (original ? 'Team member updated' : 'Team member added'));
      } catch (error) {
        if (changedMembers) {
          appData.teamMembers = previousMembers;
          saveLocalData();
          renderApp();
        }
        if (uploadedImage) await deleteManagedMedia(uploadedImage).catch(cleanupError => {
          console.error('Could not clean up an unsaved team member image:', cleanupError);
        });
        console.error('Could not save team member:', error);
        showToast(isAr ? `تعذر حفظ عضو الفريق: ${error.message}` : `Could not save team member: ${error.message}`, 'error');
      }
    };
  }

  const cancelEditButton = document.getElementById('cancel-team-edit');
  if (cancelEditButton) {
    cancelEditButton.onclick = () => {
      teamEditingId = null;
      teamImageFile = null;
      if (teamImagePreview.startsWith('blob:')) URL.revokeObjectURL(teamImagePreview);
      teamImagePreview = '';
      renderAdminView(container);
    };
  }

  container.querySelectorAll('.edit-team-member-btn').forEach(button => {
    button.onclick = () => {
      const member = appData.teamMembers.find(item => item.id === button.dataset.id);
      if (!member) return;
      teamEditingId = member.id;
      teamImageFile = null;
      if (teamImagePreview.startsWith('blob:')) URL.revokeObjectURL(teamImagePreview);
      teamImagePreview = '';
      renderAdminView(container);
    };
  });

  container.querySelectorAll('.delete-team-member-btn').forEach(button => {
    button.onclick = async () => {
      const member = appData.teamMembers.find(item => item.id === button.dataset.id);
      if (!member || !confirm(isAr ? 'هل أنت متأكد من حذف عضو الفريق؟' : 'Delete this team member?')) return;
      const previousMembers = [...appData.teamMembers];
      appData.teamMembers = appData.teamMembers.filter(item => item.id !== member.id);
      const saved = await saveData();
      if (!saved) {
        appData.teamMembers = previousMembers;
        saveLocalData();
        renderApp();
        return;
      }
      try {
        await deleteManagedMedia(member.image);
      } catch (error) {
        console.error('Could not delete the removed team member image:', error);
        showToast(isAr ? 'تم حذف العضو، لكن تعذر حذف ملف الصورة من التخزين' : 'Member removed, but the stored image could not be deleted', 'error');
        return;
      }
      showToast(isAr ? 'تم حذف عضو الفريق' : 'Team member deleted');
    };
  });
}

function openEditWorkModal(item = null) {
  const isAr = lang === 'ar';
  let modal = document.getElementById('edit-work-modal');
  if (!modal) {
    modal = document.createElement('div');
    modal.id = 'edit-work-modal';
    modal.className = 'modal-overlay';
    document.body.appendChild(modal);
  }

  const isEdit = !!item;
  const data = item || {
    id: '', category: 'video', titleEn: '', titleAr: '', clientEn: '', clientAr: '',
    image: '', videoUrl: '', summaryEn: '', summaryAr: '', metricsEn: '', metricsAr: '', detailsEn: '', detailsAr: ''
  };

  modal.innerHTML = `
    <div class="modal-card" style="max-width: 800px;">
      <button class="modal-close" onclick="document.getElementById('edit-work-modal').classList.remove('active')">&times;</button>
      <h2 style="margin-bottom: 24px;">${isEdit ? (isAr ? 'تعديل مشروع' : 'Edit Project') : (isAr ? 'إضافة مشروع جديد' : 'Add New Project')}</h2>
      
      <form id="edit-work-form" class="admin-form-grid">
        <div class="form-group grid-col-full">
          <label class="form-label">${isAr ? 'تصنيف المشروع' : 'Category'}</label>
          <select id="adm-w-cat" class="form-select">
            <option value="video" ${data.category === 'video' ? 'selected' : ''}>فيديو</option>
            <option value="ads" ${data.category === 'ads' ? 'selected' : ''}>إعلانات</option>
            <option value="branding" ${data.category === 'branding' ? 'selected' : ''}>هوية تجارية</option>
            <option value="social" ${data.category === 'social' ? 'selected' : ''}>تواصل اجتماعي</option>
          </select>
        </div>
        
        <div class="form-group">
          <label class="form-label">${isAr ? 'اسم المشروع (عربي)' : 'Title (Ar)'}</label>
          <input type="text" id="adm-w-title-ar" class="form-input" value="${data.titleAr || ''}" placeholder="${isAr ? 'أدخل اسم المشروع...' : 'Project Title'}" />
        </div>
        <div class="form-group">
          <label class="form-label">اسم المشروع (بالإنجليزية)</label>
          <input type="text" id="adm-w-title-en" class="form-input" value="${data.titleEn || ''}" placeholder="اسم المشروع باللغة الإنجليزية" />
        </div>

        <div class="form-group">
          <label class="form-label">${isAr ? 'اسم العميل (عربي)' : 'Client (Ar)'}</label>
          <input type="text" id="adm-w-client-ar" class="form-input" value="${data.clientAr || ''}" placeholder="${isAr ? 'اسم العميل أو الشركة...' : 'Client Name'}" />
        </div>
        <div class="form-group">
          <label class="form-label">اسم العميل (بالإنجليزية)</label>
          <input type="text" id="adm-w-client-en" class="form-input" value="${data.clientEn || ''}" placeholder="اسم العميل باللغة الإنجليزية" />
        </div>

        <div class="form-group grid-col-full">
          <label class="form-label">${isAr ? 'صورة المعاينة (رابط أو رفع من الجهاز)' : 'Preview Image (URL or upload)'}</label>
          <div class="media-input-group">
            <input type="text" id="adm-w-img" class="form-input" value="${data.image || ''}" placeholder="https://..." />
            <label class="file-upload-btn">
              📁 ${isAr ? 'رفع صورة' : 'Upload Image'}
              <input type="file" id="adm-w-img-file" accept="image/*" hidden />
            </label>
          </div>
          <div id="adm-w-img-preview" class="media-preview"></div>
        </div>

        <div class="form-group grid-col-full" id="video-url-group">
          <label class="form-label">${isAr ? 'فيديو المشروع (MP4 يفضل للموبايل، الحد الأقصى 32 ميجابايت)' : 'Project Video (MP4 recommended for mobile, max 32 MB)'}</label>
          <div class="media-input-group">
            <input type="text" id="adm-w-video" class="form-input" value="${data.videoUrl || ''}" placeholder="https://...mp4" />
            <label class="file-upload-btn">
              🎬 ${isAr ? 'رفع فيديو' : 'Upload Video'}
              <input type="file" id="adm-w-video-file" accept="video/*" hidden />
            </label>
          </div>
          <small style="display:block; margin-top:6px; color:var(--text-muted);">${isAr ? 'اسحب ملف الفيديو إلى هذه المنطقة أو اضغط على زر رفع فيديو.' : 'Drop a video file here or click Upload Video.'}</small>
          <div id="adm-w-video-preview" class="media-preview"></div>
        </div>

        <div class="form-group grid-col-full">
          <label class="form-label">${isAr ? 'رابط المشروع أو صفحته على السوشيال ميديا (اختياري)' : 'Project or social media URL (optional)'}</label>
          <input type="url" id="adm-w-project-url" class="form-input" value="${escapeHtml(data.projectUrl || '')}" maxlength="2048" placeholder="https://..." />
        </div>

        <div class="form-group">
          <label class="form-label">${isAr ? 'وصف مختصر (عربي)' : 'Summary (Ar)'}</label>
          <textarea id="adm-w-sum-ar" class="form-textarea" rows="2" placeholder="${isAr ? 'وصف مختصر...' : 'Summary'}">${data.summaryAr || ''}</textarea>
        </div>
        <div class="form-group">
          <label class="form-label">الوصف المختصر (بالإنجليزية)</label>
          <textarea id="adm-w-sum-en" class="form-textarea" rows="2" placeholder="الوصف المختصر باللغة الإنجليزية">${data.summaryEn || ''}</textarea>
        </div>

        <div class="form-group">
          <label class="form-label">${isAr ? 'النتائج/الأرقام (عربي)' : 'Metrics (Ar)'}</label>
          <input type="text" id="adm-w-met-ar" class="form-input" value="${data.metricsAr || ''}" placeholder="${isAr ? 'مثال: +300% مبيعات' : 'e.g. +300% ROI'}" />
        </div>
        <div class="form-group">
          <label class="form-label">النتائج والأرقام (بالإنجليزية)</label>
          <input type="text" id="adm-w-met-en" class="form-input" value="${data.metricsEn || ''}" placeholder="مثال: +300% عائد استثمار" />
        </div>

        <div class="form-group grid-col-full">
          <label class="form-label">${isAr ? 'تفاصيل المشروع (عربي)' : 'Full Details (Ar)'}</label>
          <textarea id="adm-w-det-ar" class="form-textarea" rows="3" placeholder="${isAr ? 'تفاصيل المشروع الكاملة...' : 'Full details'}">${data.detailsAr || ''}</textarea>
        </div>
        <div class="form-group grid-col-full">
          <label class="form-label">تفاصيل المشروع (بالإنجليزية)</label>
          <textarea id="adm-w-det-en" class="form-textarea" rows="3" placeholder="تفاصيل المشروع باللغة الإنجليزية">${data.detailsEn || ''}</textarea>
        </div>

        <div class="form-group grid-col-full" style="margin-top: 10px;">
          <button type="submit" class="btn-primary" style="width: 100%; justify-content: center; padding: 15px; font-size: 1.1rem;">
            💾 ${isAr ? 'حفظ المشروع والتغييرات' : 'Save Project Changes'}
          </button>
        </div>
      </form>
    </div>
  `;
  modal.classList.add('active');

  setupMediaInput({
    urlInputId: 'adm-w-img',
    fileInputId: 'adm-w-img-file',
    previewId: 'adm-w-img-preview',
    currentValue: data.image,
    isVideoMode: false
  });

  setupMediaInput({
    urlInputId: 'adm-w-video',
    fileInputId: 'adm-w-video-file',
    previewId: 'adm-w-video-preview',
    currentValue: data.videoUrl,
    isVideoMode: true
  });

  const form = document.getElementById('edit-work-form');
  if (form) {
    form.onsubmit = async (e) => {
      e.preventDefault();
      
      const titleArVal = document.getElementById('adm-w-title-ar').value.trim();
      const titleEnVal = document.getElementById('adm-w-title-en').value.trim();
      const clientArVal = document.getElementById('adm-w-client-ar').value.trim();
      const clientEnVal = document.getElementById('adm-w-client-en').value.trim();

      if (!titleArVal && !titleEnVal) {
        showToast(isAr ? 'يرجى كتابة اسم المشروع على الأقل' : 'Please enter project title', 'error');
        return;
      }

      const category = document.getElementById('adm-w-cat').value;
      let imageVal = document.getElementById('adm-w-img').value.trim();
      const videoVal = document.getElementById('adm-w-video').value.trim();
      const projectUrl = getSafeProjectUrl(document.getElementById('adm-w-project-url').value);
      if (projectUrl === null) {
        showToast(isAr ? 'يرجى إدخال رابط صالح يبدأ بـ http أو https' : 'Enter a valid http or https URL', 'error');
        return;
      }

      if (!imageVal && videoVal) {
        const thumb = await getAutoThumbnailForVideo(videoVal);
        if (thumb) {
          imageVal = thumb.startsWith('data:') && thumb.length > 150000
            ? await storeMediaBlob(dataUrlToBlob(thumb))
            : thumb;
          document.getElementById('adm-w-img').value = imageVal;
        }
      }

      if (!imageVal) {
        imageVal = 'https://images.unsplash.com/photo-1542282088-72c9c27ed0cd?auto=format&fit=crop&w=800&q=80';
      }

      const finalData = {
        id: isEdit ? data.id : 'w-' + Date.now(),
        category,
        createdAt: isEdit ? (data.createdAt || Date.now()) : Date.now(),
        titleAr: titleArVal || titleEnVal,
        titleEn: titleEnVal || titleArVal,
        clientAr: clientArVal || (isAr ? 'عميل كتم السرية' : 'Confidential Client'),
        clientEn: clientEnVal || clientArVal || 'Confidential Client',
        image: imageVal,
        videoUrl: videoVal,
        projectUrl,
        summaryAr: document.getElementById('adm-w-sum-ar').value.trim() || titleArVal,
        summaryEn: document.getElementById('adm-w-sum-en').value.trim() || (titleEnVal || titleArVal),
        metricsAr: document.getElementById('adm-w-met-ar').value.trim() || (isAr ? 'مشروع متميز 🔥' : 'Featured Work 🔥'),
        metricsEn: document.getElementById('adm-w-met-en').value.trim() || 'Featured Work 🔥',
        detailsAr: document.getElementById('adm-w-det-ar').value.trim() || (isAr ? 'تم إطلاق هذا المشروع بنجاح بتحقيق نتائج استثنائية.' : 'Project launched successfully.'),
        detailsEn: document.getElementById('adm-w-det-en').value.trim() || 'Project launched successfully.',
      };

      if (isEdit) {
        const index = appData.works.findIndex(w => w.id === data.id);
        if (index !== -1) {
          appData.works[index] = finalData;
        } else {
          appData.works.unshift(finalData);
        }
      } else {
        appData.works.push(finalData);
      }

      normalizeWorkOrder();
      if (await saveData()) {
        modal.classList.remove('active');
        showToast(isAr ? 'تم حفظ التعديلات على المشروع بنجاح! 🚀' : 'Project saved successfully!');
      }
    };
  }
}

function openEditPlanModal(item = null) {
  const isAr = lang === 'ar';
  let modal = document.getElementById('edit-plan-modal');
  if (!modal) {
    modal = document.createElement('div');
    modal.id = 'edit-plan-modal';
    modal.className = 'modal-overlay';
    document.body.appendChild(modal);
  }

  const isEdit = !!item;
  const data = item || { id: '', nameAr: '', nameEn: '', featuresAr: [], featuresEn: [], popular: false };

  modal.innerHTML = `
    <div class="modal-card">
      <button class="modal-close" onclick="document.getElementById('edit-plan-modal').classList.remove('active')">&times;</button>
      <h2 style="margin-bottom: 24px;">${isEdit ? (isAr ? 'تعديل الباقة' : 'Edit Plan') : (isAr ? 'إضافة باقة جديدة' : 'Add New Plan')}</h2>
      
      <form id="edit-plan-form" class="admin-form-grid">
        <div class="form-group">
          <label class="form-label">${isAr ? 'اسم الباقة (عربي)' : 'Plan Name (Ar)'}</label>
          <input type="text" id="adm-p-name-ar" class="form-input" value="${data.nameAr || ''}" placeholder="${isAr ? 'أدخل اسم الباقة...' : 'Plan Name'}" />
        </div>
        <div class="form-group">
          <label class="form-label">اسم الباقة (بالإنجليزية)</label>
          <input type="text" id="adm-p-name-en" class="form-input" value="${data.nameEn || ''}" placeholder="اسم الباقة باللغة الإنجليزية" />
        </div>

        <div class="form-group grid-col-full">
          <label class="form-label" style="display: flex; align-items: center; gap: 10px; cursor: pointer;">
            <input type="checkbox" id="adm-p-popular" ${data.popular ? 'checked' : ''} style="width: 18px; height: 18px;" />
            ${isAr ? 'باقة مميزة (أكثر طلباً)' : 'Highlight as Popular'}
          </label>
        </div>

        <div class="form-group grid-col-full">
          <label class="form-label">${isAr ? 'المميزات (عربي) - كل ميزة في سطر' : 'Features (Ar) - One per line'}</label>
          <textarea id="adm-p-feats-ar" class="form-textarea" rows="4" placeholder="${isAr ? 'ميزة 1\nميزة 2' : 'Feature 1\nFeature 2'}">${(data.featuresAr || []).join('\n')}</textarea>
        </div>
        <div class="form-group grid-col-full">
          <label class="form-label">المميزات (بالإنجليزية) - ميزة واحدة في كل سطر</label>
          <textarea id="adm-p-feats-en" class="form-textarea" rows="4" placeholder="الميزة الأولى\nالميزة الثانية">${(data.featuresEn || []).join('\n')}</textarea>
        </div>

        <div class="form-group grid-col-full" style="margin-top: 10px;">
          <button type="submit" class="btn-primary" style="width: 100%; justify-content: center; padding: 14px; font-size: 1.05rem;">
            💾 ${isAr ? 'حفظ الباقة' : 'Save Plan'}
          </button>
        </div>
      </form>
    </div>
  `;
  modal.classList.add('active');

  const form = document.getElementById('edit-plan-form');
  if (form) {
    form.onsubmit = async (e) => {
      e.preventDefault();
      const nameArVal = document.getElementById('adm-p-name-ar').value.trim();
      const nameEnVal = document.getElementById('adm-p-name-en').value.trim();

      if (!nameArVal && !nameEnVal) {
        showToast(isAr ? 'يرجى كتابة اسم الباقة' : 'Please enter plan name', 'error');
        return;
      }

      const featsAr = document.getElementById('adm-p-feats-ar').value.split('\n').map(f => f.trim()).filter(Boolean);
      const featsEn = document.getElementById('adm-p-feats-en').value.split('\n').map(f => f.trim()).filter(Boolean);

      const finalData = {
        id: isEdit ? data.id : 'p-' + Date.now(),
        nameAr: nameArVal || nameEnVal,
        nameEn: nameEnVal || nameArVal,
        popular: document.getElementById('adm-p-popular').checked,
        featuresAr: featsAr.length ? featsAr : [isAr ? 'خدمة مخصصة' : 'Custom Service'],
        featuresEn: featsEn.length ? featsEn : (featsAr.length ? featsAr : ['Custom Service']),
      };

      if (isEdit) {
        const index = appData.plans.findIndex(p => p.id === data.id);
        if (index !== -1) appData.plans[index] = finalData;
        else appData.plans.push(finalData);
      } else {
        appData.plans.push(finalData);
      }

      if (await saveData()) {
        modal.classList.remove('active');
        showToast(isAr ? 'تم حفظ الباقة بنجاح' : 'Plan saved successfully');
      }
    };
  }
}

function openEditTestimonialModal(item = null) {
  const isAr = lang === 'ar';
  let modal = document.getElementById('edit-test-modal');
  if (!modal) {
    modal = document.createElement('div');
    modal.id = 'edit-test-modal';
    modal.className = 'modal-overlay';
    document.body.appendChild(modal);
  }

  const isEdit = !!item;
  const data = item || { id: '', nameAr: '', nameEn: '', roleAr: '', roleEn: '', quoteAr: '', quoteEn: '', rating: 5 };

  modal.innerHTML = `
    <div class="modal-card">
      <button class="modal-close" onclick="document.getElementById('edit-test-modal').classList.remove('active')">&times;</button>
      <h2 style="margin-bottom: 24px;">${isEdit ? (isAr ? 'تعديل التقييم' : 'Edit Testimonial') : (isAr ? 'إضافة تقييم جديد' : 'Add New Testimonial')}</h2>
      
      <form id="edit-test-form" class="admin-form-grid">
        <div class="form-group">
          <label class="form-label">${isAr ? 'اسم العميل (عربي)' : 'Client Name (Ar)'}</label>
          <input type="text" id="adm-t-name-ar" class="form-input" value="${data.nameAr || ''}" placeholder="${isAr ? 'أدخل اسم العميل...' : 'Client Name'}" />
        </div>
        <div class="form-group">
          <label class="form-label">اسم العميل (بالإنجليزية)</label>
          <input type="text" id="adm-t-name-en" class="form-input" value="${data.nameEn || ''}" placeholder="اسم العميل باللغة الإنجليزية" />
        </div>
        <div class="form-group">
          <label class="form-label">${isAr ? 'المسمى الوظيفي والشركة (عربي)' : 'Job Title & Company (Ar)'}</label>
          <input type="text" id="adm-t-role-ar" class="form-input" value="${data.roleAr || ''}" placeholder="${isAr ? 'مثال: مدير التسويق - شركة ABC' : 'e.g. CMO - ABC Corp'}" />
        </div>
        <div class="form-group">
          <label class="form-label">المسمى الوظيفي والشركة (بالإنجليزية)</label>
          <input type="text" id="adm-t-role-en" class="form-input" value="${data.roleEn || ''}" placeholder="مثال: مدير التسويق - شركة ABC" />
        </div>

        <div class="form-group grid-col-full">
          <label class="form-label">${isAr ? 'التقييم بالنجوم' : 'Star Rating'}</label>
          <div class="star-rating-picker" id="star-picker">
            ${[1, 2, 3, 4, 5].map(n => `<span class="star-pick ${n <= data.rating ? 'active' : ''}" data-val="${n}">★</span>`).join('')}
          </div>
          <input type="hidden" id="adm-t-rating" value="${data.rating || 5}" />
        </div>

        <div class="form-group grid-col-full">
          <label class="form-label">${isAr ? 'رأي العميل (عربي)' : 'Client Review (Ar)'}</label>
          <textarea id="adm-t-quote-ar" class="form-textarea" rows="3" placeholder="${isAr ? 'اكتب رأي العميل هنا...' : 'Write review...'}">${data.quoteAr || ''}</textarea>
        </div>
        <div class="form-group grid-col-full">
          <label class="form-label">رأي العميل (بالإنجليزية)</label>
          <textarea id="adm-t-quote-en" class="form-textarea" rows="3" placeholder="اكتب رأي العميل باللغة الإنجليزية">${data.quoteEn || ''}</textarea>
        </div>

        <div class="form-group grid-col-full" style="margin-top: 10px;">
          <button type="submit" class="btn-primary" style="width: 100%; justify-content: center; padding: 14px; font-size: 1.05rem;">
            💾 ${isAr ? 'حفظ التقييم' : 'Save Testimonial'}
          </button>
        </div>
      </form>
    </div>
  `;
  modal.classList.add('active');

  setupStarRatingPicker('star-picker', 'adm-t-rating', data.rating || 5);

  const form = document.getElementById('edit-test-form');
  if (form) {
    form.onsubmit = async (e) => {
      e.preventDefault();
      const nameArVal = document.getElementById('adm-t-name-ar').value.trim();
      const nameEnVal = document.getElementById('adm-t-name-en').value.trim();
      const quoteArVal = document.getElementById('adm-t-quote-ar').value.trim();
      const quoteEnVal = document.getElementById('adm-t-quote-en').value.trim();

      if (!nameArVal && !nameEnVal) {
        showToast(isAr ? 'يرجى إدخال اسم العميل' : 'Please enter client name', 'error');
        return;
      }

      const roleArVal = document.getElementById('adm-t-role-ar').value.trim();
      const roleEnVal = document.getElementById('adm-t-role-en').value.trim();

      const finalData = {
        id: isEdit ? data.id : 't-' + Date.now(),
        nameAr: nameArVal || nameEnVal,
        nameEn: nameEnVal || nameArVal,
        roleAr: roleArVal || roleEnVal || (isAr ? 'عميل كتم السرية' : 'Client'),
        roleEn: roleEnVal || roleArVal || 'Client',
        rating: Number(document.getElementById('adm-t-rating').value) || 5,
        quoteAr: quoteArVal || quoteEnVal || (isAr ? 'تجربة ممتازة وخدمة استثنائية.' : 'Great experience.'),
        quoteEn: quoteEnVal || quoteArVal || 'Great experience.',
      };

      if (isEdit) {
        const index = appData.testimonials.findIndex(t => t.id === data.id);
        if (index !== -1) appData.testimonials[index] = finalData;
        else appData.testimonials.unshift(finalData);
      } else {
        appData.testimonials.unshift(finalData);
      }

      if (await saveData()) {
        modal.classList.remove('active');
        showToast(isAr ? 'تم حفظ التقييم بنجاح' : 'Testimonial saved successfully');
      }
    };
  }
}

// --- Expose functions to window for inline onclick handlers (module scope) ---
window.navigateTo = navigateTo;
window.closeProjectModal = closeProjectModal;
window.renderApp = renderApp;
window.openEditWorkModal = openEditWorkModal;
window.openEditTestimonialModal = openEditTestimonialModal;
window.openEditPlanModal = openEditPlanModal;
Object.defineProperty(window, 'activeAdminTab', {
  get() { return activeAdminTab; },
  set(val) { activeAdminTab = val; }
});

// --- Initialize App ---
document.addEventListener('DOMContentLoaded', async () => {
  applyTheme(theme);
  await initMediaCache();
  await syncAppDataFromApi();
  await syncCampaignResultsFromApi();
  applyLanguage(lang);
  renderApp();
});
