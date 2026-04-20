import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { NetworkService } from '../services/network.service';

export const offlineGuard: CanActivateFn = (route, state) => {
  const router = inject(Router);
  const network = inject(NetworkService);

  if (network.online()) return router.parseUrl('/weather');

  return true;
};
