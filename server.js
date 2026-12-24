import crypto from 'node:crypto';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express from 'express';
import { createClient } from '@supabase/supabase-js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const HOST = '0.0.0.0';

// Supabase configuration (server reads VITE_SUPABASE_URL & VITE_SUPABASE_ANON_KEY)
const SUPABASE_URL = String(process.env.VITE_SUPABASE_URL || '').trim();
const SUPABASE_ANON_KEY = String(process.env.VITE_SUPABASE_ANON_KEY || '').trim();

function isSupabaseConfigured() {
  return Boolean(SUPABASE_URL && SUPABASE_ANON_KEY && /^https?:\/\//i.test(SUPABASE_URL));
}

function getSupabaseClient(accessToken) {
  if (!isSupabaseConfigured()) return null;
  const headers = accessToken ? { Authorization: `Bearer ${accessToken}` } : {};
  return createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
    global: { headers },
    auth: { persistSession: false, autoRefreshToken: false }
  });
}

const app = express();
app.use(express.json({ limit: '10mb' }));

// --- In-memory fallback state (used only when Supabase env vars are not set yet) ---
const notifications = [];
const sseClients = new Map(); // userId -> Set<res>
const adminSessions = new Map(); // token -> expiresAt (ms)
const ADMIN_SESSION_TTL_MS = 8 * 60 * 60 * 1000;
const ADMIN_MAX_ATTEMPTS = 5;
const ADMIN_LOCK_MS = 15 * 60 * 1000;
const adminAttempts = { count: 0, lockedUntil: 0 };

let claimedAdmin = null; // { login, salt, passwordHash } (fallback mode only)
let customBanners = [];
let customCreditPartners = [];
let customSiteSettings = null;

// --- Helpers ---
function getBearerToken(req) {
  const auth = req.headers.authorization || '';
  return auth.startsWith('Bearer ') ? auth.slice(7).trim() : '';
}

function isEnvAdminConfigured() {
  return Boolean(process.env.ADMIN_LOGIN && process.env.ADMIN_PASSWORD);
}

function isLocalAdminConfigured() {
  return isEnvAdminConfigured() || Boolean(claimedAdmin);
}

function safeEqualText(a, b) {
  const bufA = Buffer.from(String(a || ''));
  const bufB = Buffer.from(String(b || ''));
  return bufA.length === bufB.length && crypto.timingSafeEqual(bufA, bufB);
}

function hashPassword(password, saltHex) {
  const salt = saltHex || crypto.randomBytes(16).toString('hex');
  const hash = crypto.scryptSync(String(password), salt, 64).toString('hex');
  return { salt, hash };
}

function verifyPasswordHash(password, salt, expectedHashHex) {
  const derived = crypto.scryptSync(String(password || ''), salt, 64);
  const expected = Buffer.from(expectedHashHex, 'hex');
  return derived.length === expected.length && crypto.timingSafeEqual(derived, expected);
}

function issueLocalAdminToken() {
  const token = crypto.randomBytes(24).toString('hex');
  adminSessions.set(token, Date.now() + ADMIN_SESSION_TTL_MS);
  return token;
}

function isLocalAdminTokenValid(token) {
  if (!token) return false;
  const expiresAt = adminSessions.get(token);
  if (!expiresAt) return false;
  if (Date.now() > expiresAt) {
    adminSessions.delete(token);
    return false;
  }
  return true;
}

function pushSseNotification(userId, notification) {
  const clients = sseClients.get(String(userId));
  if (!clients || !clients.size) return;
  const payload = `data: ${JSON.stringify(notification)}\n\n`;
  for (const res of clients) {
    try {
      res.write(payload);
    } catch {
      clients.delete(res);
    }
  }
}

function logDbError(context, error) {
  console.error(`[Airbubess DB] ${context}:`, error?.message || error);
}

// --- Row mappers (DB snake_case <-> Frontend camelCase) ---
function mapProfileRow(p) {
  if (!p) return null;
  return {
    id: p.id,
    name: p.name || 'Utilisateur',
    phone: p.phone || '',
    email: p.email || '',
    type: p.type === 'pro' ? 'pro' : 'particulier',
    role: p.role === 'admin' ? 'admin' : 'user',
    blocked: Boolean(p.blocked),
    shopDesc: p.shop_desc || '',
    vitrinePackOn: p.vitrine_pack_on !== undefined ? Boolean(p.vitrine_pack_on) : true,
    vitrineShares: Number(p.vitrine_shares || 0)
  };
}

function mapAdRow(a) {
  return {
    id: a.id,
    title: a.title || '',
    description: a.description || '',
    price: Number(a.price || 0),
    gratuit: Boolean(a.gratuit),
    category: a.category,
    subcategory: a.subcategory,
    region: a.region,
    ville: a.ville,
    quartier: a.quartier,
    photos: Array.isArray(a.photos) ? a.photos : [],
    sellerId: a.seller_id,
    status: a.status || 'En_attente',
    refusalReason: a.refusal_reason || undefined,
    badges: Array.isArray(a.badges) ? a.badges : [],
    views: Number(a.views || 0),
    attrs: a.attrs && typeof a.attrs === 'object' ? a.attrs : {},
    createdAt: a.created_at ? new Date(a.created_at).getTime() : Date.now()
  };
}

function mapBannerRow(b) {
  return {
    id: b.id,
    slot: b.slot || 'carrousel',
    name: b.name || '',
    icon: b.icon || '✨',
    tagline: b.tagline || '',
    cta: b.cta || 'Découvrir',
    link: b.link || '',
    img: b.img || null,
    video: b.video || null,
    c1: b.c1 || '#1565C0',
    c2: b.c2 || '#0B7A44',
    bgMode: b.bg_mode === 'media' ? 'media' : 'gradient',
    order: Number(b.sort_order || 0),
    active: b.active !== false
  };
}

function mapCreditPartnerRow(p) {
  return {
    id: p.id,
    name: p.name || '',
    icon: p.icon || '🏦',
    img: p.img || null,
    tagline: p.tagline || '',
    rate: Number(p.rate ?? 7),
    minAmount: Number(p.min_amount ?? 100000),
    maxAmount: Number(p.max_amount ?? 50000000),
    maxMonths: Number(p.max_months ?? 84),
    cta: p.cta || 'Demander un crédit',
    link: p.link || '',
    c1: p.c1 || '#1565C0',
    c2: p.c2 || '#0B7A44',
    order: Number(p.sort_order || 0),
    active: p.active !== false
  };
}

function mapSiteSettingsRow(s) {
  if (!s) return null;
  return {
    logoImg: s.logo_img || null,
    logoName: s.logo_name || 'Airbubess',
    footerAbout: s.footer_about || '',
    footerContact: s.footer_contact || '',
    copyright: s.copyright || '© 2026 Airbubess Sénégal — Tous droits réservés. La plateforme sénégalaise de petites annonces gratuites : immobilier, véhicules, emploi et services.',
    social: s.social && typeof s.social === 'object' ? s.social : {},
    videoBanner: s.video_banner && typeof s.video_banner === 'object' ? s.video_banner : undefined,
    supportEmail: s.support_email || 'support@airbubess.sn',
    allowProSignup: s.allow_pro_signup !== false,
    allowEmailLogin: s.allow_email_login !== false
  };
}

function mapNotificationRow(n) {
  return {
    id: n.id,
    userId: n.user_id,
    toId: n.user_id,
    fromId: n.from_id,
    fromName: n.from_name || '',
    adId: n.ad_id,
    adTitle: n.ad_title || '',
    convId: n.conv_id,
    text: n.text || '',
    kind: n.kind === 'contact' ? 'contact' : 'message',
    read: Boolean(n.read),
    ts: n.created_at ? new Date(n.created_at).getTime() : Date.now()
  };
}

// --- Auth Verification Helpers ---
async function resolveUserAuth(req) {
  const token = getBearerToken(req);
  if (!token || !isSupabaseConfigured()) return null;
  const supabase = getSupabaseClient(token);
  const { data: userData, error: userErr } = await supabase.auth.getUser(token);
  if (userErr || !userData?.user) return null;

  const { data: profile, error: profErr } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', userData.user.id)
    .single();

  if (profErr || !profile) return null;
  if (profile.blocked) return { blocked: true, user: userData.user, profile: mapProfileRow(profile) };
  return { token, supabase, user: userData.user, profile: mapProfileRow(profile), blocked: false };
}

