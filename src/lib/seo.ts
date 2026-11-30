import type { Metadata } from 'next';

export const SITE_URL = 'https://www.minis-kitchen.com';
export const SITE_NAME = "Mini's Kitchen";

export const DEFAULT_OG_IMAGE = {
  url: '/images/logo.jpg',
  width: 800,
  height: 800,
  alt: "Mini's Kitchen Logo",
};

interface PageMetadataOptions {
  title: string;
  description: string;
  path: string;
  ogTitle?: string;
  ogDescription?: string;
}

/**
 * Builds consistent page metadata with canonical and Open Graph URLs resolved
 * against `metadataBase` (`SITE_URL`).
 */
export function createPageMetadata({
  title,
  description,
  path,
  ogTitle,
  ogDescription,
}: PageMetadataOptions): Metadata {
  return {
    title,
    description,
    alternates: {
      canonical: path,
    },
    openGraph: {
      title: ogTitle ?? title,
      description: ogDescription ?? description,
      url: path,
      siteName: SITE_NAME,
      images: [DEFAULT_OG_IMAGE],
      locale: 'en_US',
      type: 'website',
    },
  };
}
