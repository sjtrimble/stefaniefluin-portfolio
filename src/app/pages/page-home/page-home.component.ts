import { Component } from '@angular/core';
import { CtaSectionComponent } from '../../components/cta-section/cta-section.component';
import { FeaturedWorkComponent } from '../../components/featured-work/featured-work.component';
import { HeroSectionComponent } from '../../components/hero-section/hero-section.component';
import { SectionReferencesComponent } from '../../components/section-references/section-references.component';
import { WhyMeSectionComponent } from '../../components/why-me-section/why-me-section.component';

@Component({
  selector: 'app-page-home',
  standalone: true,
  imports: [
    HeroSectionComponent,
    FeaturedWorkComponent,
    WhyMeSectionComponent,
    SectionReferencesComponent,
    CtaSectionComponent
  ],
  templateUrl: './page-home.component.html'
})
export class PageHomeComponent {}
