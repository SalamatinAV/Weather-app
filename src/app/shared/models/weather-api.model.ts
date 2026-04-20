export interface WeatherApiModel {
  location: LocationModel;
  current: CurrentModel;
  forecast: ForecastModel;
}

export interface LocationModel {
  name: string;
  region: string;
  country: string;
  lat: number;
  lon: number;
  tz_id: string;
  localtime_epoch: number;
  localtime: string;
}

export interface CurrentModel {
  air_quality: AirQuality;
  temp_c: number;
  is_day: number;
  condition: ConditionModel;
  wind_kph: number;
  wind_degree: number;
  wind_dir: string;
  pressure_mb: number;
  precip_mm: number;
  humidity: number;
  cloud: number;
  feelslike_c: number;
  dewpoint_c: number;
  uv: number;
}

export interface AirQuality {
  co: number;
  no2: number;
  o3: number;
  so2: number;
  pm2_5: number;
  pm10: number;
  'us-epa-index': number;
  'gb-defra-index': number;
}

export interface ConditionModel {
  text: string;
  icon: string;
  code: number;
}

export interface ForecastModel {
  forecastday: ForecastdayModel[];
}

export interface ForecastdayModel {
  date: string;
  day: DayModel;
  astro: AstroModel;
  hour: HourModel[];
}

export interface DayModel {
  maxtemp_c: number;
  mintemp_c: number;
  daily_chance_of_rain: number;
  daily_chance_of_snow: number;
  condition: Condition2Model;
}

export interface Condition2Model {
  text: string;
  icon: string;
}

export interface AstroModel {
  sunrise: string;
  sunset: string;
  moonrise: string;
  moonset: string;
  moon_illumination: number;
}

export interface HourModel {
  time: string;
  temp_c: number;
  condition: Condition3Model;
  wind_kph: number;
  wind_degree: number;
  wind_dir: string;
  precip_mm: number;
}

export interface Condition3Model {
  icon: string;
}
