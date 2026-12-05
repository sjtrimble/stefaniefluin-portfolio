import { Component, computed, inject, OnInit, effect } from '@angular/core';
import { ActivatedRoute, Router, NavigationEnd, RouterLink } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { filter } from 'rxjs';
import { CASE_STUDIES } from '../../data/case-studies.data';
import { MetaTagsService } from '../../shared/meta-tags.service';
import { CaseStudyHeroSectionComponent } from '../../components/case-study-hero-section/case-study-hero-section.component';
import { CaseStudyImageSectionComponent } from '../../components/case-study-image-section/case-study-image-section.component';
import { CaseStudyMetricsSectionComponent } from '../../components/case-study-metrics-section/case-study-metrics-section.component';
import { CaseStudyRichTextSectionComponent } from '../../components/case-study-rich-text-section/case-study-rich-text-section.component';

@Component({
  selector: 'app-case-study-page',
  standalone: true,
  imports: [
    RouterLink,
    CaseStudyHeroSectionComponent,
    CaseStudyRichTextSectionComponent,
    CaseStudyMetricsSectionComponent,
    CaseStudyImageSectionComponent
  ],
  templateUrl: './case-study-page.component.html'
})
export class CaseStudyPageComponent implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly metaTags = inject(MetaTagsService);
  private readonly router = inject(Router);
  private readonly paramMap = toSignal(this.route.paramMap);

  protected readonly caseStudy = computed(() => {
    const slug = this.paramMap()?.get('slug');
    return CASE_STUDIES.find((entry) => entry.slug === slug);
  });

  constructor() {
    effect(() => {
      const study = this.caseStudy();
      if (study) {
        const slug = this.paramMap()?.get('slug') || '';
        const imageUrl = study.heroImage.startsWith('../assets/')
          ? this.metaTags.getImageUrl(study.heroImage.replace('../assets/images/', ''))
          : this.metaTags.getImageUrl(study.heroImage);

        this.metaTags.updateMetaTags({
          title: `${study.title} | Stefanie Fluin`,
          description: study.summary || study.subtitle,
          url: this.metaTags.getFullUrl(`/work/${slug}`),
          image: imageUrl,
          imageAlt: study.heroImageAlt,
          type: 'article'
        });

        this.metaTags.addJsonLd({
          '@context': 'https://schema.org',
          '@type': 'Article',
          headline: study.title,
          description: study.summary || study.subtitle,
          image: imageUrl,
          author: {
            '@type': 'Person',
            name: 'Stefanie Fluin'
          },
          publisher: {
            '@type': 'Person',
            name: 'Stefanie Fluin'
          }
        });
      }
    });
  }

  ngOnInit(): void {
    // Handle dynamic case study metadata when loading
    this.router.events
      .pipe(
        filter((event) => event instanceof NavigationEnd),
        filter(() => this.caseStudy() === undefined)
      )
      .subscribe(() => {
        const study = this.caseStudy();
        if (!study) {
          this.metaTags.updateMetaTags({
            title: 'Case Study | Stefanie Fluin',
            description: 'Explore a detailed case study from Stefanie Fluin\'s portfolio.',
            url: this.metaTags.getFullUrl('/work')
          });
        }
      });
  }
}
