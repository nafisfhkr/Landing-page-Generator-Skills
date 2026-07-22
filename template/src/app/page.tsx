import { Metadata } from 'next';
import { getConfig } from '@/lib/getConfig';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { P1_Hero } from '@/components/sections/P1_Hero';
import { P2_PAS } from '@/components/sections/P2_PAS';
import { P3_GridLayanan } from '@/components/sections/P3_GridLayanan';
import { P4_WhyUs } from '@/components/sections/P4_WhyUs';
import { P5_Portfolio } from '@/components/sections/P5_Portfolio';
import { P6_Testimonial } from '@/components/sections/P6_Testimonial';
import { P7_FAQ } from '@/components/sections/P7_FAQ';
import { P8_FinalCTA } from '@/components/sections/P8_FinalCTA';

export async function generateMetadata(): Promise<Metadata> {
  const config = getConfig();

  if (!config) {
    return {
      title: 'Landing Page Generator',
      description: 'Generate vertikal landing page modern',
    };
  }

  return {
    title: config.seo.meta_title || config.brand,
    description: config.seo.meta_description || config.tagline,
    keywords: config.seo.keywords,
    authors: [{ name: config.seo.author || config.brand }],
    robots: config.seo.robots || 'index, follow',
    alternates: {
      canonical: config.seo.canonical_url,
    },
    openGraph: {
      title: config.seo.meta_title || config.brand,
      description: config.seo.meta_description || config.tagline,
      images: config.seo.og_image ? [{ url: config.seo.og_image }] : [],
      type: 'website',
      url: config.seo.canonical_url,
    },
    twitter: {
      card: 'summary_large_image',
      title: config.seo.meta_title || config.brand,
      description: config.seo.meta_description || config.tagline,
      images: config.seo.og_image ? [config.seo.og_image] : [],
    },
  };
}

export default function Home() {
  const config = getConfig();

  if (!config) {
    return (
      <main className="container" style={{ padding: '4rem 1rem', textAlign: 'center' }}>
        <h1>Landing Page Template</h1>
        <p>File <code>config/config.json</code> belum ditemukan. Silakan jalankan AI Generator untuk membuat konfigurasi bisnis Anda.</p>
      </main>
    );
  }

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': config.seo.json_ld_schema_type || 'LocalBusiness',
    name: config.brand,
    description: config.tagline,
    url: config.seo.canonical_url,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Navbar
        brand={config.brand}
        logoUrl={config.theme.logo_url}
        logoIcon={config.theme.logo_icon}
      />
      <main id="main-content">
        <P1_Hero data={config.sections.hero} />
        <P2_PAS data={config.sections.pas} />
        <P3_GridLayanan data={config.sections.grid_layanan} />
        <P4_WhyUs data={config.sections.why_us} />
        {config.sections.portfolio && <P5_Portfolio data={config.sections.portfolio} />}
        <P6_Testimonial data={config.sections.testimonial} />
        <P7_FAQ data={config.sections.faq} />
        <P8_FinalCTA data={config.sections.final_cta} />
      </main>
      <Footer
        trustBadge={config.sections.footer.trust_badge}
        copyright={config.sections.footer.copyright}
      />
    </>
  );
}