async function requireUser(req, res, next) {
  if (!isSupabaseConfigured()) {
    return res.status(503).json({ ok: false, error: 'supabase_not_configured' });
  }
  const auth = await resolveUserAuth(req);
  if (!auth) {
    return res.status(401).json({ ok: false, error: 'unauthorized' });
  }
  if (auth.blocked) {
    return res.status(403).json({ ok: false, error: 'account_blocked' });
  }
  req.auth = auth;
  return next();
}

async function checkAdminAuth(req) {
  const token = getBearerToken(req);
  if (!token) return { ok: false };

  if (isLocalAdminTokenValid(token)) {
    return { ok: true, mode: 'local', supabase: getSupabaseClient() };
  }

  if (isSupabaseConfigured()) {
    const auth = await resolveUserAuth(req);
    if (auth && !auth.blocked && auth.profile?.role === 'admin') {
      return { ok: true, mode: 'supabase', ...auth };
    }
  }
  return { ok: false };
}

async function requireAdmin(req, res, next) {
  const result = await checkAdminAuth(req);
  if (!result.ok) {
    return res.status(401).json({ ok: false, error: 'unauthorized' });
  }
  req.adminAuth = result;
  return next();
}

// Public browser config script
app.get('/env-config.js', (_req, res) => {
  const cfg = {
    supabaseUrl: isSupabaseConfigured() ? SUPABASE_URL.replace(/\/+$/, '') : '',
    supabaseAnonKey: isSupabaseConfigured() ? SUPABASE_ANON_KEY : '',
    geminiApiKey: String(process.env.VITE_GEMINI_API_KEY || '').trim()
  };
  res.setHeader('Content-Type', 'application/javascript; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  res.send(`window.__AIRBUBESS_CONFIG__ = ${JSON.stringify(cfg)};\n`);
});

// ============================================================================
// PUBLIC CONFIG & BOOTSTRAP
// ============================================================================
app.get('/api/config', (_req, res) => {
  res.json({
    ok: true,
    supabaseConfigured: isSupabaseConfigured(),
    mode: isSupabaseConfigured() ? 'supabase' : 'demo'
  });
});

app.get('/api/bootstrap', async (req, res) => {
  if (!isSupabaseConfigured()) {
    return res.json({ ok: true, mode: 'demo' });
  }
  const token = getBearerToken(req);
  const supabase = getSupabaseClient(token || undefined);
  try {
    const [adsRes, profilesRes, bannersRes, creditRes, settingsRes] = await Promise.all([
      supabase.from('ads').select('*').order('created_at', { ascending: false }).limit(200),
      supabase.from('public_profiles').select('*').limit(200),
      supabase.from('banners').select('*').order('sort_order', { ascending: true }),
      supabase.from('credit_partners').select('*').order('sort_order', { ascending: true }),
      supabase.from('site_settings').select('*').eq('id', 'default').maybeSingle()
    ]);

    if (adsRes.error) logDbError('bootstrap.ads', adsRes.error);
    if (profilesRes.error) logDbError('bootstrap.public_profiles', profilesRes.error);
    if (bannersRes.error) logDbError('bootstrap.banners', bannersRes.error);
    if (creditRes.error) logDbError('bootstrap.credit_partners', creditRes.error);
    if (settingsRes.error) logDbError('bootstrap.site_settings', settingsRes.error);

    return res.json({
      ok: true,
      mode: 'supabase',
      ads: (adsRes.data || []).map(mapAdRow),
      users: (profilesRes.data || []).map((p) => ({
        id: p.id,
        name: p.name || 'Utilisateur',
        phone: p.phone || '',
        email: '',
        type: p.type === 'pro' ? 'pro' : 'particulier',
        role: 'user',
        blocked: false,
        shopDesc: p.shop_desc || '',
        vitrinePackOn: p.vitrine_pack_on !== false,
        vitrineShares: Number(p.vitrine_shares || 0)
      })),
      banners: (bannersRes.data || []).map(mapBannerRow),
      creditPartners: (creditRes.data || []).map(mapCreditPartnerRow),
      siteSettings: mapSiteSettingsRow(settingsRes.data)
    });
  } catch (error) {
    logDbError('bootstrap', error);
    return res.status(500).json({ ok: false, error: 'database_error' });
  }
});

// ============================================================================
// USER AUTHENTICATION (Supabase Auth)
// ============================================================================
app.post('/api/auth/signup', async (req, res) => {
  if (!isSupabaseConfigured()) {
    return res.status(503).json({ ok: false, error: 'supabase_not_configured' });
  }
  const email = String(req.body?.email || '').trim().toLowerCase();
  const password = String(req.body?.password || '');
  const name = String(req.body?.name || '').trim().slice(0, 80);
  const phone = String(req.body?.phone || '').trim().slice(0, 30);
  const type = req.body?.type === 'pro' ? 'pro' : 'particulier';

  if (!email || !email.includes('@')) {
    return res.status(400).json({ ok: false, error: 'invalid_email' });
  }
  if (password.length < 6) {
    return res.status(400).json({ ok: false, error: 'weak_password' });
  }
  if (!name || name.length < 2) {
    return res.status(400).json({ ok: false, error: 'invalid_name' });
  }

  try {
    const supabase = getSupabaseClient();
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: { data: { name, phone, type } }
    });
    if (error) {
      logDbError('auth.signup', error);
      return res.status(400).json({ ok: false, error: error.message || 'signup_failed' });
    }

    const token = data.session?.access_token || null;
    if (!token) {
      return res.json({ ok: true, needsEmailConfirm: true, user: null, token: null });
    }

    const authedClient = getSupabaseClient(token);
    const { data: profile } = await authedClient
      .from('profiles')
      .select('*')
      .eq('id', data.user.id)
      .maybeSingle();

    return res.json({
      ok: true,
      needsEmailConfirm: false,
      token,
      user: profile
        ? mapProfileRow(profile)
        : { id: data.user.id, name, phone, email, type, role: 'user', blocked: false }
    });
  } catch (error) {
    logDbError('auth.signup.exception', error);
    return res.status(500).json({ ok: false, error: 'server_error' });
  }
});

app.post('/api/auth/login', async (req, res) => {
  if (!isSupabaseConfigured()) {
    return res.status(503).json({ ok: false, error: 'supabase_not_configured' });
  }
  const email = String(req.body?.email || '').trim().toLowerCase();
  const password = String(req.body?.password || '');
  if (!email || !password) {
    return res.status(400).json({ ok: false, error: 'missing_credentials' });
  }
  try {
    const supabase = getSupabaseClient();
    const { data, error } = await supabase.auth.signInWithPassword({ email, password });
    if (error || !data?.session?.access_token || !data?.user) {
      return res.status(401).json({ ok: false, error: 'invalid_credentials' });
    }
    const token = data.session.access_token;
    const authedClient = getSupabaseClient(token);
    const { data: profile, error: profErr } = await authedClient
      .from('profiles')
      .select('*')
      .eq('id', data.user.id)
      .maybeSingle();

    if (profErr) {
      logDbError('auth.login.profile', profErr);
    }
    if (profile?.blocked) {
      return res.status(403).json({ ok: false, error: 'account_blocked' });
    }

    return res.json({
      ok: true,
      token,
      user: profile
        ? mapProfileRow(profile)
        : {
            id: data.user.id,
            name: data.user.user_metadata?.name || email.split('@')[0],
            phone: data.user.user_metadata?.phone || '',
            email,
            type: data.user.user_metadata?.type === 'pro' ? 'pro' : 'particulier',
            role: 'user',
            blocked: false
          }
    });
  } catch (error) {
    logDbError('auth.login.exception', error);
    return res.status(500).json({ ok: false, error: 'server_error' });
  }
});

app.get('/api/auth/me', requireUser, (req, res) => {
  res.json({ ok: true, user: req.auth.profile });
});

app.post('/api/auth/logout', async (req, res) => {
  const token = getBearerToken(req);
  if (token && isSupabaseConfigured()) {
    try {
      await getSupabaseClient(token).auth.signOut();
    } catch {
      // ignore
    }
  }
  res.json({ ok: true });
});

