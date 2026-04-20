import { computed, effect, inject, Injectable, signal } from '@angular/core';
import { ReverseGeocodeService } from './reverse-geocode.service';
import { LocalStorageService } from './local-storage.service';
import { LocalityModel } from '../models/locality.model';
import { GeoService } from './geo-service';
import { NominatimSearchModel } from '../models/nominatim-search.model';

@Injectable({
  providedIn: 'root',
})
export class LocalityDataService {
  private readonly reverse = inject(ReverseGeocodeService);
  private readonly ls = inject(LocalStorageService);
  private readonly coords = inject(GeoService);

  public readonly currentGeo = signal<LocalityModel | null>(this.ls.getStorage('locality'));
  public readonly activeCity = signal<LocalityModel | null>(this.ls.getStorage('activeCity'));
  public readonly listCities = signal<LocalityModel[] | null>(this.ls.getStorage('listCities'));

  public currentCity = computed(() => {
    const geoEnabled = this.coords.useGeo();
    const geoCity = this.currentGeo();
    const selected = this.activeCity();
    const list = this.listCities();

    if (selected) return selected;
    if (geoEnabled && geoCity) return geoCity;

    return list?.[0] ?? null;
  });

  public deleteCityFromList(city: LocalityModel): void {
    if (city.place_id === this.activeCity()?.place_id) {
      this.activeCity.set(null);
      this.ls.removeStorage('activeCity');
    }

    this.listCities.update((e: LocalityModel[] | null) => {
      if (!e) return null;
      const update = e.filter((e: LocalityModel) => !(city.place_id === e.place_id));
      this.ls.setStorage('listCities', update);
      return update;
    });
  }

  public addCityOnList(city: NominatimSearchModel): void {
    const { name, lat, lon, place_id } = city;
    const data = {
      place_id,
      name,
      lat,
      lon,
    };
    this.listCities.update((currentList: LocalityModel[] | null) => {
      const list = currentList ?? [];
      const updated = [...list, data];
      this.ls.setStorage('listCities', updated);
      return updated;
    });
  }

  public selectedCity(city: LocalityModel): void {
    this.activeCity.set(city);
    this.ls.setStorage('activeCity', city);
  }

  constructor() {
    effect(() => {
      if (!this.coords.useGeo()) {
        if (this.activeCity()?.lat === this.currentGeo()?.lat) {
          this.activeCity.set(null);
          this.ls.removeStorage('activeCity');
        }

        this.ls.removeStorage('locality');
        this.currentGeo.set(null);
        return;
      }

      const pos = this.reverse.currentPosition();
      if (!pos) return;

      this.currentGeo.set(pos);
      this.ls.setStorage('locality', pos);
    });
  }
}
