import { NextResponse } from 'next/server';
import {
  DEFAULT_WEATHER_CITY,
  WeatherForecastDay,
  WeatherPayload,
} from '@/lib/weather';

// Cache each city's upstream call for 10 minutes to protect the free quota.
export const revalidate = 600;

// Letters, digits, spaces, comma, dot, apostrophe and hyphen cover city names and "lat,lon".
const CITY_PATTERN = /^[a-zA-Z0-9\s,.'-]{1,80}$/;

export async function GET(request: Request) {
  // Ignore spaces and any accidental "&..." text pasted after the key.
  const key = process.env.WEATHERAPI_KEY?.trim().split('&')[0].trim();
  if (!key) {
    return NextResponse.json(
      { error: 'Weather service is not configured.' },
      { status: 503 }
    );
  }

  const city =
    new URL(request.url).searchParams.get('city')?.trim() ||
    DEFAULT_WEATHER_CITY;

  if (!CITY_PATTERN.test(city)) {
    return NextResponse.json({ error: 'Invalid city name.' }, { status: 400 });
  }

  const upstreamUrl = new URL('https://api.weatherapi.com/v1/forecast.json');
  upstreamUrl.searchParams.set('key', key);
  upstreamUrl.searchParams.set('q', city);
  upstreamUrl.searchParams.set('days', '3');
  upstreamUrl.searchParams.set('aqi', 'no');
  upstreamUrl.searchParams.set('alerts', 'no');

  try {
    const upstream = await fetch(upstreamUrl, {
      next: { revalidate: 600 },
      signal: AbortSignal.timeout(5000),
    });

    if (!upstream.ok) {
      return NextResponse.json(
        { error: 'Weather service is unavailable.' },
        { status: 502 }
      );
    }

    const data = await upstream.json();

    const payload: WeatherPayload = {
      location: `${data.location.name}, ${data.location.country}`,
      tempC: data.current.temp_c,
      feelsLikeC: data.current.feelslike_c,
      condition: data.current.condition.text,
      icon: `https:${data.current.condition.icon}`,
      humidity: data.current.humidity,
      windKph: data.current.wind_kph,
      forecast: (data.forecast.forecastday as Array<{
        date: string;
        day: {
          maxtemp_c: number;
          mintemp_c: number;
          condition: { text: string; icon: string };
        };
      }>).map(
        (day): WeatherForecastDay => ({
          date: day.date,
          maxC: day.day.maxtemp_c,
          minC: day.day.mintemp_c,
          condition: day.day.condition.text,
          icon: `https:${day.day.condition.icon}`,
        })
      ),
    };

    return NextResponse.json(payload, {
      headers: {
        'Cache-Control': 'public, s-maxage=600, stale-while-revalidate=300',
      },
    });
  } catch {
    return NextResponse.json(
      { error: 'Weather service is unavailable.' },
      { status: 502 }
    );
  }
}
