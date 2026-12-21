import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');

function normalizePublicUrl(value) {
  const trimmed = String(value || '').trim().replace(/\/+$/, '');
  return /^https?:\/\//i.test(trimmed) ? trimmed : '';
}

function normalizeEmail(value) {
  const trimmed = String(value || '').trim().toLowerCase();
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed) ? trimmed : '';
}

const config = {
  supabaseUrl: normalizePublicUrl(process.env.VITE_SUPABASE_URL),
  supabaseAnonKey: String(process.env.VITE_SUPABASE_ANON_KEY || '').trim(),
  adminEmail: normalizeEmail(process.env.VITE_ADMIN_EMAIL)
};

const output = `// Fichier généré automatiquement au build (uniquement clés publiques navigateur).
window.__AIRBUBESS_CONFIG__ = ${JSON.stringify(config, null, 2)};
`;

const targetPath = path.join(rootDir, 'env-config.js');
fs.writeFileSync(targetPath, output, 'utf8');

const status = config.supabaseUrl && config.supabaseAnonKey
  ? 'Supabase client config generated'
  : 'Placeholder config generated (VITE_SUPABASE_URL / VITE_SUPABASE_ANON_KEY not set)';
console.log(`[build-config] ${status} -> env-config.js`);
