import { useEffect, useMemo, useState } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useAvailability, useCalendarMonths } from "@/hooks/useCalendarData";
import { freeDays, isFridayOrSaturday, monthKeyOf, today } from "@/lib/rentalDays";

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
  // Mit "Anderer Tag" starten, auch ohne Wunschtermin
  startWithOtherDay?: boolean;
  // error ist gesetzt, solange ein eingegebener Tag nicht angefragt werden kann
  onChange: (date: string, error?: string) => void;
  // true, solange die freien Termine nicht geladen werden können. Dann geht die Anfrage auch ohne Datum
  onUnavailableChange?: (unavailable: boolean) => void;
};

const RentalDatePicker = ({
  value,
  initialDate,
  startWithOtherDay = false,
  onChange,
  onUnavailableChange,
}: RentalDatePickerProps) => {
  const { months, settings, loading: monthsLoading, error: monthsError } = useCalendarMonths();
  const [monthKey, setMonthKey] = useState("");
  const [isOtherDay, setIsOtherDay] = useState(
    initialDate ? !isFridayOrSaturday(initialDate) : startWithOtherDay
  );
  const [otherDate, setOtherDate] = useState(isOtherDay ? initialDate : "");
  const [pending, setPending] = useState(isOtherDay ? "" : initialDate);
  const [takenDate, setTakenDate] = useState("");

  const isSingleDays = settings?.bookingMode === "SINGLE_DAYS";
  const month = months.find((m) => `${m.year}-${m.month}` === monthKey);
  const { blocks, loading, error } = useAvailability(month?.year ?? null, month?.month ?? null);

  const days = useMemo(
    () => (month && !loading && !error ? blocks.flatMap((block) => freeDays(block, isSingleDays)) : []),
    [month, loading, error, blocks, isSingleDays]
  );

  const unavailable = Boolean(monthsError) || (!isOtherDay && Boolean(month) && !loading && Boolean(error));
  useEffect(() => {
    onUnavailableChange?.(unavailable);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [unavailable]);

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

  // Andere Tage stehen nicht in der Verfügbarkeit, nur Wochentag und Mietmonat lassen sich hier prüfen
  const otherDateError = useMemo(() => {
    if (!otherDate || monthsLoading || monthsError) return "";
    if (otherDate < today()) return "Dieser Tag ist schon vorbei.";
    if (isFridayOrSaturday(otherDate)) return "Freitage und Samstage findest du unter „Freitag oder Samstag“.";
    const [year, monthNumber] = otherDate.split("-").map(Number);
    if (!months.some((m) => m.year === year && m.month === monthNumber)) {
      return "In diesem Monat vermieten wir nicht. Möglich ist Januar bis Mai und September bis November.";
    }
    return "";
  }, [otherDate, months, monthsLoading, monthsError]);

  useEffect(() => {
    if (!isOtherDay || monthsLoading) return;
    onChange(otherDateError ? "" : otherDate, otherDateError);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOtherDay, otherDate, otherDateError, monthsLoading]);

  const handleMode = (other: boolean) => {
    setIsOtherDay(other);
    setPending("");
    setTakenDate("");
    setMonthKey("");
    setOtherDate("");
    onChange("");
  };

  const handleMonth = (key: string) => {
    setPending("");
    setTakenDate("");
    setMonthKey(key);
    onChange("");
  };

  const handleDay = (day: string) => {
    setTakenDate("");
    onChange(day);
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
      <legend className="text-sm font-medium text-gray-200">Gewünschtes Datum *</legend>
      <div className="grid grid-cols-2 gap-1 rounded-md bg-gray-900 p-1">
        {[false, true].map((other) => (
          <label
            key={String(other)}
            className="relative flex min-h-10 cursor-pointer items-center justify-center rounded px-2 py-2 text-center text-sm font-medium leading-tight text-balance text-gray-300 transition-colors hover:text-white has-[:checked]:bg-accent-primary has-[:checked]:text-white has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-white"
          >
            <input
              type="radio"
              name="datum-art"
              className="sr-only"
              checked={isOtherDay === other}
              onChange={() => handleMode(other)}
            />
            {other ? "Anderer Tag" : "Freitag oder Samstag"}
          </label>
        ))}
      </div>

      {isOtherDay ? (
        <>
          <Label htmlFor="datum-anderer" className="sr-only">Wunschtag</Label>
          <Input
            id="datum-anderer"
            type="date"
            min={today()}
            value={otherDate}
            onChange={(e) => setOtherDate(e.target.value)}
            aria-invalid={otherDateError !== ""}
            aria-describedby="datum-anderer-hinweis"
          />
          <div aria-live="polite" className="text-sm">
            {otherDateError && <p className="text-red-400">{otherDateError}</p>}
          </div>
          <p id="datum-anderer-hinweis" className="text-xs text-gray-400">
            Sonntag bis Donnerstag vermieten wir nur auf Anfrage. Wir melden uns, sobald wir wissen, ob es klappt.
          </p>
        </>
      ) : (
        <>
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
              <p className="text-red-400">
                Die Termine für diesen Monat konnten nicht geladen werden. Schreib dein Wunschdatum einfach in die Nachricht.
              </p>
            )}
            {month && !loading && !takenDate && !error && days.length === 0 && (
              <p className="text-gray-300">In diesem Monat ist nichts mehr frei.</p>
            )}
          </div>
          <p className="text-xs text-gray-400">
            Zur Auswahl stehen nur freie Termine.
          </p>
        </>
      )}
    </fieldset>
  );
};

export default RentalDatePicker;
