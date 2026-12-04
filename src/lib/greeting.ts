export type GreetingData = {
  place?: string;
  temp?: number;
  unit?: "F" | "C";
  sky?: string;
};

type DayPart = "morning" | "afternoon" | "evening" | "lateNight";

export function dayPart(hour: number): DayPart {
  if (hour >= 5 && hour < 12) return "morning";
  if (hour >= 12 && hour < 17) return "afternoon";
  if (hour >= 17) return "evening";
  return "lateNight";
}

const WITH_PLACE: Record<DayPart, string> = {
  morning: "Morning",
  afternoon: "Afternoon",
  evening: "Evening",
  lateNight: "Late night",
};

const LOCATION_FREE: Record<DayPart, string> = {
  morning: "Good morning.",
  afternoon: "Good afternoon.",
  evening: "Good evening.",
  lateNight: "Hello there.",
};

/** WMO weather interpretation codes (Open-Meteo) to a short sky phrase. */
export function skyFromCode(code: number): string | undefined {
  if (code === 0) return "clear";
  if (code === 1) return "mostly clear";
  if (code === 2) return "partly cloudy";
  if (code === 3) return "overcast";
  if (code === 45 || code === 48) return "foggy";
  if (code >= 51 && code <= 57) return "drizzly";
  if (code >= 61 && code <= 67) return "rainy";
  if (code >= 71 && code <= 77) return "snowy";
  if (code >= 80 && code <= 82) return "showery";
  if (code === 85 || code === 86) return "snowy";
  if (code >= 95 && code <= 99) return "stormy";
  return undefined;
}

/**
 * Copy for the loader's greeting pill. The time-of-day part comes from the
 * visitor's own clock; place and weather are optional and degrade to a
 * location-free greeting.
 */
export function greetingText(data: GreetingData | null, hour: number): string {
  const part = dayPart(hour);
  if (!data?.place) return LOCATION_FREE[part];
  const lead = `${WITH_PLACE[part]} in ${data.place}`;
  if (typeof data.temp === "number" && data.unit && data.sky) {
    return `${lead}, ${data.temp}°${data.unit} and ${data.sky}. Good for focus.`;
  }
  return `${lead}. Good for focus.`;
}
