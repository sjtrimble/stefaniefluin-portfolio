# Documentation

Welcome to the portfolio documentation! 📚


This folder contains comprehensive guides and architectural documentation for the Stefanie Fluin portfolio project.

## 📖 Guides

### 1. **[AI & Chatbot Optimization](./AI_CHATBOT_OPTIMIZATION.md)**
Complete guide to optimizing the site for AI crawlers, search engines, and chatbots.

**Topics:**
- Enhanced meta tags (OpenGraph, Twitter Cards)
- robots.txt configuration
- XML sitemap setup
- Schema.org structured data (JSON-LD)
- Dynamic meta tags per page
- Best practices for AI crawling

**Who benefits:**
- ChatGPT, Claude, and other LLMs
- Google, Bing, DuckDuckGo
- Social media platforms
- Knowledge graph systems

**Start here if:** You want to understand how to optimize for search engines and AI systems.

---

### 2. **[Reusable Meta Tags Patterns](./REUSABLE_META_TAGS_PATTERNS.md)**
Architectural patterns and implementation approaches for managing meta tags cleanly and reusably.

**Topics:**
- Route-Based Metadata (recommended) ✅
- Base Component Class approach
- Directive-Based approach
- Comparison of all 3 approaches
- When to use each pattern
- Best practices and examples

**Code patterns covered:**
- How RouteMetadataService works
- Adding meta tags to routes
- Creating pure components
- Handling dynamic pages

**Start here if:** You want to understand the architecture and add new pages to the portfolio.

---

## 🎯 Quick Reference

### For Adding New Pages
See: [Reusable Meta Tags Patterns](./REUSABLE_META_TAGS_PATTERNS.md) → "Adding New Pages"

**TL;DR:**
1. Add route with metadata in `app.routes.ts`
2. Create component (no metadata logic needed!)
3. Build template

### For SEO & AI Optimization
See: [AI & Chatbot Optimization](./AI_CHATBOT_OPTIMIZATION.md)

**Key files:**
- `public/robots.txt` - Crawler directives
- `public/sitemap.xml` - URL index
- `src/index.html` - Base meta tags
- `src/app/app.routes.ts` - Page metadata

### For Understanding the Architecture
See: [Reusable Meta Tags Patterns](./REUSABLE_META_TAGS_PATTERNS.md) → "Implementation Comparison"

**Key services:**
- `MetaTagsService` - Updates meta tags in <head>
- `RouteMetadataService` - Listens to routes, auto-updates

---

## 🚀 Getting Started

### New Developer?
1. Read: [Reusable Meta Tags Patterns](./REUSABLE_META_TAGS_PATTERNS.md) for architecture
2. Check: Root `README.md` for project structure
3. Code: Add a new page following the route-based pattern

### Optimizing for Search/AI?
1. Read: [AI & Chatbot Optimization](./AI_CHATBOT_OPTIMIZATION.md)
2. Verify: robots.txt and sitemap.xml are deployed
3. Submit: Sitemap to Google Search Console
4. Monitor: Search Console for indexing status

### Maintaining the Site?
1. Update metadata in `app.routes.ts`
2. Keep content in component templates updated
3. Update case studies in `case-studies.data.ts`
4. Redeploy when changes are complete

### Keeping SEO Files Up to Date
Run these commands whenever routes or case-study slugs change:

1. `npm run seo:generate` - Regenerates `public/sitemap.xml` from route paths + case-study slugs
2. `npm run seo:check` - Fails if `sitemap.xml`/`robots.txt` are out of date
3. `npm run check` - Regenerates SEO files (auto-fix) and runs a production build before commit/deploy

---

## 📋 Documentation Structure

```
docs/
├── README.md                           # This file - Start here!
├── AI_CHATBOT_OPTIMIZATION.md          # SEO & AI guide
└── REUSABLE_META_TAGS_PATTERNS.md      # Architecture guide
```

---

## 🔗 Important Files (In Main Repo)

**Configuration:**
- `src/app/app.routes.ts` - Route definitions with metadata
- `src/index.html` - Base HTML and meta tags
- `public/robots.txt` - Crawler directives
- `public/sitemap.xml` - URL index

**Services:**
- `src/app/shared/meta-tags.service.ts` - Meta tag utilities
- `src/app/shared/route-metadata.service.ts` - Auto-update service

**Components:**
- `src/app/pages/` - All page components
- `src/app/data/case-studies.data.ts` - Case study content

---

## ✅ Checklist for New Developers

- [ ] Read [Reusable Meta Tags Patterns](./REUSABLE_META_TAGS_PATTERNS.md)
- [ ] Understand route-based metadata pattern
- [ ] Review `app.routes.ts` to see it in action
- [ ] Check RouteMetadataService to understand auto-updates
- [ ] Review a page component to see the pattern

---

## ❓ Common Questions

**Q: How do I add a new page?**
A: Follow the route-based pattern in [Reusable Meta Tags Patterns](./REUSABLE_META_TAGS_PATTERNS.md) → "Adding New Static Pages"

**Q: How do I add custom meta tags?**
A: Use the `data` property in route definitions (see `app.routes.ts`)

**Q: How does meta tag updating work?**
A: RouteMetadataService listens to router events and automatically updates the HTML <head>

**Q: What about dynamic pages (like case studies)?**
A: They handle their own metadata updates using Angular's effect() and computed() (see case-study-page.component.ts)

**Q: How do I test my meta tags?**
A: Use https://opengraph.io/ for social tags and https://schema.org/validator/ for JSON-LD

---

## 📞 Support

For questions about the documentation:
1. Check the relevant guide
2. Review the code examples
3. Look at implemented examples in the codebase

---

**Last Updated:** December 2026  
**Version:** 1.0  
**Status:** ✅ Production Ready
