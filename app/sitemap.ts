import type { MetadataRoute } from 'next';
import { PERSONAL_INFO } from '@/lib/data';

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: PERSONAL_INFO.siteUrl, changeFrequency: 'monthly', priority: 1 }];
}
