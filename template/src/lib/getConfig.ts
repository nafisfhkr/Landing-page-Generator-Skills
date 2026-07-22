import fs from 'fs';
import path from 'path';
import type { LandingPageConfig } from '@/types/config';

export function getConfig(): LandingPageConfig | null {
  try {
    const configPath = path.join(process.cwd(), 'config', 'config.json');
    if (!fs.existsSync(configPath)) {
      return null;
    }
    const rawData = fs.readFileSync(configPath, 'utf-8');
    return JSON.parse(rawData) as LandingPageConfig;
  } catch (error) {
    console.error('Error loading config.json:', error);
    return null;
  }
}
