import { useEffect, useState } from "react";

export interface CalendarMonth {
  year: number;
  month: number;
  label: string;
}

export interface CalendarSettings {
  initialVisible: number;
  totalAvailable: number;
  bookingMode: string;
}

export interface AvailabilityBlock {
  id: string;
  startDate: string;
  endDate: string;
  label: string;
  subLabel: string;
  status: "FREI" | "GEBUCHT";
  specialEvent: string | null;
}

const EMPTY_BLOCKS: AvailabilityBlock[] = [];

export const useCalendarMonths = () => {
  const [months, setMonths] = useState<CalendarMonth[]>([]);
  const [settings, setSettings] = useState<CalendarSettings | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchMonths = async () => {
      try {
        const apiUrl = import.meta.env.VITE_API_BASE_URL;
        if (!apiUrl) throw new Error("API URL ist nicht konfiguriert");

        const response = await fetch(`${apiUrl}/index.php?route=calendar&action=months`);
        if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);

        const json = await response.json();
        setSettings(json.settings);
        setMonths(json.data);
      } catch (err: unknown) {
        setError(err instanceof Error ? err.message : "Unbekannter Fehler");
      } finally {
        setLoading(false);
      }
    };
    fetchMonths();
  }, []);

  return { months, settings, loading, error };
};

export const useAvailability = (year: number | null, month: number | null) => {
  const key = year !== null && month !== null ? `${year}-${month}` : null;
  const [result, setResult] = useState<{ key: string; blocks: AvailabilityBlock[]; error: string | null } | null>(null);

  useEffect(() => {
    if (year === null || month === null || key === null) return;
    let cancelled = false;

    const fetchAvailability = async () => {
      let blocks: AvailabilityBlock[] = [];
      let error: string | null = null;
      try {
        const apiUrl = import.meta.env.VITE_API_BASE_URL;
        if (!apiUrl) throw new Error("API URL ist nicht konfiguriert");

        const response = await fetch(
          `${apiUrl}/index.php?route=calendar&action=availability&year=${year}&month=${String(month).padStart(2, "0")}`
        );
        if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);

        blocks = await response.json();
      } catch (err: unknown) {
        error = err instanceof Error ? err.message : "Unbekannter Fehler";
      }
      if (!cancelled) setResult({ key, blocks, error });
    };
    fetchAvailability();

    return () => {
      cancelled = true;
    };
  }, [key, year, month]);

  // Nur Daten des gewählten Monats herausgeben, nie die des vorherigen
  const current = result !== null && result.key === key ? result : null;

  return {
    blocks: current?.blocks ?? EMPTY_BLOCKS,
    loading: key !== null && current === null,
    error: current?.error ?? null,
  };
};
