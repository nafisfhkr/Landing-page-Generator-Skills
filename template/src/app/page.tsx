import { Metadata } from 'next';
import { getConfig } from '@/lib/getConfig';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { Hero } from '@/components/sections/Hero';
import { PAS } from '@/components/sections/PAS';
import { GridLayanan } from '@/components/sections/GridLayanan';
import { WhyUs } from '@/components/sections/WhyUs';
import { Portfolio } from '@/components/sections/Portfolio';
import { Testimonial } from '@/components/sections/Testimonial';
import { FAQ } from '@/components/sections/FAQ';
import { FinalCTA } from '@/components/sections/FinalCTA';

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
        <p>File <code>data/config.json</code> belum ditemukan. Silakan jalankan AI Generator untuk membuat konfigurasi bisnis Anda.</p>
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
        <Hero data={config.sections.hero} />
        <PAS data={config.sections.pas} />
        <GridLayanan data={config.sections.grid_layanan} />
        <WhyUs data={config.sections.why_us} />
        {config.sections.portfolio && <Portfolio data={config.sections.portfolio} />}
        <Testimonial data={config.sections.testimonial} />
        <FAQ data={config.sections.faq} />
        <FinalCTA data={config.sections.final_cta} />
      </main>
      <Footer
        trustBadge={config.sections.footer.trust_badge}
        copyright={config.sections.footer.copyright}
      />
    </>
  );
}
