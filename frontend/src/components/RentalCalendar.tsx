import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useCalendarMonths, useAvailability, type AvailabilityBlock, type CalendarMonth } from '@/hooks/useCalendarData';

const focusRing =
  'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-haus-lampe';

// Die Raute von der Bartheke: gefüllt = frei, nur Umriss = vergeben
const Raute = ({ filled }: { filled: boolean }) => (
  <svg viewBox="0 0 12 18" className="h-[18px] w-3 flex-shrink-0" aria-hidden="true">
    <polygon
      points="6,1 11,9 6,17 1,9"
      className={filled ? 'fill-haus-lampe stroke-haus-lampe' : 'fill-none stroke-haus-stumm'}
      strokeWidth="1.25"
    />
  </svg>
);

// Freitag und Samstag eines Wochenend-Blocks, ohne bereits vergangene Tage
const weekendDays = (block: AvailabilityBlock) => {
  const now = new Date();
  const today = [now.getFullYear(), now.getMonth() + 1, now.getDate()]
    .map((part) => String(part).padStart(2, '0'))
    .join('-');

  return ['Freitag', 'Samstag']
    .map((name, offset) => {
      const date = new Date(`${block.startDate}T00:00:00Z`);
      date.setUTCDate(date.getUTCDate() + offset);
      return { name, iso: date.toISOString().slice(0, 10), short: `${date.getUTCDate()}.${date.getUTCMonth() + 1}.` };
    })
    .filter(({ iso }) => iso >= today);
};

const LoadingRows = () => (
  <div role="status">
    <span className="sr-only">Termine werden geladen</span>
    {[...Array(4)].map((_, i) => (
      <div key={i} className="flex h-[68px] items-center gap-4 border-b border-haus-balken">
        <Raute filled={false} />
        <div className="h-4 w-40 animate-pulse bg-haus-balken motion-reduce:animate-none" />
      </div>
    ))}
  </div>
);

const LoadError = () => (
  <p className="border-y border-haus-balken py-6 text-haus-putz">
    Die Termine konnten gerade nicht geladen werden. Versuch es später noch einmal oder{' '}
    <Link to="/kontakt" className={`text-haus-lampe underline underline-offset-4 ${focusRing}`}>
      frag direkt bei uns an
    </Link>
    .
  </p>
);

