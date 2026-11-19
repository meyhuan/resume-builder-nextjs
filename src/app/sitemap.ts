import type { MetadataRoute } from 'next';
import { getPublishedArticles } from '@/lib/articles/article-repository';

import { getAllResumeExamples } from '@/lib/examples/resume-examples';
import { aeoPages } from '@/lib/seo/aeo-pages';
import { templateRoleData } from '@/lib/templates/template-role-data';
import { pluginPath } from '@/lib/seo/resume-plugin';

export const revalidate = 60;

const SITE_URL = 'https://aijianli.cn';
const STATIC_ROUTES: ReadonlyArray<{
  path: string;
  lastModified?: string;
  changeFrequency: MetadataRoute.Sitemap[number]['changeFrequency'];
  priority: number;
}> = [
  { path: '', changeFrequency: 'weekly', priority: 1.0 },
  { path: '/about', changeFrequency: 'monthly', priority: 0.5 },
  { path: '/ai', changeFrequency: 'weekly', priority: 0.9 },
  { path: '/articles', changeFrequency: 'weekly', priority: 0.8 },
  { path: '/examples', changeFrequency: 'weekly', priority: 0.8 },
  { path: '/import', changeFrequency: 'monthly', priority: 0.8 },
  { path: '/templates', changeFrequency: 'weekly', priority: 0.8 },
  { path: '/tools/jd-resume-match', changeFrequency: 'weekly', priority: 0.85 },
  { path: '/interview-prep', changeFrequency: 'weekly', priority: 0.85 },
  { path: '/extension', changeFrequency: 'weekly', priority: 0.85 },
  { path: pluginPath, lastModified: '2026-11-19', changeFrequency: 'monthly', priority: 0.8 },
  { path: '/pricing', changeFrequency: 'monthly', priority: 0.8 },
];

function createAbsoluteUrl(path: string): string {
  return path ? `${SITE_URL}${path}` : SITE_URL;
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const allArticles = await getPublishedArticles();
  const allExamples = getAllResumeExamples();
  const allTemplateRoles = templateRoleData.getAllTemplateRoles();
  const allTemplateCategories = templateRoleData.getAllTemplateRoleCategories();
  const allTemplateIndustries = templateRoleData.getAllTemplateRoleIndustries();
  const latestArticleDate: Date = allArticles.reduce(
    (latest: Date, article) => {
      const articleDate: Date = new Date(article.updatedAt || article.createdAt);
      return articleDate.getTime() > latest.getTime() ? articleDate : latest;
    },
    new Date(0),
  );
  const staticPages: MetadataRoute.Sitemap = STATIC_ROUTES.map((route) => ({
    url: createAbsoluteUrl(route.path),
    lastModified: route.path === '/articles' && allArticles.length ? latestArticleDate : route.lastModified,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));

  const articlePages: MetadataRoute.Sitemap = allArticles.map((article) => ({
    url: createAbsoluteUrl(`/articles/${encodeURIComponent(article.slug)}`),
    lastModified: new Date(article.updatedAt || article.createdAt),
    changeFrequency: 'monthly',
    priority: 0.7,
  }));
  const aeoContentPages: MetadataRoute.Sitemap = aeoPages.map((page) => ({
    url: createAbsoluteUrl(page.path),
    lastModified: new Date(page.updatedAt),
    changeFrequency: 'monthly',
    priority: 0.86,
  }));
  const examplePages: MetadataRoute.Sitemap = allExamples.map((example) => ({
    url: createAbsoluteUrl(`/examples/${encodeURIComponent(example.slug)}`),
    lastModified: new Date(example.updatedAt),
    changeFrequency: 'monthly',
    priority: 0.74,
  }));
  const templatePages: MetadataRoute.Sitemap = allTemplateRoles.map((role) => ({
    url: createAbsoluteUrl(`/templates/${encodeURIComponent(role.slug)}`),
    changeFrequency: 'weekly',
    priority: 0.75,
  }));
  const templateCategoryPages: MetadataRoute.Sitemap = allTemplateCategories.map((categoryGroup) => ({
    url: createAbsoluteUrl(`/templates/category/${encodeURIComponent(categoryGroup.slug)}`),
    changeFrequency: 'weekly',
    priority: 0.72,
  }));
  const templateIndustryPages: MetadataRoute.Sitemap = allTemplateIndustries.map((industryGroup) => ({
    url: createAbsoluteUrl(`/templates/industry/${encodeURIComponent(industryGroup.slug)}`),
    changeFrequency: 'weekly',
    priority: 0.71,
  }));

  return [...staticPages, ...aeoContentPages, ...articlePages, ...examplePages, ...templateCategoryPages, ...templateIndustryPages, ...templatePages];
}
