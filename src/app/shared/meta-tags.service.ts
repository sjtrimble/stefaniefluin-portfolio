import { Injectable, inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';

export interface PageMetadata {
  title: string;
  description: string;
  url: string;
  image?: string;
  imageAlt?: string;
  type?: string;
}

@Injectable({
  providedIn: 'root'
})
export class MetaTagsService {
  private meta = inject(Meta);
  private title = inject(Title);
  private baseUrl = 'https://stefaniefluin.com';

  updateMetaTags(metadata: PageMetadata): void {
    // Update title
    this.title.setTitle(metadata.title);

    // Update meta description
    this.meta.updateTag({
      name: 'description',
      content: metadata.description
    });

    // Update OpenGraph tags
    this.meta.updateTag({
      property: 'og:title',
      content: metadata.title
    });

    this.meta.updateTag({
      property: 'og:description',
      content: metadata.description
    });

    this.meta.updateTag({
      property: 'og:url',
      content: metadata.url
    });

    if (metadata.type) {
      this.meta.updateTag({
        property: 'og:type',
        content: metadata.type
      });
    }

    if (metadata.image) {
      this.meta.updateTag({
        property: 'og:image',
        content: metadata.image
      });
      
      if (metadata.imageAlt) {
        this.meta.updateTag({
          property: 'og:image:alt',
          content: metadata.imageAlt
        });
      }
    }

    // Update Twitter Card tags
    this.meta.updateTag({
      name: 'twitter:title',
      content: metadata.title
    });

    this.meta.updateTag({
      name: 'twitter:description',
      content: metadata.description
    });

    if (metadata.image) {
      this.meta.updateTag({
        name: 'twitter:image',
        content: metadata.image
      });
    }

    // Update canonical URL
    this.meta.updateTag({
      rel: 'canonical',
      href: metadata.url
    });
  }

  addJsonLd(schema: Record<string, unknown>): void {
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.textContent = JSON.stringify(schema);
    document.head.appendChild(script);
  }

  getFullUrl(path: string): string {
    return this.baseUrl + (path.startsWith('/') ? path : '/' + path);
  }

  getImageUrl(imagePath: string): string {
    return this.getFullUrl('/assets/images/' + (imagePath.startsWith('/') ? imagePath.slice(1) : imagePath));
  }
}
