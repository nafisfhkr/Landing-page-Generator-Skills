import fs from 'fs';
import path from 'path';

export interface LandingPageConfig {
  brand: string;
  tagline: string;
  seo: {
    slug: string;
    meta_title: string;
    meta_description: string;
    keywords?: string;
    author?: string;
    robots?: string;
    canonical_url?: string;
    og_image?: string;
    og_type?: string;
    twitter_card?: string;
    json_ld_schema_type?: string;
  };
  theme: {
    logo_url?: string;
    logo_icon?: string;
    primary_color?: string;
    secondary_color?: string;
    font_family?: string;
    button_style?: string;
  };
  sections: {
    hero: {
      layout_variant?: string;
      headline: string;
      subheadline: string;
      cta_text: string;
      image_url?: string;
      stats?: Array<{ icon: string; value: string; label: string }>;
    };
    pas: {
      layout_variant?: string;
      section_title?: string;
      section_subtitle?: string;
      image_url?: string;
      image_urls?: string[];
      image_position?: 'left' | 'right';
      problem: string;
      agitation: string;
      solution: string;
    };
    grid_layanan: {
      layout_variant?: string;
      section_title?: string;
      section_subtitle?: string;
      items: Array<{ icon: string; title: string; description: string }>;
    };
    why_us: {
      section_title?: string;
      section_subtitle?: string;
      list_style?: string;
      image_url?: string;
      image_urls?: string[];
      image_position?: 'left' | 'right';
      items: string[];
    };
    testimonial: {
      section_title?: string;
      section_subtitle?: string;
      items: Array<{ name: string; avatar_url?: string; feedback: string }>;
    };
    portfolio?: {
      section_title?: string;
      section_subtitle?: string;
      items: Array<{ image_url: string; project_name: string }>;
    };
    faq: {
      section_title?: string;
      section_subtitle?: string;
      icon_style?: string;
      items: Array<{ question: string; answer: string }>;
    };
    final_cta: {
      headline: string;
      cta_text: string;
      image_url?: string;
      image_position?: 'left' | 'right';
    };
    footer: {
      trust_badge?: string;
      copyright: string;
    };
  };
}

export function getConfig(): LandingPageConfig | null {
  try {
    const configPath = path.join(process.cwd(), 'data', 'config.json');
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