app.patch('/api/auth/profile', requireUser, async (req, res) => {
  const updates = {};
  if (typeof req.body?.name === 'string') updates.name = req.body.name.trim().slice(0, 80);
  if (typeof req.body?.phone === 'string') updates.phone = req.body.phone.trim().slice(0, 30);
  if (req.body?.type === 'pro' || req.body?.type === 'particulier') updates.type = req.body.type;
  if (typeof req.body?.shopDesc === 'string') updates.shop_desc = req.body.shopDesc.trim().slice(0, 500);
  if (typeof req.body?.vitrinePackOn === 'boolean') updates.vitrine_pack_on = req.body.vitrinePackOn;

  if (!Object.keys(updates).length) {
    return res.json({ ok: true, user: req.auth.profile });
  }
  try {
    const { data, error } = await req.auth.supabase
      .from('profiles')
      .update(updates)
      .eq('id', req.auth.user.id)
      .select('*')
      .single();

    if (error) {
      logDbError('auth.profile.update', error);
      return res.status(500).json({ ok: false, error: 'update_failed' });
    }
    return res.json({ ok: true, user: mapProfileRow(data) });
  } catch (error) {
    logDbError('auth.profile.exception', error);
    return res.status(500).json({ ok: false, error: 'server_error' });
  }
});

// ============================================================================
// ADS (Annonces)
// ============================================================================
app.get('/api/ads', async (req, res) => {
  if (!isSupabaseConfigured()) return res.json({ ok: true, ads: [] });
  try {
    const supabase = getSupabaseClient(getBearerToken(req) || undefined);
    const { data, error } = await supabase
      .from('ads')
      .select('*')
      .order('created_at', { ascending: false })
      .limit(200);
    if (error) {
      logDbError('ads.list', error);
      return res.status(500).json({ ok: false, error: 'database_error' });
    }
    return res.json({ ok: true, ads: (data || []).map(mapAdRow) });
  } catch (error) {
    logDbError('ads.list.exception', error);
    return res.status(500).json({ ok: false, error: 'server_error' });
  }
});

app.post('/api/ads', requireUser, async (req, res) => {
  const b = req.body || {};
  const title = String(b.title || '').trim().slice(0, 160);
  const description = String(b.description || '').trim().slice(0, 5000);
  const gratuit = Boolean(b.gratuit);
  const price = gratuit ? 0 : Math.max(0, Math.round(Number(b.price || 0)));

  if (title.length < 2 || !b.category || !b.subcategory || !b.region || !b.ville || !b.quartier) {
    return res.status(400).json({ ok: false, error: 'missing_fields' });
  }

  const row = {
    id: 'ad_' + crypto.randomUUID().replace(/-/g, ''),
    title,
    description,
    price,
    gratuit,
    category: String(b.category),
    subcategory: String(b.subcategory),
    region: String(b.region),
    ville: String(b.ville),
    quartier: String(b.quartier),
    photos: Array.isArray(b.photos) ? b.photos.slice(0, 8) : [],
    seller_id: req.auth.user.id,
    status: 'En_attente',
    badges: req.auth.profile.type === 'pro' ? ['pro'] : [],
    views: 0,
    attrs: b.attrs && typeof b.attrs === 'object' ? b.attrs : {}
  };

  try {
    const { data, error } = await req.auth.supabase.from('ads').insert(row).select('*').single();
    if (error) {
      logDbError('ads.create', error);
      return res.status(500).json({ ok: false, error: 'create_failed' });
    }
    return res.status(201).json({ ok: true, ad: mapAdRow(data) });
  } catch (error) {
    logDbError('ads.create.exception', error);
    return res.status(500).json({ ok: false, error: 'server_error' });
  }
});

app.patch('/api/ads/:id', async (req, res) => {
  if (!isSupabaseConfigured()) {
    return res.status(503).json({ ok: false, error: 'supabase_not_configured' });
  }
  const adId = String(req.params.id || '').trim();
  const token = getBearerToken(req);
  const auth = await resolveUserAuth(req);
  const localAdmin = isLocalAdminTokenValid(token);
  if (!auth && !localAdmin) {
    return res.status(401).json({ ok: false, error: 'unauthorized' });
  }
  if (auth?.blocked) {
    return res.status(403).json({ ok: false, error: 'account_blocked' });
  }
  const isAdmin = localAdmin || auth?.profile?.role === 'admin';
  const supabase = auth ? auth.supabase : getSupabaseClient();
  const b = req.body || {};

  const updates = {};
  if (typeof b.title === 'string') updates.title = b.title.trim().slice(0, 160);
  if (typeof b.description === 'string') updates.description = b.description.trim().slice(0, 5000);
  if (typeof b.gratuit === 'boolean') updates.gratuit = b.gratuit;
  if (b.price !== undefined) updates.price = Math.max(0, Math.round(Number(b.price || 0)));
  if (b.bump === true) updates.created_at = new Date().toISOString();
  if (Array.isArray(b.badges)) {
    const allowed = new Set(['pro', 'urgent', 'premium']);
    updates.badges = b.badges.filter((x) => allowed.has(x));
  }
  if (isAdmin) {
    if (b.status === 'En_attente' || b.status === 'Validee' || b.status === 'Refusee') {
      updates.status = b.status;
    }
    if (b.refusalReason !== undefined) {
      updates.refusal_reason = b.refusalReason ? String(b.refusalReason).slice(0, 500) : null;
    }
  }

  if (!Object.keys(updates).length) {
    return res.status(400).json({ ok: false, error: 'no_updates' });
  }

  try {
    const { data, error } = await supabase.from('ads').update(updates).eq('id', adId).select('*').single();
    if (error) {
      logDbError('ads.update', error);
      return res.status(403).json({ ok: false, error: 'update_failed' });
    }
    return res.json({ ok: true, ad: mapAdRow(data) });
  } catch (error) {
    logDbError('ads.update.exception', error);
    return res.status(500).json({ ok: false, error: 'server_error' });
  }
});

app.delete('/api/ads/:id', requireUser, async (req, res) => {
  const adId = String(req.params.id || '').trim();
  try {
    const { error } = await req.auth.supabase.from('ads').delete().eq('id', adId);
    if (error) {
      logDbError('ads.delete', error);
      return res.status(403).json({ ok: false, error: 'delete_failed' });
    }
    return res.json({ ok: true });
  } catch (error) {
    logDbError('ads.delete.exception', error);
    return res.status(500).json({ ok: false, error: 'server_error' });
  }
});

app.post('/api/ads/:id/view', async (req, res) => {
  if (!isSupabaseConfigured()) return res.json({ ok: true });
  const adId = String(req.params.id || '').trim();
  try {
    const supabase = getSupabaseClient();
    const { data, error } = await supabase.rpc('increment_ad_views', { p_ad_id: adId });
    if (error) logDbError('ads.view', error);
    return res.json({ ok: true, views: Number(data || 0) });
  } catch {
    return res.json({ ok: false });
  }
});

// ============================================================================
// FAVORITES
// ============================================================================
app.get('/api/favorites', requireUser, async (req, res) => {
  try {
    const { data, error } = await req.auth.supabase
      .from('favorites')
      .select('ad_id')
      .eq('user_id', req.auth.user.id);
    if (error) {
      logDbError('favorites.list', error);
      return res.status(500).json({ ok: false, error: 'database_error' });
    }
    return res.json({ ok: true, favorites: (data || []).map((r) => r.ad_id) });
  } catch (error) {
    logDbError('favorites.list.exception', error);
    return res.status(500).json({ ok: false, error: 'server_error' });
  }
});

app.post('/api/favorites', requireUser, async (req, res) => {
  const adId = String(req.body?.adId || '').trim();
  if (!adId) return res.status(400).json({ ok: false, error: 'missing_ad_id' });
  try {
    const { error } = await req.auth.supabase
      .from('favorites')
      .upsert({ user_id: req.auth.user.id, ad_id: adId }, { onConflict: 'user_id,ad_id' });
    if (error) {
      logDbError('favorites.add', error);
      return res.status(500).json({ ok: false, error: 'database_error' });
    }
    return res.json({ ok: true });
  } catch (error) {
    logDbError('favorites.add.exception', error);
    return res.status(500).json({ ok: false, error: 'server_error' });
  }
});

