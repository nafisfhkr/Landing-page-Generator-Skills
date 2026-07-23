import { MetadataRoute } from 'next';
import { getConfig } from '@/lib/getConfig';

export default function sitemap(): MetadataRoute.Sitemap {
  const config = getConfig();
  const baseUrl = config?.seo?.canonical_url || 'https://domain-anda.com';

  return [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 1.0,
    }
  ];
}
