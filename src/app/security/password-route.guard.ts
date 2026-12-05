import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { RoutePasswordService } from './route-password.service';
import { CASE_STUDIES } from '../data/case-studies.data';

export const passwordRouteGuard: CanActivateFn = (route, state) => {
  const passwordService = inject(RoutePasswordService);
  
  const slug = route.params?.['slug'];
  const caseStudy = slug ? CASE_STUDIES.find(cs => cs.slug === slug) : null;
  
  if (!caseStudy?.passwordProtect) {
    return true;
  }

  const passwordArea = slug;

  if (passwordService.isUnlocked(passwordArea)) {
    return true;
  }

  return inject(Router).createUrlTree(['/unlock'], {
    queryParams: {
      area: passwordArea,
      returnUrl: state.url
    }
  });
};
