import { effect, inject, Injectable, signal } from '@angular/core';
import { LocalStorageService } from './local-storage.service';

type Geo = {
  latitude: number;
  longitude: number;
};
@Injectable({
  providedIn: 'root',
})
export class GeoService {
  private readonly ls = inject(LocalStorageService);
  public readonly useGeo = signal<boolean>(this.ls.getStorage<boolean>('checked') ?? false);
  public readonly coords = signal<Geo | null>(null);
  public readonly status = signal<'idle' | 'loading' | 'success' | 'error'>('idle');

  constructor() {
    effect(() => this.ls.setStorage('checked', this.useGeo()));

    effect(() => {
      if (this.useGeo()) {
        this.requestLocation();
      } else {
        this.coords.set(null);
        this.status.set('idle');
      }
    });
  }

  private requestLocation(): void {
    this.status.set('loading');

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const { latitude, longitude } = pos.coords;
        this.coords.set({ latitude, longitude });
        this.status.set('success');
      },
      (error) => {
        this.status.set('error');
      },
      {
        enableHighAccuracy: true,
      },
    );
  }
}
