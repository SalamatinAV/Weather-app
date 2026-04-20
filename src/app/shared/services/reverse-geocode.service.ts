import { computed, inject, Injectable } from '@angular/core';
import { GeoService } from './geo-service';
import { httpResource } from '@angular/common/http';
import { NominatimReverseModel } from '../models/nominatim-reverse.model';
import { LocalityModel } from '../models/locality.model';

@Injectable({
  providedIn: 'root',
})
export class ReverseGeocodeService {
  private readonly coords = inject(GeoService);

  private readonly getReverseAPI = httpResource<NominatimReverseModel>(() => {
    const data = this.coords.coords();
    if (!data) return undefined;
    const { latitude, longitude } = data;
    return {
      url: 'https://nominatim.openstreetmap.org/reverse',
      params: {
        lat: latitude,
        lon: longitude,
        format: 'json',
        'accept-language': 'ru',
      },
    };
  });

  public readonly currentPosition = computed<LocalityModel | undefined>(() => {
    const data = this.getReverseAPI.value();
    if (!data) return undefined;
    const { city, town, village } = data?.address;
    const { lat, lon, place_id } = data;
    return {
      place_id,
      name: city || town || village || '',
      lat,
      lon,
    };
  });
}
