import { useEffect, useMemo, useState } from "react";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useAvailability, useCalendarMonths } from "@/hooks/useCalendarData";
import { freeDays, monthKeyOf } from "@/lib/rentalDays";

// Radix-Select erlaubt keinen leeren Wert
const OPEN = "offen";

const formatDay = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString("de-DE", {
    weekday: "long",
    day: "numeric",
    month: "long",
    timeZone: "UTC",
  });

type RentalDatePickerProps = {
  value: string;
  // Wunschtermin, z. B. aus dem Mietkalender. Wird erst übernommen, wenn er wirklich frei ist
  initialDate: string;
  onChange: (date: string) => void;
};

const RentalDatePicker = ({ value, initialDate, onChange }: RentalDatePickerProps) => {
  const { months, settings, loading: monthsLoading, error: monthsError } = useCalendarMonths();
  const [monthKey, setMonthKey] = useState("");
  const [pending, setPending] = useState(initialDate);
  const [takenDate, setTakenDate] = useState("");

  const isSingleDays = settings?.bookingMode === "SINGLE_DAYS";
  const month = months.find((m) => `${m.year}-${m.month}` === monthKey);
  const { blocks, loading, error } = useAvailability(month?.year ?? null, month?.month ?? null);

  const days = useMemo(
    () => (month && !loading && !error ? blocks.flatMap((block) => freeDays(block, isSingleDays)) : []),
    [month, loading, error, blocks, isSingleDays]
  );

  const discardPending = () => {
    setTakenDate(pending);
    setPending("");
    onChange("");
  };

  // Wunschtermin prüfen: erst den Monat aufschlagen, dann nachsehen, ob der Tag frei ist
  useEffect(() => {
    if (!pending || monthsLoading || monthsError) return;

    if (!month) {
      const key = monthKeyOf(pending, isSingleDays);
      if (months.some((m) => `${m.year}-${m.month}` === key)) setMonthKey(key);
      else discardPending();
      return;
    }

    if (loading) return;
    if (error) {
      setPending("");
      onChange("");
    } else if (days.some((day) => day.iso === pending)) {
      setPending("");
      onChange(pending);
    } else {
      discardPending();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pending, monthsLoading, monthsError, months, month, loading, error, days, isSingleDays]);

  const handleMonth = (key: string) => {
    setPending("");
    setTakenDate("");
    setMonthKey(key);
    onChange("");
  };

  const handleDay = (day: string) => {
    setTakenDate("");
    onChange(day === OPEN ? "" : day);
  };

  if (monthsError) {
    return (
      <div className="space-y-2">
        <p className="text-sm font-medium text-gray-200">Gewünschtes Datum</p>
        <p className="text-sm text-gray-300">
          Die freien Termine konnten gerade nicht geladen werden. Schreib dein Wunschdatum einfach in die Nachricht.
        </p>
      </div>
    );
  }

  const dayPlaceholder = !month
    ? "Erst Monat wählen"
    : loading
      ? "Wird geladen..."
      : days.length > 0
        ? "Termin wählen"
        : "Nichts frei";

  return (
    <fieldset className="space-y-2">
      <legend className="text-sm font-medium text-gray-200">Gewünschtes Datum</legend>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div>
          <Label htmlFor="datum-monat" className="sr-only">Monat</Label>
          <Select value={monthKey} onValueChange={handleMonth} disabled={monthsLoading}>
            <SelectTrigger id="datum-monat">
              <SelectValue placeholder={monthsLoading ? "Wird geladen..." : "Monat wählen"} />
            </SelectTrigger>
            <SelectContent>
              {months.map((m) => (
                <SelectItem key={`${m.year}-${m.month}`} value={`${m.year}-${m.month}`}>
                  {m.label} {m.year}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div>
          <Label htmlFor="datum-tag" className="sr-only">Freier Termin</Label>
          <Select value={value} onValueChange={handleDay} disabled={days.length === 0}>
            <SelectTrigger id="datum-tag">
              <SelectValue placeholder={dayPlaceholder} />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value={OPEN}>Noch offen</SelectItem>
              {days.map((day) => (
                <SelectItem key={day.iso} value={day.iso}>
                  {formatDay(day.iso)}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>
      <div aria-live="polite" className="text-sm">
        {takenDate && (
          <p className="text-red-400">{formatDay(takenDate)} ist nicht verfügbar. Wähle bitte einen anderen Termin.</p>
        )}
        {month && !loading && !takenDate && error && (
          <p className="text-red-400">Die Termine für diesen Monat konnten nicht geladen werden.</p>
        )}
        {month && !loading && !takenDate && !error && days.length === 0 && (
          <p className="text-gray-300">In diesem Monat ist nichts mehr frei.</p>
        )}
      </div>
      <p className="text-xs text-gray-400">
        Zur Auswahl stehen nur freie Termine. Andere Tage kannst du in der Nachricht anfragen.
      </p>
    </fieldset>
  );
};

export default RentalDatePicker;