app.delete('/api/favorites/:adId', requireUser, async (req, res) => {
  const adId = String(req.params.adId || '').trim();
  try {
    const { error } = await req.auth.supabase
      .from('favorites')
      .delete()
      .eq('user_id', req.auth.user.id)
      .eq('ad_id', adId);
    if (error) {
      logDbError('favorites.remove', error);
      return res.status(500).json({ ok: false, error: 'database_error' });
    }
    return res.json({ ok: true });
  } catch (error) {
    logDbError('favorites.remove.exception', error);
    return res.status(500).json({ ok: false, error: 'server_error' });
  }
});

// ============================================================================
// CONVERSATIONS & MESSAGES
// ============================================================================
async function loadChatsForUser(supabase, userId, isAdminView = false) {
  let query = supabase.from('conversations').select('*').order('updated_at', { ascending: false }).limit(100);
  if (!isAdminView) {
    query = query.or(`buyer_id.eq.${userId},seller_id.eq.${userId}`);
  }
  const { data: convs, error: convErr } = await query;
  if (convErr) throw convErr;
  if (!convs?.length) return [];

  const convIds = convs.map((c) => c.id);
  const { data: msgs, error: msgErr } = await supabase
    .from('messages')
    .select('*')
    .in('conversation_id', convIds)
    .order('created_at', { ascending: true });
  if (msgErr) throw msgErr;

  const participantIds = [...new Set(convs.flatMap((c) => [c.buyer_id, c.seller_id]).filter(Boolean))];
  const { data: pubProfiles } = await supabase
    .from('public_profiles')
    .select('id, name')
    .in('id', participantIds);
  const nameById = new Map((pubProfiles || []).map((p) => [p.id, p.name]));

  const msgsByConv = new Map();
  for (const m of msgs || []) {
    if (!msgsByConv.has(m.conversation_id)) msgsByConv.set(m.conversation_id, []);
    msgsByConv.get(m.conversation_id).push({
      id: m.id,
      from: m.sender_id === userId ? 'me' : 'them',
      senderId: m.sender_id,
      senderName: m.sender_name || nameById.get(m.sender_id) || 'Utilisateur',
      text: m.text,
      time: m.created_at
        ? new Date(m.created_at).toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })
        : ''
    });
  }

  return convs.map((c) => {
    const otherId = c.buyer_id === userId ? c.seller_id : c.buyer_id;
    return {
      id: c.id,
      adId: c.ad_id,
      adTitle: c.ad_title || '',
      buyerId: c.buyer_id,
      sellerId: c.seller_id,
      withId: otherId,
      withName: isAdminView
        ? `${nameById.get(c.buyer_id) || 'Acheteur'} ↔ ${nameById.get(c.seller_id) || 'Vendeur'}`
        : nameById.get(otherId) || 'Utilisateur',
      messages: msgsByConv.get(c.id) || []
    };
  });
}

app.get('/api/chats', requireUser, async (req, res) => {
  try {
    const chats = await loadChatsForUser(req.auth.supabase, req.auth.user.id, false);
    return res.json({ ok: true, chats });
  } catch (error) {
    logDbError('chats.list', error);
    return res.status(500).json({ ok: false, error: 'database_error' });
  }
});

app.post('/api/chats', requireUser, async (req, res) => {
  const adId = String(req.body?.adId || '').trim();
  const sellerId = String(req.body?.sellerId || '').trim();
  const adTitle = String(req.body?.adTitle || '').trim().slice(0, 160);
  const firstText = String(req.body?.text || '').trim().slice(0, 2000);
  const me = req.auth.profile;

  if (!sellerId || !firstText) {
    return res.status(400).json({ ok: false, error: 'missing_fields' });
  }

  try {
    const supabase = req.auth.supabase;
    let conv = null;
    if (adId) {
      const { data: existing } = await supabase
        .from('conversations')
        .select('*')
        .eq('ad_id', adId)
        .eq('buyer_id', req.auth.user.id)
        .maybeSingle();
      conv = existing;
    }

    let isNew = false;
    if (!conv) {
      isNew = true;
      const { data: created, error: convErr } = await supabase
        .from('conversations')
        .insert({
          id: 'c_' + crypto.randomUUID().replace(/-/g, ''),
          ad_id: adId || null,
          ad_title: adTitle,
          buyer_id: req.auth.user.id,
          seller_id: sellerId
        })
        .select('*')
        .single();
      if (convErr) {
        logDbError('chats.create', convErr);
        return res.status(500).json({ ok: false, error: 'create_failed' });
      }
      conv = created;
    }

    const msgRow = {
      id: 'm_' + crypto.randomUUID().replace(/-/g, ''),
      conversation_id: conv.id,
      sender_id: req.auth.user.id,
      sender_name: me.name,
      recipient_id: sellerId,
      text: firstText,
      kind: isNew ? 'contact' : 'message',
      read: false
    };
    const { error: msgErr } = await supabase.from('messages').insert(msgRow);
    if (msgErr) {
      logDbError('chats.create.msg', msgErr);
      return res.status(500).json({ ok: false, error: 'message_failed' });
    }

    await supabase.from('conversations').update({ updated_at: new Date().toISOString() }).eq('id', conv.id);

    if (sellerId !== req.auth.user.id) {
      const notifRow = {
        id: 'n_' + crypto.randomUUID().replace(/-/g, ''),
        user_id: sellerId,
        from_id: req.auth.user.id,
        from_name: me.name,
        ad_id: adId || null,
        ad_title: adTitle,
        conv_id: conv.id,
        text: firstText,
        kind: isNew ? 'contact' : 'message',
        read: false
      };
      const { data: notif } = await supabase.from('notifications').insert(notifRow).select('*').maybeSingle();
      pushSseNotification(sellerId, mapNotificationRow(notif || notifRow));
    }

    const chats = await loadChatsForUser(supabase, req.auth.user.id, false);
    return res.status(201).json({ ok: true, convId: conv.id, chats });
  } catch (error) {
    logDbError('chats.create.exception', error);
    return res.status(500).json({ ok: false, error: 'server_error' });
  }
});

app.post('/api/chats/:id/messages', requireUser, async (req, res) => {
  const convId = String(req.params.id || '').trim();
  const text = String(req.body?.text || '').trim().slice(0, 2000);
  if (!text) return res.status(400).json({ ok: false, error: 'empty_message' });

  try {
    const supabase = req.auth.supabase;
    const { data: conv, error: convErr } = await supabase
      .from('conversations')
      .select('*')
      .eq('id', convId)
      .single();

    if (convErr || !conv) {
      return res.status(404).json({ ok: false, error: 'conversation_not_found' });
    }

    const recipientId = conv.buyer_id === req.auth.user.id ? conv.seller_id : conv.buyer_id;
    const msgRow = {
      id: 'm_' + crypto.randomUUID().replace(/-/g, ''),
      conversation_id: convId,
      sender_id: req.auth.user.id,
      sender_name: req.auth.profile.name,
      recipient_id: recipientId,
      text,
      kind: 'message',
      read: false
    };
    const { data: msg, error: msgErr } = await supabase.from('messages').insert(msgRow).select('*').single();
    if (msgErr) {
      logDbError('messages.insert', msgErr);
      return res.status(500).json({ ok: false, error: 'message_failed' });
    }

    await supabase.from('conversations').update({ updated_at: new Date().toISOString() }).eq('id', convId);

    if (recipientId && recipientId !== req.auth.user.id) {
      const notifRow = {
        id: 'n_' + crypto.randomUUID().replace(/-/g, ''),
        user_id: recipientId,
        from_id: req.auth.user.id,
        from_name: req.auth.profile.name,
        ad_id: conv.ad_id,
        ad_title: conv.ad_title || '',
        conv_id: convId,
        text,
        kind: 'message',
        read: false
      };
      const { data: notif } = await supabase.from('notifications').insert(notifRow).select('*').maybeSingle();
      pushSseNotification(recipientId, mapNotificationRow(notif || notifRow));
    }

    return res.status(201).json({
      ok: true,
      message: {
        id: msg.id,
        from: 'me',
        text: msg.text,
        time: new Date(msg.created_at).toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })
      }
    });
  } catch (error) {
    logDbError('messages.insert.exception', error);
    return res.status(500).json({ ok: false, error: 'server_error' });
  }
});

