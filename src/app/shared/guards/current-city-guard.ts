import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { LocalityDataService } from '../services/locality-data.service';

export const currentCityGuard: CanActivateFn = (route, state) => {
  const locality = inject(LocalityDataService);
  const router = inject(Router);

  if (!locality.currentCity()) return router.parseUrl('/locality');

  return true;
};
