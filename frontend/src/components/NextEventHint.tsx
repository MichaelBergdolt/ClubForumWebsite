import StartLink from "@/components/StartLink";
import { nextEvent, nextEventIsUpcoming, type EventConfig } from "@/data/events";

// Signalfarbe passend zum jeweiligen Hero auf der Events-Seite
const HERO_COLORS: Record<NonNullable<EventConfig["hero"]>, string> = {
  halloween: "#FF5A3D",
  mariokart: "#E5262B",
  barbroker: "#34E5A1",
  oftas: "#EB3BF2",
};

const dotColor = (event: EventConfig) =>
  event.hero ? HERO_COLORS[event.hero] : event.accentColor ? `hsl(${event.accentColor.primary})` : "hsl(var(--accent-primary))";

// "Samstag, 31.10.2026" -> "Sa, 31.10.", alles andere bleibt wie es ist
const shortDate = (event: EventConfig) => {
  const value = event.eventDetails.find((detail) => detail.icon === "CalendarDays")?.value;
  if (!value) return null;
  const match = value.match(/^(\p{L}{2})\p{L}*, (\d{2}\.\d{2}\.)\d{4}$/u);
  return match ? `${match[1]}, ${match[2]}` : value;
};

// Ohne anstehendes Event führt die Zeile zu den Fotos der letzten
const NextEventHint = () => {
  if (!nextEventIsUpcoming) {
    return <StartLink to="/events" title="Unsere Events" text="Fotos von den letzten Abenden" />;
  }

  const date = shortDate(nextEvent);
  const place = nextEvent.eventDetails.find((detail) => detail.icon === "MapPin")?.value.split("\n")[0];

  return (
    <StartLink
      to="/events"
      title={nextEvent.title}
      text={`Nächstes Event: ${[date, place].filter(Boolean).join(", ")}`}
      color={dotColor(nextEvent)}
    />
  );
};

export default NextEventHint;
