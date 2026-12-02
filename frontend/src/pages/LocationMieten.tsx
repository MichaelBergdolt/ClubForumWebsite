import { useState } from "react";
import { Link } from "react-router-dom";
import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";
import Layout from "@/components/Layout";
import RentalCalendar from "@/components/RentalCalendar";
import { ausstattung } from "@/data/location";

const heading = "text-3xl font-extrabold tracking-tight text-balance md:text-4xl [font-stretch:112%]";
const focusRing =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-haus-lampe";

// Platz und Bildausschnitt je Raum, in der Reihenfolge aus data/location.ts
const raumLayout = [
  { cell: "md:col-span-8", image: "aspect-[4/3] md:aspect-auto md:h-[30rem]" },
  { cell: "md:col-span-4", image: "aspect-[4/3] md:aspect-auto md:h-[30rem]" },
  { cell: "md:col-span-12", image: "aspect-[4/3] md:aspect-auto md:h-[30rem]" },
  { cell: "md:col-span-5", image: "aspect-[4/3] md:aspect-auto md:h-[24rem]" },
  { cell: "md:col-span-7", image: "aspect-[4/3] md:aspect-auto md:h-[24rem]" },
];

const preise = [
  { label: "Miete pro Abend", value: "350 €" },
  { label: "Für Schüler und Studenten", value: "250 €" },
  { label: "Kaution, kommt dazu", value: "100 €" },
];

const regeln = [
  { label: "Gäste", text: "Wir empfehlen maximal 60." },
  { label: "Zeiten", text: "Freitags und samstags von 18 bis 2 Uhr. Andere Tage sind auf Anfrage möglich." },
  { label: "Monate", text: "Januar bis Mai und September bis November." },
  { label: "Nicht erlaubt", text: "Konfetti, Nebelmaschinen und Rauchen, auch keine Vapes." },
  { label: "Null Toleranz", text: "Gewalt, Rassismus und Ignoranz haben bei uns keinen Platz." },
  { label: "Verantwortung", text: "Als Mieter haftest du für deine Gäste und dafür, dass das Jugendschutzgesetz eingehalten wird." },
];

const LocationMieten = () => {
  const [openRoom, setOpenRoom] = useState(-1);

  return (
    <Layout>
      <div className="bg-haus-grund font-display text-haus-putz selection:bg-haus-lampe selection:text-haus-grund">
        {/* Haus und Kalender */}
        <div className="lg:grid lg:grid-cols-[5fr_7fr]">
          <div>
            <img
              src="/images/events/past_events/stadtfest_2025/Stadtfest_1.jpg"
              alt="Das Fachwerkhaus des Club Forum, nachts lila beleuchtet"
              className="h-56 w-full object-cover object-bottom sm:h-80 lg:sticky lg:top-16 lg:h-[calc(100vh-4rem)] lg:max-h-[64rem] lg:object-[85%_100%]"
            />
          </div>

          <div className="px-4 py-10 sm:px-6 lg:px-12 lg:py-14 xl:px-16">
            <div className="max-w-3xl">
              <h1 className="text-4xl font-extrabold leading-[1.05] tracking-tight text-balance sm:text-5xl xl:text-6xl [font-stretch:112%]">
                Deine Feier im Club Forum
              </h1>
              <p className="mt-5 max-w-[52ch] text-lg leading-relaxed text-haus-matt">
                Bar, Gastraum und Gewölbekeller in der Marktstraße 9, für bis zu 60 Gäste. Ein Abend kostet{" "}
                <strong className="font-semibold text-haus-putz">350 €</strong>, für Schüler und Studenten{" "}
                <strong className="font-semibold text-haus-putz">250 €</strong>.
              </p>
              <div className="mt-10">
                <RentalCalendar />
              </div>
            </div>
          </div>
        </div>

        {/* Räume */}
        <section className="border-t border-haus-balken py-16 md:py-24">
          <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
            <h2 className={heading}>Die Räume</h2>
            <div className="mt-8 grid gap-x-4 gap-y-10 md:mt-10 md:grid-cols-12 md:gap-y-12">
              {ausstattung.map((raum, index) => (
                <button
                  key={raum.title}
                  type="button"
                  onClick={() => setOpenRoom(index)}
                  className={`group block self-start text-left ${focusRing} ${raumLayout[index]?.cell ?? "md:col-span-6"}`}
                >
                  <span className={raum.preview ? "grid grid-cols-2 gap-4 md:grid-cols-[2fr_1fr_1fr]" : "block"}>
                    {raum.images.slice(0, raum.preview ?? 1).map((src, i) => (
                      <img
                        key={src}
                        src={src}
                        alt={i === 0 ? raum.title : `${raum.title} bei einer Feier`}
                        loading="lazy"
                        className={`w-full object-cover transition-[filter] duration-300 group-hover:brightness-110 ${
                          i === 0 ? "col-span-2 md:col-span-1" : ""
                        } ${
                          i > 0 ? "aspect-[4/5] md:aspect-auto md:h-[30rem]" : raumLayout[index]?.image ?? "aspect-[4/3]"
                        }`}
                      />
                    ))}
                  </span>
                  <span className="mt-4 flex items-baseline justify-between gap-4">
                    <span className="text-xl font-bold">{raum.title}</span>
                    {raum.images.length > 1 && (
                      <span className="whitespace-nowrap text-haus-lampe underline decoration-haus-lampe/40 underline-offset-4 group-hover:decoration-haus-lampe">
                        {raum.images.length} Fotos
                      </span>
                    )}
                  </span>
                  <span className="mt-1 block max-w-[52ch] leading-relaxed text-haus-matt">{raum.description}</span>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Preise und Regeln */}
        <section className="border-t border-haus-balken py-16 md:py-24">
          <div className="mx-auto grid max-w-[1400px] gap-16 px-4 sm:px-6 lg:grid-cols-[5fr_7fr] lg:gap-20 lg:px-8">
            <div>
              <h2 className={heading}>Preise</h2>
              <dl className="mt-6">
                {preise.map(({ label, value }) => (
                  <div key={label} className="flex items-baseline justify-between gap-6 border-b border-haus-balken py-4">
                    <dt className="text-lg">{label}</dt>
                    <dd className="whitespace-nowrap text-2xl font-bold tabular-nums">{value}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-6 max-w-[48ch] leading-relaxed text-haus-matt">
                Das Forum ist ehrenamtlich und non-profit, von jungen Menschen für junge Menschen. Deshalb können wir
                den Preis so niedrig halten.
              </p>
            </div>

            <div>
              <h2 className={heading}>Was du wissen musst</h2>
              <dl className="mt-6">
                {regeln.map(({ label, text }) => (
                  <div key={label} className="border-b border-haus-balken py-4 sm:grid sm:grid-cols-[10rem_1fr] sm:gap-6">
                    <dt className="text-lg font-semibold">{label}</dt>
                    <dd className="mt-1 max-w-[56ch] text-lg leading-relaxed text-haus-matt sm:mt-0">{text}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-10 text-lg">Passt alles? Dann schreib uns, wann und was du feiern willst.</p>
              <Link
                to="/kontakt"
                className={`mt-5 inline-flex h-12 items-center bg-accent-primary px-7 font-semibold text-white transition-colors hover:bg-accent-tertiary ${focusRing}`}
              >
                Mietanfrage schreiben
              </Link>
            </div>
          </div>
        </section>
      </div>

      <Lightbox
        open={openRoom > -1}
        close={() => setOpenRoom(-1)}
        slides={openRoom > -1 ? ausstattung[openRoom].images.map((src) => ({ src })) : []}
      />
    </Layout>
  );
};

export default LocationMieten;
