export const DEFAULT_WEATHER_CITY = 'Mumbai';

export interface WeatherForecastDay {
  date: string;
  maxC: number;
  minC: number;
  condition: string;
  icon: string;
}

export interface WeatherPayload {
  location: string;
  tempC: number;
  feelsLikeC: number;
  condition: string;
  icon: string;
  humidity: number;
  windKph: number;
  forecast: WeatherForecastDay[];
}
