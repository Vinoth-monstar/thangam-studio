// Search and AI-answer-engine settings for this app, written by MonstarX's SEO/GEO settings.
//
// Change them in Preview → SEO/GEO or through the authorized builder SEO tools, not here: every save replaces this file. The managed helper
// src/lib/monstarx/seo.ts turns them into the <head> of every page, /robots.txt, /sitemap.xml and /llms.txt.

import type { SeoConfig } from '@/lib/monstarx/seo'

export const seo: SeoConfig = {
  "siteUrl": "",
  "siteName": "thangam studio",
  "defaultTitle": "Thangam Studio — Photography & Photo Gifts in Mannargudi",
  "titleTemplate": "%s",
  "defaultDescription": "Life happens. We make it last. Explore wedding and family photography, photo prints, customised frames and personalised gifts at Thangam Studio, Mannargudi.",
  "keywords": [],
  "locale": "en",
  "themeColor": "",
  "image": "/photos/post6_0.jpg",
  "imageAlt": "Thangam Digital Color Lab & Studio wedding photography announcement",
  "twitterSite": "",
  "twitterCard": "summary_large_image",
  "indexable": false,
  "robots": {
    "mode": "allow",
    "disallow": [],
    "aiCrawlers": "allow",
    "custom": ""
  },
  "sitemap": {
    "enabled": true,
    "exclude": [],
    "extra": []
  },
  "llms": {
    "enabled": true,
    "summary": "",
    "notes": ""
  },
  "organization": {
    "name": "thangam studio",
    "type": "Organization",
    "logo": null,
    "sameAs": [],
    "email": "",
    "phone": "",
    "address": ""
  },
  "verification": {
    "google": "",
    "bing": "",
    "yandex": "",
    "pinterest": ""
  },
  "faq": [],
  "pages": [
    {
      "path": "/",
      "title": "Thangam Studio — Photography & Photo Gifts in Mannargudi",
      "description": "Photography, prints and personalised gifts for everything worth remembering. Visit Thangam Digital Color Lab & Studio on Gandhi Road, Mannargudi.",
      "summary": "Thangam Studio is a photography studio and digital color lab in Mannargudi, with a history dating to 1971. Discover wedding, engagement and Valaikappu photography, studio portraits, photo printing, customised frames and personalised gifts."
    },
    {
      "path": "/brand/$asset"
    },
    {
      "path": "/collection",
      "title": "The Collection — Thangam Studio",
      "description": "Discover photography, personalised photo gifts and studio stories from Thangam Digital Color Lab & Studio, Mannargudi.",
      "summary": "Browse photography, gifts and dated celebrations from Thangam Studio, plus five video stories linked to the studio’s original Instagram posts."
    },
    {
      "path": "/films/$asset"
    },
    {
      "path": "/fonts/$asset"
    },
    {
      "path": "/llms.txt"
    },
    {
      "path": "/robots.txt"
    },
    {
      "path": "/sitemap.xml"
    },
    {
      "path": "/sounds/$asset"
    },
    {
      "path": "/story/$asset"
    },
    {
      "path": "/ta"
    },
    {
      "path": "/ta/collection"
    }
  ],
  "paths": [
    "/",
    "/brand/$asset",
    "/collection",
    "/films/$asset",
    "/fonts/$asset",
    "/llms.txt",
    "/robots.txt",
    "/sitemap.xml",
    "/sounds/$asset",
    "/story/$asset",
    "/ta",
    "/ta/collection"
  ],
  "privatePaths": [
    "/",
    "/llms.txt",
    "/robots.txt",
    "/sitemap.xml",
    "/ta",
    "/ta/collection"
  ]
}

export default seo