const RentalCalendar = () => {
  const { months: allMonths, settings, loading: monthsLoading, error: monthsError } = useCalendarMonths();
  const [visibleCount, setVisibleCount] = useState<number | null>(null);
  const [selectedIndex, setSelectedIndex] = useState(0);

  const effectiveVisibleCount = visibleCount ?? settings?.initialVisible ?? allMonths.length;

  const visibleMonths = useMemo(
    () => allMonths.slice(0, effectiveVisibleCount),
    [allMonths, effectiveVisibleCount]
  );

  // Monate nach Jahr gruppieren; index zeigt auf die Position in visibleMonths
  const years = useMemo(() => {
    const groups: { year: number; months: { month: CalendarMonth; index: number }[] }[] = [];
    visibleMonths.forEach((month, index) => {
      const last = groups[groups.length - 1];
      if (last?.year === month.year) last.months.push({ month, index });
      else groups.push({ year: month.year, months: [{ month, index }] });
    });
    return groups;
  }, [visibleMonths]);

  const selectedMonth: CalendarMonth | null = visibleMonths[selectedIndex] ?? null;

  const { blocks, loading: blocksLoading, error: blocksError } = useAvailability(
    selectedMonth?.year ?? null,
    selectedMonth?.month ?? null
  );

  const canShowMore = effectiveVisibleCount < allMonths.length;
  const isSingleDays = settings?.bookingMode === 'SINGLE_DAYS';

  return (
    <section aria-labelledby="freie-termine">
      <h2 id="freie-termine" className="text-2xl font-bold">
        Freie Termine
      </h2>
      <p className="mt-2 max-w-[60ch] text-haus-matt">
        Buchbar freitags oder samstags, von Januar bis Mai und von September bis November.
      </p>

      {monthsError ? (
        <div className="mt-6">
          <LoadError />
        </div>
      ) : monthsLoading ? (
        <div className="mt-6">
          <LoadingRows />
        </div>
      ) : (
        <>
          <div className="mt-6 space-y-4">
            {years.map(({ year, months }) => (
              <div key={year} className="sm:flex sm:gap-5" role="group" aria-label={String(year)}>
                <span className="block pb-2 font-semibold tabular-nums text-haus-matt sm:w-12 sm:pb-0 sm:pt-2.5">
                  {year}
                </span>
                <div className="grid flex-1 grid-cols-4 gap-1 sm:grid-cols-8">
                  {months.map(({ month, index }) => (
                    <button
                      key={month.month}
                      type="button"
                      aria-pressed={index === selectedIndex}
                      aria-label={`${month.label} ${year}`}
                      onClick={() => setSelectedIndex(index)}
                      className={`h-11 font-semibold transition-colors ${focusRing} ${
                        index === selectedIndex
                          ? 'bg-accent-primary text-white'
                          : 'bg-haus-balken/50 text-haus-putz hover:bg-haus-balken'
                      }`}
                    >
                      {month.label.slice(0, 3)}
                    </button>
                  ))}
                </div>
              </div>
            ))}
            {canShowMore && (
              <button
                type="button"
                onClick={() => setVisibleCount(effectiveVisibleCount + (settings?.initialVisible || 8))}
                className={`py-2 text-haus-matt underline decoration-haus-stumm underline-offset-4 transition-colors hover:text-haus-putz sm:ml-[68px] ${focusRing}`}
              >
                Spätere Monate anzeigen
              </button>
            )}
          </div>

          <div className="mt-6 min-h-[340px]" aria-live="polite">
            {selectedMonth && (
              <h3 className="border-b border-haus-balken pb-3 text-lg font-semibold">
                {selectedMonth.label} {selectedMonth.year}
              </h3>
            )}
            {blocksLoading ? (
              <LoadingRows />
            ) : blocksError ? (
              <LoadError />
            ) : blocks.length === 0 ? (
              <p className="py-6 text-haus-matt">In diesem Monat gibt es keine Termine mehr.</p>
            ) : (
              <ul>
                {blocks.map((block) => {
                  const isFree = block.status === 'FREI';
                  const label = block.label.replace(' - ', ' – ');

                  if (!isFree) {
                    return (
                      <li
                        key={block.id}
                        className="flex min-h-[68px] items-center gap-4 border-b border-haus-balken text-haus-stumm"
                      >
                        <Raute filled={false} />
                        <span className="flex-1 text-lg tabular-nums line-through decoration-1">{label}</span>
                        <span>vergeben</span>
                      </li>
                    );
                  }

                  const title = (
                    <span className="flex flex-1 items-center gap-4">
                      <Raute filled />
                      <span className="sm:flex sm:items-baseline sm:gap-4">
                        <span className="block text-lg font-semibold tabular-nums">{label}</span>
                        {block.specialEvent && <span className="block text-haus-matt">{block.specialEvent}</span>}
                      </span>
                    </span>
                  );

                  if (isSingleDays) {
                    return (
                      <li key={block.id} className="border-b border-haus-balken">
                        <Link
                          to={`/kontakt?datum=${block.startDate}`}
                          className={`group flex min-h-[68px] items-center gap-4 py-2 transition-colors hover:bg-haus-balken/40 ${focusRing}`}
                        >
                          {title}
                          <span className="flex items-center gap-2 font-semibold text-haus-lampe">
                            Anfragen
                            <ArrowRight
                              className="h-4 w-4 transition-transform group-hover:translate-x-1 motion-reduce:transition-none"
                              aria-hidden="true"
                            />
                          </span>
                        </Link>
                      </li>
                    );
                  }

                  return (
                    <li
                      key={block.id}
                      className="flex min-h-[68px] flex-col justify-center gap-3 border-b border-haus-balken py-3 sm:flex-row sm:items-center"
                    >
                      {title}
                      <span className="flex gap-2">
                        {weekendDays(block).map(({ name, iso, short }) => (
                          <Link
                            key={iso}
                            to={`/kontakt?datum=${iso}`}
                            aria-label={`${name}, ${short} anfragen`}
                            className={`flex h-11 flex-1 items-center justify-center whitespace-nowrap border border-haus-lampe/50 px-1 text-sm font-semibold tabular-nums text-haus-lampe transition-colors hover:border-haus-lampe hover:bg-haus-lampe hover:text-haus-grund sm:min-w-[9.75rem] sm:px-3 sm:text-base sm:flex-none ${focusRing}`}
                          >
                            {name.slice(0, 2)} {short} anfragen
                          </Link>
                        ))}
                      </span>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        </>
      )}

      <p className="mt-5 max-w-[65ch] text-[15px] leading-relaxed text-haus-matt">
        Jede Vermietung ist für uns mit viel Organisation verbunden. Deshalb können wir einen freien Termin nicht
        immer garantieren. Die endgültige Zu- oder Absage bekommst du nach deiner Anfrage zeitnah per E-Mail.
      </p>
    </section>
  );
};

export default RentalCalendar;
