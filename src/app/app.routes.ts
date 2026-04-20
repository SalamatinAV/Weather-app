import { Routes } from '@angular/router';
import { Weather } from './pages/weather/weather';
import { Search } from './pages/search/search';
import { Locality } from './pages/locality/locality';
import { currentCityGuard } from './shared/guards/current-city-guard';
import { NoInternet } from './pages/no-internet/no-internet';
import { onlineGuard } from './shared/guards/online-guard';
import { offlineGuard } from './shared/guards/offline-guard';

export const routes: Routes = [
  { path: '', redirectTo: 'weather', pathMatch: 'full' },
  {
    path: 'weather',
    component: Weather,
    canActivate: [onlineGuard, currentCityGuard],
  },
  {
    path: 'locality',
    component: Locality,
    canActivate: [onlineGuard],
  },
  {
    path: 'search',
    component: Search,
    canActivate: [onlineGuard],
  },
  {
    path: 'no-internet',
    component: NoInternet,
    canActivate: [offlineGuard],
  },

  { path: '**', redirectTo: 'weather' },
];