// ============================================================================
// NOTIFICATIONS & SSE STREAM
// ============================================================================
app.get('/api/notifications/stream', (req, res) => {
  const userId = String(req.query.userId || '').trim();
  if (!userId) return res.status(400).end();

  res.setHeader('Content-Type', 'text/event-stream');
  res.setHeader('Cache-Control', 'no-cache');
  res.setHeader('Connection', 'keep-alive');
  res.flushHeaders?.();
  res.write(': connected\n\n');

  if (!sseClients.has(userId)) sseClients.set(userId, new Set());
  const set = sseClients.get(userId);
  set.add(res);

  const heartbeat = setInterval(() => {
    try {
      res.write(': ping\n\n');
    } catch {
      clearInterval(heartbeat);
    }
  }, 25000);

  req.on('close', () => {
    clearInterval(heartbeat);
    set.delete(res);
    if (!set.size) sseClients.delete(userId);
  });
  return undefined;
});

app.get('/api/notifications', async (req, res) => {
  if (isSupabaseConfigured()) {
    const auth = await resolveUserAuth(req);
    if (!auth) return res.status(401).json({ ok: false, error: 'unauthorized' });
    try {
      const { data, error } = await auth.supabase
        .from('notifications')
        .select('*')
        .eq('user_id', auth.user.id)
        .order('created_at', { ascending: false })
        .limit(50);
      if (error) {
        logDbError('notifications.list', error);
        return res.status(500).json({ ok: false, error: 'database_error' });
      }
      return res.json({ ok: true, notifications: (data || []).map(mapNotificationRow) });
    } catch (error) {
      logDbError('notifications.list.exception', error);
      return res.status(500).json({ ok: false, error: 'server_error' });
    }
  }

  const userId = String(req.query.userId || '').trim();
  const list = userId ? notifications.filter((n) => n.toId === userId || n.userId === userId) : [];
  return res.json({ ok: true, notifications: list });
});

app.post('/api/notifications', async (req, res) => {
  const body = req.body || {};
  if (isSupabaseConfigured()) {
    const auth = await resolveUserAuth(req);
    if (!auth) return res.status(401).json({ ok: false, error: 'unauthorized' });
    const targetId = String(body.to || body.userId || '').trim();
    if (!targetId) return res.status(400).json({ ok: false, error: 'missing_target' });
    const row = {
      id: 'n_' + crypto.randomUUID().replace(/-/g, ''),
      user_id: targetId,
      from_id: auth.user.id,
      from_name: auth.profile.name,
      ad_id: body.adId || null,
      ad_title: String(body.adTitle || '').slice(0, 160),
      conv_id: body.convId || null,
      text: String(body.text || '').slice(0, 2000),
      kind: body.kind === 'contact' ? 'contact' : 'message',
      read: false
    };
    const { data, error } = await auth.supabase.from('notifications').insert(row).select('*').maybeSingle();
    if (error) {
      logDbError('notifications.insert', error);
      return res.status(500).json({ ok: false, error: 'database_error' });
    }
    const mapped = mapNotificationRow(data || row);
    pushSseNotification(targetId, mapped);
    return res.json({ ok: true, notification: mapped });
  }

  const notif = {
    id: body.id || 'n_' + crypto.randomUUID(),
    ...body,
    read: false,
    ts: Date.now()
  };
  notifications.unshift(notif);
  const targetUserId = String(notif.to || notif.toId || notif.userId || '').trim();
  if (targetUserId) pushSseNotification(targetUserId, notif);
  return res.json({ ok: true, notification: notif });
});

app.patch('/api/notifications', async (req, res) => {
  const { userId, convId } = req.body || {};
  if (isSupabaseConfigured()) {
    const auth = await resolveUserAuth(req);
    if (!auth) return res.status(401).json({ ok: false, error: 'unauthorized' });
    let q = auth.supabase.from('notifications').update({ read: true }).eq('user_id', auth.user.id);
    if (convId) q = q.eq('conv_id', String(convId));
    const { error } = await q;
    if (error) logDbError('notifications.markRead', error);
    return res.json({ ok: true });
  }

  for (const n of notifications) {
    const matchesUser = !userId || n.toId === userId || n.userId === userId;
    const matchesConv = !convId || n.convId === convId;
    if (matchesUser && matchesConv) n.read = true;
  }
  return res.json({ ok: true });
});

// ============================================================================
// REPORTS (Signalements)
// ============================================================================
app.post('/api/reports', async (req, res) => {
  if (!isSupabaseConfigured()) return res.json({ ok: true, mode: 'demo' });
  const auth = await resolveUserAuth(req);
  const supabase = auth ? auth.supabase : getSupabaseClient();
  const reason = String(req.body?.reason || '').trim().slice(0, 160);
  const message = String(req.body?.message || '').trim().slice(0, 1500);
  const adId = req.body?.adId ? String(req.body.adId).trim() : null;
  if (!reason) return res.status(400).json({ ok: false, error: 'missing_reason' });

  try {
    const { data, error } = await supabase
      .from('reports')
      .insert({
        id: 'rep_' + crypto.randomUUID().replace(/-/g, ''),
        ad_id: adId,
        reporter_id: auth?.user?.id || null,
        reporter_name: auth?.profile?.name || 'Utilisateur anonyme',
        reason,
        message,
        resolved: false
      })
      .select('*')
      .single();
    if (error) {
      logDbError('reports.create', error);
      return res.status(500).json({ ok: false, error: 'database_error' });
    }
    return res.status(201).json({
      ok: true,
      report: {
        id: data.id,
        adId: data.ad_id,
        reason: data.reason,
        message: data.message,
        reporterName: data.reporter_name,
        createdAt: new Date(data.created_at).getTime(),
        resolved: Boolean(data.resolved)
      }
    });
  } catch (error) {
    logDbError('reports.create.exception', error);
    return res.status(500).json({ ok: false, error: 'server_error' });
  }
});

// ============================================================================
// ADMIN AUTH (Supabase Auth + profiles.role='admin', with env/local fallback)
// ============================================================================
app.get('/api/admin-auth', async (req, res) => {
  const result = await checkAdminAuth(req);
  if (isSupabaseConfigured()) {
    return res.json({
      ok: result.ok,
      configured: true,
      setupRequired: false,
      mode: 'supabase',
      user: result.profile || null
    });
  }
  return res.json({
    ok: result.ok,
    configured: isLocalAdminConfigured(),
    setupRequired: !isLocalAdminConfigured(),
    mode: 'demo'
  });
});

app.post('/api/admin-auth/setup', (req, res) => {
  if (isSupabaseConfigured()) {
    return res.status(403).json({ ok: false, error: 'managed_by_supabase' });
  }
  if (isLocalAdminConfigured()) {
    return res.status(403).json({ ok: false, error: 'already_configured' });
  }
  const login = String(req.body?.login || '').trim();
  const password = String(req.body?.password || '');
  if (login.length < 3 || login.length > 64) {
    return res.status(400).json({ ok: false, error: 'invalid_login' });
  }
  if (password.length < 8 || password.length > 128) {
    return res.status(400).json({ ok: false, error: 'weak_password' });
  }
  const { salt, hash } = hashPassword(password);
  claimedAdmin = { login, salt, passwordHash: hash };
  adminAttempts.count = 0;
  adminAttempts.lockedUntil = 0;
  return res.json({ ok: true, token: issueLocalAdminToken() });
});

