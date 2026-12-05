import { Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { SiteFooterComponent } from './components/site-footer/site-footer.component';
import { TopNavbarComponent } from './components/top-navbar/top-navbar.component';
import { HireModeService } from './shared/hire-mode.service';
import { RouteMetadataService } from './shared/route-metadata.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, TopNavbarComponent, SiteFooterComponent],
  templateUrl: './app.html'
})
export class App {
  private readonly hireModeService = inject(HireModeService);
  private readonly routeMetadata = inject(RouteMetadataService);

  protected readonly hireMode = this.hireModeService.hireMode;

  constructor() {
    this.hireModeService.setHireMode(false);
  }
}
