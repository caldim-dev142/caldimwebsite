import { MetadataRoute } from 'next';
import productsData from '@/data/products.json';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://caldimproducts.com';

  const staticRoutes = [
    '',
    '/about',
    '/services',
    '/products',
    '/contact',
    '/industries',
    '/privacy',
    '/terms',
  ];

  const productRoutes = productsData.map((p) => `/products/${p.id}`);
  const routes = Array.from(new Set([...staticRoutes, ...productRoutes]));

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: 'weekly',
    priority: route === '' ? 1.0 : route.startsWith('/products/') ? 0.9 : 0.8,
  }));
}