app.post('/api/admin-auth', async (req, res) => {
  const now = Date.now();
  if (adminAttempts.lockedUntil > now) {
    return res.status(429).json({
      ok: false,
      error: 'locked',
      retryAfter: adminAttempts.lockedUntil - now
    });
  }

  const login = String(req.body?.login || '').trim();
  const password = String(req.body?.password || '');

  // Optional env override always works
  if (isEnvAdminConfigured()) {
    if (safeEqualText(login, process.env.ADMIN_LOGIN) && safeEqualText(password, process.env.ADMIN_PASSWORD)) {
      adminAttempts.count = 0;
      adminAttempts.lockedUntil = 0;
      return res.json({ ok: true, token: issueLocalAdminToken() });
    }
  }

  // Supabase Auth + profiles.role === 'admin'
  if (isSupabaseConfigured()) {
    try {
      const supabase = getSupabaseClient();
      const { data, error } = await supabase.auth.signInWithPassword({
        email: login.toLowerCase(),
        password
      });
      if (error || !data?.session?.access_token || !data?.user) {
        adminAttempts.count += 1;
        if (adminAttempts.count >= ADMIN_MAX_ATTEMPTS) {
          adminAttempts.count = 0;
          adminAttempts.lockedUntil = now + ADMIN_LOCK_MS;
          return res.status(429).json({ ok: false, error: 'locked', retryAfter: ADMIN_LOCK_MS });
        }
        return res.status(401).json({
          ok: false,
          error: 'invalid_credentials',
          attemptsLeft: ADMIN_MAX_ATTEMPTS - adminAttempts.count
        });
      }

      const token = data.session.access_token;
      const authedClient = getSupabaseClient(token);
      const { data: profile } = await authedClient
        .from('profiles')
        .select('*')
        .eq('id', data.user.id)
        .maybeSingle();

      if (!profile || profile.blocked || profile.role !== 'admin') {
        await authedClient.auth.signOut().catch(() => {});
        return res.status(403).json({ ok: false, error: 'not_admin' });
      }

      adminAttempts.count = 0;
      adminAttempts.lockedUntil = 0;
      return res.json({ ok: true, token, user: mapProfileRow(profile) });
    } catch (error) {
      logDbError('admin-auth.supabase', error);
      return res.status(500).json({ ok: false, error: 'server_error' });
    }
  }

  // Fallback local mode when Supabase is not configured yet
  if (!isLocalAdminConfigured()) {
    return res.status(503).json({ ok: false, error: 'admin_not_configured', setupRequired: true });
  }

  const valid =
    claimedAdmin &&
    safeEqualText(login, claimedAdmin.login) &&
    verifyPasswordHash(password, claimedAdmin.salt, claimedAdmin.passwordHash);

  if (!valid) {
    adminAttempts.count += 1;
    if (adminAttempts.count >= ADMIN_MAX_ATTEMPTS) {
      adminAttempts.count = 0;
      adminAttempts.lockedUntil = now + ADMIN_LOCK_MS;
      return res.status(429).json({ ok: false, error: 'locked', retryAfter: ADMIN_LOCK_MS });
    }
    return res.status(401).json({
      ok: false,
      error: 'invalid_credentials',
      attemptsLeft: ADMIN_MAX_ATTEMPTS - adminAttempts.count
    });
  }

  adminAttempts.count = 0;
  adminAttempts.lockedUntil = 0;
  return res.json({ ok: true, token: issueLocalAdminToken() });
});

app.delete('/api/admin-auth', async (req, res) => {
  const token = getBearerToken(req);
  if (token) {
    adminSessions.delete(token);
    if (isSupabaseConfigured()) {
      await getSupabaseClient(token).auth.signOut().catch(() => {});
    }
  }
  res.json({ ok: true });
});

// ============================================================================
// ADMIN DATA MANAGEMENT (Users, Chats, Reports)
// ============================================================================
app.get('/api/admin/overview', requireAdmin, async (req, res) => {
  if (!isSupabaseConfigured() || req.adminAuth.mode !== 'supabase') {
    return res.json({ ok: true, mode: 'demo' });
  }
  try {
    const supabase = req.adminAuth.supabase;
    const [usersRes, adsRes, reportsRes, chats] = await Promise.all([
      supabase.from('profiles').select('*').order('created_at', { ascending: false }).limit(200),
      supabase.from('ads').select('*').order('created_at', { ascending: false }).limit(300),
      supabase.from('reports').select('*').order('created_at', { ascending: false }).limit(200),
      loadChatsForUser(supabase, req.adminAuth.user.id, true)
    ]);

    return res.json({
      ok: true,
      mode: 'supabase',
      users: (usersRes.data || []).map(mapProfileRow),
      ads: (adsRes.data || []).map(mapAdRow),
      reports: (reportsRes.data || []).map((r) => ({
        id: r.id,
        adId: r.ad_id,
        reason: r.reason,
        message: r.message,
        reporterName: r.reporter_name,
        createdAt: new Date(r.created_at).getTime(),
        resolved: Boolean(r.resolved)
      })),
      chats
    });
  } catch (error) {
    logDbError('admin.overview', error);
    return res.status(500).json({ ok: false, error: 'database_error' });
  }
});

app.patch('/api/admin/users/:id', requireAdmin, async (req, res) => {
  if (!isSupabaseConfigured() || req.adminAuth.mode !== 'supabase') {
    return res.json({ ok: true, mode: 'demo' });
  }
  const userId = String(req.params.id || '').trim();
  const updates = {};
  if (typeof req.body?.blocked === 'boolean') updates.blocked = req.body.blocked;
  if (req.body?.type === 'pro' || req.body?.type === 'particulier') updates.type = req.body.type;
  if (!Object.keys(updates).length) return res.status(400).json({ ok: false, error: 'no_updates' });

  try {
    const { data, error } = await req.adminAuth.supabase
      .from('profiles')
      .update(updates)
      .eq('id', userId)
      .select('*')
      .single();
    if (error) {
      logDbError('admin.users.update', error);
      return res.status(500).json({ ok: false, error: 'update_failed' });
    }
    return res.json({ ok: true, user: mapProfileRow(data) });
  } catch (error) {
    logDbError('admin.users.exception', error);
    return res.status(500).json({ ok: false, error: 'server_error' });
  }
});

app.delete('/api/admin/users/:id', requireAdmin, async (req, res) => {
  if (!isSupabaseConfigured() || req.adminAuth.mode !== 'supabase') {
    return res.json({ ok: true, mode: 'demo' });
  }
  const userId = String(req.params.id || '').trim();
  try {
    const { error } = await req.adminAuth.supabase.from('profiles').delete().eq('id', userId);
    if (error) {
      logDbError('admin.users.delete', error);
      return res.status(500).json({ ok: false, error: 'delete_failed' });
    }
    return res.json({ ok: true });
  } catch (error) {
    logDbError('admin.users.delete.exception', error);
    return res.status(500).json({ ok: false, error: 'server_error' });
  }
});

app.patch('/api/admin/reports/:id', requireAdmin, async (req, res) => {
  if (!isSupabaseConfigured() || req.adminAuth.mode !== 'supabase') {
    return res.json({ ok: true, mode: 'demo' });
  }
  const reportId = String(req.params.id || '').trim();
  try {
    const { error } = await req.adminAuth.supabase
      .from('reports')
      .update({ resolved: Boolean(req.body?.resolved ?? true) })
      .eq('id', reportId);
    if (error) {
      logDbError('admin.reports.update', error);
      return res.status(500).json({ ok: false, error: 'update_failed' });
    }
    return res.json({ ok: true });
  } catch (error) {
    logDbError('admin.reports.exception', error);
    return res.status(500).json({ ok: false, error: 'server_error' });
  }
});

// ============================================================================
// BANNERS API
// ============================================================================
app.get('/api/banners', async (req, res) => {
  if (isSupabaseConfigured()) {
    try {
      const supabase = getSupabaseClient(getBearerToken(req) || undefined);
      const { data, error } = await supabase.from('banners').select('*').order('sort_order', { ascending: true });
      if (error) {
        logDbError('banners.list', error);
        return res.json({ ok: true, banners: [] });
      }
      return res.json({ ok: true, banners: (data || []).map(mapBannerRow) });
    } catch {
      return res.json({ ok: true, banners: [] });
    }
  }
  return res.json({ ok: true, banners: customBanners });
});

