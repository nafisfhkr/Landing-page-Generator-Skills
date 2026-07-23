import { MetadataRoute } from 'next';
import { getConfig } from '@/lib/getConfig';

export default function robots(): MetadataRoute.Robots {
  const config = getConfig();
  const baseUrl = config?.seo?.canonical_url || 'https://domain-anda.com';
  
  // Check if AI configured it as noindex
  const isNoIndex = config?.seo?.robots?.includes('noindex');

  if (isNoIndex) {
    return {
      rules: {
        userAgent: '*',
        disallow: '/',
      },
    };
  }

  return {
    rules: {
      userAgent: '*',
      allow: '/',
    },
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
