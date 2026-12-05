import { Injectable, inject } from '@angular/core';
import { Router, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs';
import { MetaTagsService, PageMetadata } from './meta-tags.service';

export interface RouteMetadata extends Partial<PageMetadata> {
  schema?: Record<string, unknown>;
}

@Injectable({
  providedIn: 'root'
})
export class RouteMetadataService {
  private router = inject(Router);
  private metaTags = inject(MetaTagsService);

  constructor() {
    this.initializeRouteMetadata();
  }

  private initializeRouteMetadata(): void {
    this.router.events
      .pipe(filter((event) => event instanceof NavigationEnd))
      .subscribe(() => {
        const route = this.router.routerState.root.firstChild;
        if (route?.data) {
          const metadata = route.data as RouteMetadata;
          if (metadata.title) {
            this.metaTags.updateMetaTags(metadata as PageMetadata);
          }
          if (metadata.schema) {
            this.metaTags.addJsonLd(metadata.schema);
          }
        }
      });
  }
}
