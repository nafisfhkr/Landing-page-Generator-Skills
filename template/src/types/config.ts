export interface SeoConfig {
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
}

export interface ThemeConfig {
  logo_url?: string;
  logo_icon?: string;
  primary_color?: string;
  secondary_color?: string;
  font_family?: string;
  button_style?: string;
}

export interface StatItem {
  icon: string;
  value: string;
  label: string;
}

export interface HeroConfig {
  layout_variant?: string;
  headline: string;
  subheadline: string;
  cta_text: string;
  cta_link?: string;
  image_url?: string;
  stats?: StatItem[];
}

export interface PASConfig {
  layout_variant?: string;
  section_title?: string;
  section_subtitle?: string;
  image_url?: string;
  image_urls?: string[];
  image_position?: 'left' | 'right';
  problem: string;
  agitation: string;
  solution: string;
}

export interface GridLayananItem {
  icon: string;
  title: string;
  description: string;
}

export interface GridLayananConfig {
  layout_variant?: string;
  section_title?: string;
  section_subtitle?: string;
  items: GridLayananItem[];
}

export interface WhyUsConfig {
  section_title?: string;
  section_subtitle?: string;
  list_style?: string;
  image_url?: string;
  image_urls?: string[];
  image_position?: 'left' | 'right';
  items: string[];
}

export interface PortfolioItem {
  image_url: string;
  project_name: string;
}

export interface PortfolioConfig {
  section_title?: string;
  section_subtitle?: string;
  items: PortfolioItem[];
}

export interface TestimonialItem {
  name: string;
  avatar_url?: string;
  feedback: string;
}

export interface TestimonialConfig {
  section_title?: string;
  section_subtitle?: string;
  items: TestimonialItem[];
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface FAQConfig {
  section_title?: string;
  section_subtitle?: string;
  icon_style?: string;
  items: FAQItem[];
}

export interface FinalCTAConfig {
  headline: string;
  cta_text: string;
  cta_link?: string;
  image_url?: string;
  image_position?: 'left' | 'right';
}

export interface FooterConfig {
  copyright: string;
}

export interface SectionsConfig {
  hero: HeroConfig;
  pas: PASConfig;
  grid_layanan: GridLayananConfig;
  why_us: WhyUsConfig;
  portfolio?: PortfolioConfig;
  testimonial: TestimonialConfig;
  faq: FAQConfig;
  final_cta: FinalCTAConfig;
  footer: FooterConfig;
}

export interface LandingPageConfig {
  brand: string;
  tagline: string;
  seo: SeoConfig;
  theme: ThemeConfig;
  sections: SectionsConfig;
}
