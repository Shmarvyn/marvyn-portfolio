import { skyFromCode, type GreetingData } from "@/lib/greeting";

export const dynamic = "force-dynamic";

const WEATHER_TIMEOUT_MS = 1500;
const WEATHER_REVALIDATE_S = 900;
const FAHRENHEIT_COUNTRIES = new Set(["US", "LR", "MM"]);

// The visitor's location is read from Vercel's request headers, used for this
// one response and never stored or logged. The response is private/no-store.
const NO_STORE = { "Cache-Control": "private, no-store" };

function readPlace(raw: string | null): string | undefined {
  if (!raw) return undefined;
  let city = raw;
  try {
    city = decodeURIComponent(raw);
  } catch {
    return undefined;
  }
  city = city.trim();
  if (city.length === 0 || city.length > 60) return undefined;
  return /^[\p{L}\p{M}\s.'’-]+$/u.test(city) ? city : undefined;
}

function readCoordinate(raw: string | null, limit: number): number | undefined {
  if (!raw) return undefined;
  const value = Number(raw);
  if (!Number.isFinite(value) || Math.abs(value) > limit) return undefined;
  // One decimal (~11 km) is plenty for weather and keeps shared fetch-cache keys coarse.
  return Math.round(value * 10) / 10;
}

async function readWeather(lat: number, lon: number, unit: "F" | "C") {
  const url = new URL("https://api.open-meteo.com/v1/forecast");
  url.searchParams.set("latitude", String(lat));
  url.searchParams.set("longitude", String(lon));
  url.searchParams.set("current", "temperature_2m,weather_code");
  url.searchParams.set("temperature_unit", unit === "F" ? "fahrenheit" : "celsius");
  try {
    const response = await fetch(url, {
      signal: AbortSignal.timeout(WEATHER_TIMEOUT_MS),
      next: { revalidate: WEATHER_REVALIDATE_S },
    });
    if (!response.ok) return undefined;
    const body = (await response.json()) as {
      current?: { temperature_2m?: unknown; weather_code?: unknown };
    };
    const temp = body.current?.temperature_2m;
    const code = body.current?.weather_code;
    if (typeof temp !== "number" || typeof code !== "number") return undefined;
    const sky = skyFromCode(code);
    if (!sky) return undefined;
    return { temp: Math.round(temp), sky };
  } catch {
    return undefined;
  }
}

export async function GET(request: Request) {
  const headers = request.headers;
  const place = readPlace(headers.get("x-vercel-ip-city"));
  if (!place) return Response.json({} satisfies GreetingData, { headers: NO_STORE });

  const country = headers.get("x-vercel-ip-country")?.toUpperCase();
  const unit = country && FAHRENHEIT_COUNTRIES.has(country) ? "F" : "C";
  const lat = readCoordinate(headers.get("x-vercel-ip-latitude"), 90);
  const lon = readCoordinate(headers.get("x-vercel-ip-longitude"), 180);

  const data: GreetingData = { place };
  if (lat !== undefined && lon !== undefined) {
    const weather = await readWeather(lat, lon, unit);
    if (weather) Object.assign(data, { temp: weather.temp, unit, sky: weather.sky });
  }
  return Response.json(data, { headers: NO_STORE });
}