app.post('/api/banners', requireAdmin, async (req, res) => {
  const b = req.body || {};
  if (isSupabaseConfigured() && req.adminAuth.mode === 'supabase') {
    const row = {
      id: b.id || 'b_' + crypto.randomUUID().replace(/-/g, ''),
      slot: ['gauche', 'droit', 'carrousel'].includes(b.slot) ? b.slot : 'carrousel',
      name: String(b.name || 'Partenaire').slice(0, 120),
      icon: String(b.icon || '✨').slice(0, 16),
      tagline: String(b.tagline || '').slice(0, 300),
      cta: String(b.cta || 'Découvrir').slice(0, 80),
      link: String(b.link || '').slice(0, 500),
      img: b.img || null,
      video: b.video || null,
      c1: String(b.c1 || '#1565C0').slice(0, 20),
      c2: String(b.c2 || '#0B7A44').slice(0, 20),
      bg_mode: b.bgMode === 'media' ? 'media' : 'gradient',
      sort_order: Number(b.order || 0),
      active: b.active !== false
    };
    const { error } = await req.adminAuth.supabase.from('banners').upsert(row);
    if (error) {
      logDbError('banners.upsert', error);
      return res.status(500).json({ ok: false, error: 'database_error' });
    }
    const { data } = await req.adminAuth.supabase.from('banners').select('*').order('sort_order', { ascending: true });
    return res.json({ ok: true, banners: (data || []).map(mapBannerRow) });
  }

  const banner = { id: b.id || 'b_' + crypto.randomUUID(), ...b, active: b.active !== false };
  customBanners.push(banner);
  return res.json({ ok: true, banners: customBanners, banner });
});

app.put('/api/banners', requireAdmin, async (req, res) => {
  const b = req.body || {};
  if (isSupabaseConfigured() && req.adminAuth.mode === 'supabase') {
    const sb = req.adminAuth.supabase;
    if (b.applyAllGradient) {
      const updateObj = b.onlyC1 ? { c1: b.c1 } : { c1: b.c1, c2: b.c2 };
      await sb.from('banners').update(updateObj).neq('id', '');
    } else if (b.applyAllMode && b.mode) {
      await sb.from('banners').update({ bg_mode: b.mode === 'media' ? 'media' : 'gradient' }).neq('id', '');
    } else if (b.id) {
      const updateObj = {};
      if (b.slot !== undefined) updateObj.slot = b.slot;
      if (b.name !== undefined) updateObj.name = b.name;
      if (b.icon !== undefined) updateObj.icon = b.icon;
      if (b.tagline !== undefined) updateObj.tagline = b.tagline;
      if (b.cta !== undefined) updateObj.cta = b.cta;
      if (b.link !== undefined) updateObj.link = b.link;
      if (b.img !== undefined) updateObj.img = b.img;
      if (b.video !== undefined) updateObj.video = b.video;
      if (b.c1 !== undefined) updateObj.c1 = b.c1;
      if (b.c2 !== undefined) updateObj.c2 = b.c2;
      if (b.bgMode !== undefined) updateObj.bg_mode = b.bgMode === 'media' ? 'media' : 'gradient';
      if (typeof b.active === 'boolean') updateObj.active = b.active;
      await sb.from('banners').update(updateObj).eq('id', b.id);
    } else {
      return res.status(400).json({ ok: false, error: 'missing_id' });
    }
    const { data } = await sb.from('banners').select('*').order('sort_order', { ascending: true });
    return res.json({ ok: true, banners: (data || []).map(mapBannerRow) });
  }

  if (b.applyAllGradient) {
    customBanners = customBanners.map((x) => ({ ...x, c1: b.c1 ?? x.c1, c2: b.onlyC1 ? x.c2 : (b.c2 ?? x.c2) }));
    return res.json({ ok: true, banners: customBanners });
  }
  if (b.applyAllMode && b.mode) {
    customBanners = customBanners.map((x) => ({ ...x, bgMode: b.mode }));
    return res.json({ ok: true, banners: customBanners });
  }
  if (!b.id) return res.status(400).json({ ok: false, error: 'missing_id' });
  customBanners = customBanners.map((x) => (x.id === b.id ? { ...x, ...b } : x));
  return res.json({ ok: true, banners: customBanners });
});

app.patch('/api/banners', requireAdmin, async (req, res) => {
  const order = Array.isArray(req.body?.order) ? req.body.order : null;
  if (isSupabaseConfigured() && req.adminAuth.mode === 'supabase') {
    const sb = req.adminAuth.supabase;
    if (order) {
      await Promise.all(order.map((id, idx) => sb.from('banners').update({ sort_order: idx }).eq('id', String(id))));
    }
    const { data } = await sb.from('banners').select('*').order('sort_order', { ascending: true });
    return res.json({ ok: true, banners: (data || []).map(mapBannerRow) });
  }
  if (order) {
    const byId = new Map(customBanners.map((b) => [b.id, b]));
    customBanners = [...order.map((id) => byId.get(id)).filter(Boolean), ...customBanners.filter((b) => !order.includes(b.id))];
  }
  return res.json({ ok: true, banners: customBanners });
});

app.delete('/api/banners', requireAdmin, async (req, res) => {
  const id = String(req.query.id || '');
  if (isSupabaseConfigured() && req.adminAuth.mode === 'supabase') {
    const sb = req.adminAuth.supabase;
    await sb.from('banners').delete().eq('id', id);
    const { data } = await sb.from('banners').select('*').order('sort_order', { ascending: true });
    return res.json({ ok: true, banners: (data || []).map(mapBannerRow) });
  }
  customBanners = customBanners.filter((b) => b.id !== id);
  return res.json({ ok: true, banners: customBanners });
});

// ============================================================================
// CREDIT PARTNERS API
// ============================================================================
app.get('/api/credit-partners', async (req, res) => {
  if (isSupabaseConfigured()) {
    try {
      const supabase = getSupabaseClient(getBearerToken(req) || undefined);
      const { data, error } = await supabase.from('credit_partners').select('*').order('sort_order', { ascending: true });
      if (error) {
        logDbError('credit_partners.list', error);
        return res.json({ ok: true, creditPartners: [] });
      }
      return res.json({ ok: true, creditPartners: (data || []).map(mapCreditPartnerRow) });
    } catch {
      return res.json({ ok: true, creditPartners: [] });
    }
  }
  return res.json({ ok: true, creditPartners: customCreditPartners });
});

app.post('/api/credit-partners', requireAdmin, async (req, res) => {
  const b = req.body || {};
  if (isSupabaseConfigured() && req.adminAuth.mode === 'supabase') {
    const row = {
      id: b.id || 'cp_' + crypto.randomUUID().replace(/-/g, ''),
      name: String(b.name || 'Partenaire').slice(0, 120),
      icon: String(b.icon || '🏦').slice(0, 16),
      img: b.img || null,
      tagline: String(b.tagline || '').slice(0, 300),
      rate: Number(b.rate ?? 7),
      min_amount: Math.max(0, Math.round(Number(b.minAmount ?? 100000))),
      max_amount: Math.max(0, Math.round(Number(b.maxAmount ?? 50000000))),
      max_months: Math.max(1, Math.round(Number(b.maxMonths ?? 84))),
      cta: String(b.cta || 'Demander un crédit').slice(0, 80),
      link: String(b.link || '').slice(0, 500),
      c1: String(b.c1 || '#1565C0').slice(0, 20),
      c2: String(b.c2 || '#0B7A44').slice(0, 20),
      sort_order: Number(b.order || 0),
      active: b.active !== false
    };
    const { error } = await req.adminAuth.supabase.from('credit_partners').upsert(row);
    if (error) {
      logDbError('credit_partners.upsert', error);
      return res.status(500).json({ ok: false, error: 'database_error' });
    }
    const { data } = await req.adminAuth.supabase.from('credit_partners').select('*').order('sort_order', { ascending: true });
    return res.json({ ok: true, creditPartners: (data || []).map(mapCreditPartnerRow) });
  }

  const partner = { id: b.id || 'cp_' + crypto.randomUUID(), ...b, active: b.active !== false };
  customCreditPartners.push(partner);
  return res.json({ ok: true, creditPartners: customCreditPartners, partner });
});

