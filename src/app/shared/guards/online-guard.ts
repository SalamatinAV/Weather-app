import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { NetworkService } from '../services/network.service';

export const onlineGuard: CanActivateFn = (route, state) => {
  const router = inject(Router);
  const network = inject(NetworkService);

  if (!network.online()) return router.parseUrl('/no-internet');

  return true;
};
