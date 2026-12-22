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

function readExistingConfig(filePath) {
  try {
    if (!fs.existsSync(filePath)) return {};
    const raw = fs.readFileSync(filePath, 'utf8');
    const match = raw.match(/window\.__AIRBUBESS_CONFIG__\s*=\s*(\{[\s\S]*?\})\s*;/);
    if (!match) return {};
    const parsed = JSON.parse(match[1]);
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

const targetPath = path.join(rootDir, 'env-config.js');
const existing = readExistingConfig(targetPath);

const envSupabaseUrl = normalizePublicUrl(process.env.VITE_SUPABASE_URL);
const envSupabaseAnonKey = String(process.env.VITE_SUPABASE_ANON_KEY || '').trim();
const envGeminiApiKey = String(process.env.VITE_GEMINI_API_KEY || '').trim();

const config = {
  supabaseUrl: envSupabaseUrl || normalizePublicUrl(existing.supabaseUrl),
  supabaseAnonKey: envSupabaseAnonKey || String(existing.supabaseAnonKey || '').trim(),
  geminiApiKey: envGeminiApiKey || String(existing.geminiApiKey || '').trim()
};

const output = `// Fichier généré automatiquement au build (configuration navigateur).
window.__AIRBUBESS_CONFIG__ = ${JSON.stringify(config, null, 2)};
`;

fs.writeFileSync(targetPath, output, 'utf8');

const parts = [
  config.supabaseUrl && config.supabaseAnonKey ? 'Supabase OK' : 'Supabase non défini',
  config.geminiApiKey ? 'Gemini OK' : 'Gemini non défini'
];
console.log(`[build-config] ${parts.join(' · ')} -> env-config.js`);