app.put('/api/credit-partners', requireAdmin, async (req, res) => {
  const b = req.body || {};
  if (!b.id) return res.status(400).json({ ok: false, error: 'missing_id' });
  if (isSupabaseConfigured() && req.adminAuth.mode === 'supabase') {
    const sb = req.adminAuth.supabase;
    const updateObj = {};
    if (b.name !== undefined) updateObj.name = b.name;
    if (b.icon !== undefined) updateObj.icon = b.icon;
    if (b.img !== undefined) updateObj.img = b.img;
    if (b.tagline !== undefined) updateObj.tagline = b.tagline;
    if (b.rate !== undefined) updateObj.rate = Number(b.rate);
    if (b.minAmount !== undefined) updateObj.min_amount = Math.round(Number(b.minAmount));
    if (b.maxAmount !== undefined) updateObj.max_amount = Math.round(Number(b.maxAmount));
    if (b.maxMonths !== undefined) updateObj.max_months = Math.round(Number(b.maxMonths));
    if (b.cta !== undefined) updateObj.cta = b.cta;
    if (b.link !== undefined) updateObj.link = b.link;
    if (b.c1 !== undefined) updateObj.c1 = b.c1;
    if (b.c2 !== undefined) updateObj.c2 = b.c2;
    if (typeof b.active === 'boolean') updateObj.active = b.active;
    await sb.from('credit_partners').update(updateObj).eq('id', b.id);
    const { data } = await sb.from('credit_partners').select('*').order('sort_order', { ascending: true });
    return res.json({ ok: true, creditPartners: (data || []).map(mapCreditPartnerRow) });
  }
  customCreditPartners = customCreditPartners.map((p) => (p.id === b.id ? { ...p, ...b } : p));
  return res.json({ ok: true, creditPartners: customCreditPartners });
});

app.patch('/api/credit-partners', requireAdmin, async (req, res) => {
  const order = Array.isArray(req.body?.order) ? req.body.order : null;
  if (isSupabaseConfigured() && req.adminAuth.mode === 'supabase') {
    const sb = req.adminAuth.supabase;
    if (order) {
      await Promise.all(order.map((id, idx) => sb.from('credit_partners').update({ sort_order: idx }).eq('id', String(id))));
    }
    const { data } = await sb.from('credit_partners').select('*').order('sort_order', { ascending: true });
    return res.json({ ok: true, creditPartners: (data || []).map(mapCreditPartnerRow) });
  }
  if (order) {
    const byId = new Map(customCreditPartners.map((p) => [p.id, p]));
    customCreditPartners = [...order.map((id) => byId.get(id)).filter(Boolean), ...customCreditPartners.filter((p) => !order.includes(p.id))];
  }
  return res.json({ ok: true, creditPartners: customCreditPartners });
});

app.delete('/api/credit-partners', requireAdmin, async (req, res) => {
  const id = String(req.query.id || '');
  if (isSupabaseConfigured() && req.adminAuth.mode === 'supabase') {
    const sb = req.adminAuth.supabase;
    await sb.from('credit_partners').delete().eq('id', id);
    const { data } = await sb.from('credit_partners').select('*').order('sort_order', { ascending: true });
    return res.json({ ok: true, creditPartners: (data || []).map(mapCreditPartnerRow) });
  }
  customCreditPartners = customCreditPartners.filter((p) => p.id !== id);
  return res.json({ ok: true, creditPartners: customCreditPartners });
});

// ============================================================================
// SITE SETTINGS API
// ============================================================================
app.get('/api/site-settings', async (_req, res) => {
  if (isSupabaseConfigured()) {
    try {
      const supabase = getSupabaseClient();
      const { data, error } = await supabase.from('site_settings').select('*').eq('id', 'default').maybeSingle();
      if (error) {
        logDbError('site_settings.get', error);
        return res.json({ ok: true, settings: null });
      }
      return res.json({ ok: true, settings: mapSiteSettingsRow(data) });
    } catch {
      return res.json({ ok: true, settings: null });
    }
  }
  return res.json({ ok: true, settings: customSiteSettings });
});

app.put('/api/site-settings', requireAdmin, async (req, res) => {
  const b = req.body || {};
  if (isSupabaseConfigured() && req.adminAuth.mode === 'supabase') {
    const updates = { id: 'default' };
    if (b.logoImg !== undefined) updates.logo_img = b.logoImg || null;
    if (b.logoName !== undefined) updates.logo_name = String(b.logoName || 'Airbubess').slice(0, 60);
    if (b.footerAbout !== undefined) updates.footer_about = String(b.footerAbout || '').slice(0, 600);
    if (b.footerContact !== undefined) updates.footer_contact = String(b.footerContact || '').slice(0, 400);
    if (b.copyright !== undefined) updates.copyright = String(b.copyright || '').slice(0, 200);
    if (b.social && typeof b.social === 'object') updates.social = b.social;
    if (b.videoBanner && typeof b.videoBanner === 'object') updates.video_banner = b.videoBanner;
    if (b.supportEmail !== undefined) updates.support_email = String(b.supportEmail || '').slice(0, 120);
    if (typeof b.allowProSignup === 'boolean') updates.allow_pro_signup = b.allowProSignup;
    if (typeof b.allowEmailLogin === 'boolean') updates.allow_email_login = b.allowEmailLogin;

    const { data, error } = await req.adminAuth.supabase
      .from('site_settings')
      .upsert(updates, { onConflict: 'id' })
      .select('*')
      .single();
    if (error) {
      logDbError('site_settings.upsert', error);
      return res.status(500).json({ ok: false, error: 'database_error' });
    }
    return res.json({ ok: true, settings: mapSiteSettingsRow(data) });
  }

  customSiteSettings = { ...(customSiteSettings || {}), ...b };
  return res.json({ ok: true, settings: customSiteSettings });
});

// ============================================================================
// VIDEO UPLOAD & ASSISTANT STUBS
// ============================================================================
app.post('/api/upload-video', requireAdmin, (_req, res) => {
  res.status(501).json({ ok: false, error: 'Utilisez une URL vidéo ou Supabase Storage.' });
});

app.delete('/api/upload-video', requireAdmin, (_req, res) => {
  res.status(501).json({ ok: false, error: 'Non pris en charge en mode serveur.' });
});

app.post('/api/assistant', (_req, res) => {
  res.json({
    ok: true,
    reply:
      "Le service d'assistance en ligne n'est pas configuré dans cet environnement. Vous pouvez parcourir les annonces, utiliser la recherche, les filtres et le dépôt d'annonce librement."
  });
});

// ============================================================================
// STATIC FILE ALLOWLIST
// ============================================================================
const PUBLIC_FILES = new Map([
  ['/', 'index.html'],
  ['/index.html', 'index.html'],
  ['/style.css', 'style.css'],
  ['/script.js', 'script.js'],
  ['/manifest.json', 'manifest.json'],
  ['/sw.js', 'sw.js'],
  ['/icon.svg', 'icon.svg'],
  ['/pwa-192x192.png', 'pwa-192x192.png'],
  ['/pwa-512x512.png', 'pwa-512x512.png'],
  ['/pwa-maskable-512x512.png', 'pwa-maskable-512x512.png'],
  ['/apple-touch-icon.png', 'apple-touch-icon.png'],
  ['/og-image.png', 'og-image.png'],
  ['/robots.txt', 'robots.txt'],
  ['/sitemap.xml', 'sitemap.xml']
]);

app.get('*', (req, res) => {
  if (req.path.startsWith('/api/')) {
    return res.status(404).json({ ok: false, error: 'not_found' });
  }
  const asset = PUBLIC_FILES.get(req.path);
  if (asset) {
    if (req.path === '/sw.js') {
      res.setHeader('Cache-Control', 'no-cache');
      res.setHeader('Service-Worker-Allowed', '/');
    } else if (req.path === '/manifest.json') {
      res.setHeader('Content-Type', 'application/manifest+json; charset=utf-8');
      res.setHeader('Cache-Control', 'public, max-age=3600');
    } else if (req.path === '/robots.txt') {
      res.setHeader('Content-Type', 'text/plain; charset=utf-8');
    } else if (req.path === '/sitemap.xml') {
      res.setHeader('Content-Type', 'application/xml; charset=utf-8');
    }
    return res.sendFile(path.join(__dirname, asset));
  }
  if (path.extname(req.path)) {
    return res.status(404).end();
  }
  return res.sendFile(path.join(__dirname, 'index.html'));
});

app.listen(PORT, HOST, () => {
  const status = isSupabaseConfigured() ? 'Supabase connecté' : 'mode démo (VITE_SUPABASE_URL / VITE_SUPABASE_ANON_KEY non définis)';
  console.log(`Airbubess server running on http://${HOST}:${PORT} (${status})`);
});
