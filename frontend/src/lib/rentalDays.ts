import type { AvailabilityBlock } from "@/hooks/useCalendarData";

export type RentalDay = { iso: string; weekday: string; short: string };

const addDays = (iso: string, days: number) => {
  const date = new Date(`${iso}T00:00:00Z`);
  date.setUTCDate(date.getUTCDate() + days);
  return date.toISOString().slice(0, 10);
};

export const today = () => {
  const now = new Date();
  return [now.getFullYear(), now.getMonth() + 1, now.getDate()].map((part) => String(part).padStart(2, "0")).join("-");
};

// Tage eines Blocks, die man tatsächlich anfragen kann: bei ganzen Wochenenden Freitag und Samstag,
// sonst nur der Tag selbst. Vergebene Blöcke und vergangene Tage fallen raus.
export const freeDays = (block: AvailabilityBlock, isSingleDays: boolean): RentalDay[] => {
  if (block.status !== "FREI") return [];

  return (isSingleDays ? [0] : [0, 1])
    .map((offset) => addDays(block.startDate, offset))
    .filter((iso) => iso >= today())
    .map((iso) => {
      const date = new Date(`${iso}T00:00:00Z`);
      return {
        iso,
        weekday: date.toLocaleDateString("de-DE", { weekday: "long", timeZone: "UTC" }),
        short: `${date.getUTCDate()}.${date.getUTCMonth() + 1}.`,
      };
    });
};

// Monat, in dessen Verfügbarkeit ein Tag steht. Ein Samstag gehört zum Wochenende ab Freitag,
// der 1.5. also zum April, wenn der Freitag der 30.4. ist.
export const monthKeyOf = (iso: string, isSingleDays: boolean) => {
  const isSaturday = new Date(`${iso}T00:00:00Z`).getUTCDay() === 6;
  const [year, month] = (!isSingleDays && isSaturday ? addDays(iso, -1) : iso).split("-").map(Number);
  return `${year}-${month}`;
};

export const isFridayOrSaturday = (iso: string) => [5, 6].includes(new Date(`${iso}T00:00:00Z`).getUTCDay());
