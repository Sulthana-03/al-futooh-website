/** Lists made while building the site, for PreloadSite. */
import { readdirSync } from 'node:fs';
import { join, sep } from 'node:path';
import sitemap from '@/app/sitemap';
import { site } from './content';

export const everyPage = () => sitemap().map((entry) => entry.url.slice(site.url.length) || '/');

export const everyPicture = () =>
  readdirSync(join(process.cwd(), 'public', 'images'), { recursive: true, encoding: 'utf8' })
    .filter((file) => /\.(webp|svg)$/.test(file))
    .map((file) => `/images/${file.split(sep).join('/')}`);
