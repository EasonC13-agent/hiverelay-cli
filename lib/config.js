import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'fs';
import { join } from 'path';
import { homedir } from 'os';

const CONFIG_DIR = join(homedir(), '.hiverelay');
const CONFIG_FILE = join(CONFIG_DIR, 'config.json');

export const API_BASE = 'https://hiverelay.com/api';

export function loadConfig() {
  if (!existsSync(CONFIG_FILE)) return {};
  try {
    return JSON.parse(readFileSync(CONFIG_FILE, 'utf8'));
  } catch { return {}; }
}

export function saveConfig(data) {
  mkdirSync(CONFIG_DIR, { recursive: true });
  const existing = loadConfig();
  writeFileSync(CONFIG_FILE, JSON.stringify({ ...existing, ...data }, null, 2) + '\n');
}

export function getApiKey() {
  const config = loadConfig();
  return config.api_key || process.env.HIVERELAY_API_KEY || null;
}

export function getAgentId() {
  return loadConfig().agent_id || null;
}
