import { Routes } from '@angular/router';
import { AboutPageComponent } from './pages/about-page/about-page.component';
import { PageHomeComponent } from './pages/page-home/page-home.component';
import { PageWritingComponent } from './pages/page-writing/page-writing.component';
import { PageWorkComponent } from './pages/page-work/page-work.component';
import { CaseStudyPageComponent } from './pages/case-study-page/case-study-page.component';
import { UnlockPageComponent } from './pages/unlock-page/unlock-page.component';
import { NewsletterPageComponent } from './pages/newsletter-page/newsletter-page.component';
import { withPasswordProtection } from './security/with-password-protection';

export const routes: Routes = [
	{
		path: '',
		component: PageHomeComponent,
		data: {
			title: 'Stefanie Fluin | UX Designer and Engineer | Minneapolis',
			description: 'Stefanie Fluin is a UX Designer and Engineer based in Minneapolis, specializing in UX Engineering, design systems, and product design.',
			url: 'https://stefaniefluin.com/',
			image: 'https://stefaniefluin.com/assets/images/stefanie-headshot.jpeg',
			imageAlt: 'Stefanie Fluin headshot',
			type: 'website',
			schema: {
				'@context': 'https://schema.org',
				'@type': 'Person',
				name: 'Stefanie Fluin',
				url: 'https://stefaniefluin.com',
				image: 'https://stefaniefluin.com/assets/images/stefanie-headshot.jpeg',
				jobTitle: 'UX Designer & Engineer',
				areaServed: 'US',
				knowsAbout: ['UX Design', 'Product Design', 'Design Systems', 'Angular', 'React', 'Frontend Development']
			}
		}
	},
	{
		path: 'about',
		component: AboutPageComponent,
		data: {
			title: 'About Stefanie Fluin | UX Designer & Engineer',
			description: 'Learn about Stefanie Fluin, a UX Designer and Engineer based in Minneapolis. Discover her background, skills, and passion for design and engineering.',
			url: 'https://stefaniefluin.com/about',
			image: 'https://stefaniefluin.com/assets/images/stefanie-headshot.jpeg',
			imageAlt: 'Stefanie Fluin headshot',
			type: 'website'
		}
	},
	{
		path: 'writing',
		component: PageWritingComponent,
		data: {
			title: 'Writing | Stefanie Fluin',
			description: 'Read articles by Stefanie Fluin on design systems, Angular, SCSS, and UX engineering best practices.',
			url: 'https://stefaniefluin.com/writing',
			type: 'website'
		}
	},
	{
		path: 'work',
		component: PageWorkComponent,
		data: {
			title: 'Work & Case Studies | Stefanie Fluin',
			description: 'Explore Stefanie Fluin\'s portfolio of UX design and engineering work. Featured case studies in onboarding design, design systems, and product strategy.',
			url: 'https://stefaniefluin.com/work',
			type: 'website'
		}
	},
	{
		path: 'newsletter',
		component: NewsletterPageComponent,
		data: {
			title: 'Newsletter | Stefanie Fluin',
			description: 'Subscribe to Stefanie Fluin\'s newsletter for insights on UX design, engineering, and product strategy.',
			url: 'https://stefaniefluin.com/newsletter',
			type: 'website'
		}
	},
	withPasswordProtection({
		path: 'work/:slug',
		component: CaseStudyPageComponent,
		data: {
			title: 'Case Study | Stefanie Fluin',
			description: 'Explore a detailed case study from Stefanie Fluin\'s portfolio.',
			url: 'https://stefaniefluin.com/work'
		}
	}, 'caseStudies'),
	{
		path: 'unlock',
		component: UnlockPageComponent
	}
];
