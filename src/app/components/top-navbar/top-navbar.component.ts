import { Component, HostListener, inject } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { LucideExternalLink, LucideMenu } from '@lucide/angular';

type NavLink = {
  label: string;
  route?: string;
  href?: string;
  external?: boolean;
};

@Component({
  selector: 'app-top-navbar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, LucideMenu, LucideExternalLink],
  templateUrl: './top-navbar.component.html'
})
export class TopNavbarComponent {
  private readonly router = inject(Router);
  protected menuOpen = false;
  protected hasScrolled = false;

  protected readonly navLinks: NavLink[] = [
    { route: '/work', label: 'Work' },
    { route: '/writing', label: 'Writing' },
    { route: '/about', label: 'About' },
    { href: '/stefanie-fluin-resume.pdf', label: 'Resume', external: true }
  ];

  protected toggleMenu(): void {
    this.menuOpen = !this.menuOpen;
  }

  protected closeMenu(): void {
    this.menuOpen = false;
  }

  protected isCaseStudiesActive(): boolean {
    const currentUrl = this.router.url;

    return currentUrl === '/work' || currentUrl.startsWith('/work/');
  }

  @HostListener('window:scroll')
  @HostListener('document:scroll')
  protected onScroll(): void {
    const scrollTop = window.scrollY || document.documentElement.scrollTop || 0;
    this.hasScrolled = scrollTop > 24;
  }
}
