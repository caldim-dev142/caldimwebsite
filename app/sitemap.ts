import { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://caldimproducts.com';

  const routes = [
    '',
    '/about',
    '/services',
    '/products',
    '/contact',
    '/industries',
    '/privacy',
    '/terms',
    '/products/calsteel',
    '/products/calrims',
    '/products/caltims',
    '/products/calems',
    '/products/calbuy',
    '/products/warehouse-management',
    '/products/asset-management',
    '/products/calmisc',
    '/products/calcart',
    '/products/project-management',
    '/products/ai-beauty',
    '/products/calprojects',
    '/products/interior-management',
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: 'weekly',
    priority: route === '' ? 1.0 : 0.8,
  }));
}
