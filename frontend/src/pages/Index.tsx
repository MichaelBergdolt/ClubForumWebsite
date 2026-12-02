import { Link } from "react-router-dom";
import Layout from "@/components/Layout";
import NextEventHint from "@/components/NextEventHint";
import StartLink from "@/components/StartLink";
import { pastEvents } from "@/data/events";

const heading = "text-3xl font-extrabold tracking-tight text-balance md:text-4xl [font-stretch:112%]";
const focusRing =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-haus-lampe";
const textLink = `font-semibold text-haus-lampe underline decoration-haus-lampe/40 underline-offset-4 transition-colors hover:decoration-haus-lampe ${focusRing}`;

const Index = () => {
  return (
    <Layout>
      <div className="bg-haus-grund font-display text-haus-putz selection:bg-haus-lampe selection:text-haus-grund">
        {/* Haustür */}
        <section className="lg:grid lg:min-h-[min(calc(100vh-4rem),60rem)] lg:grid-cols-[7fr_5fr]">
          <div className="lg:order-2 lg:relative">
            <img
              src="/images/location/Eingang.jpg"
              alt="Abends vor der Tür in der Marktstraße 9, das Haus ist grün und rot beleuchtet"
              className="h-72 w-full object-cover object-[50%_52%] sm:h-96 lg:absolute lg:inset-0 lg:h-full lg:object-[75%_60%]"
            />
          </div>

          <div className="flex flex-col justify-center px-4 py-12 sm:px-6 lg:px-12 lg:py-16 2xl:px-20">
            <h1 className="text-5xl font-extrabold leading-[0.98] tracking-tight sm:text-7xl xl:text-8xl [font-stretch:118%]">
              Club Forum <span className="block">Böblingen</span>
            </h1>
            <p className="mt-7 max-w-[50ch] text-lg leading-relaxed text-haus-matt md:text-xl md:leading-relaxed">
              Ein Fachwerkhaus mit Bar und Gewölbekeller in der Marktstraße{"\u00a0"}9. Hier feiern wir, und hier kannst du
              feiern: auf unseren Events oder auf deiner eigenen Party.
            </p>
            <div className="mt-10 max-w-2xl border-t border-haus-balken">
              <NextEventHint />
              <StartLink
                to="/location-mieten"
                title="Forum mieten"
                text="350 € pro Abend, freie Termine stehen im Kalender"
              />
            </div>
          </div>
        </section>

        {/* Letzte Events */}
        <section className="border-t border-haus-balken py-16 md:py-24">
          <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
            <div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2">
              <h2 className={heading}>Zuletzt bei uns</h2>
              <Link to="/events" className={textLink}>
                Alle Events und Fotos
              </Link>
            </div>
            <ul className="mt-8 grid grid-cols-2 gap-x-4 gap-y-8 md:mt-10 md:grid-cols-[2fr_1fr_1fr]">
              {pastEvents.slice(0, 3).map((event, index) => (
                <li key={event.title} className={index === 0 ? "col-span-2 md:col-span-1" : ""}>
                  <Link to="/events" className={`group block ${focusRing}`}>
                    <img
                      src={index === 0 ? event.images[0] : event.portraitImage ?? event.images[0]}
                      alt=""
                      loading="lazy"
                      className={`w-full object-cover transition-[filter] duration-300 group-hover:brightness-110 md:aspect-auto md:h-[22rem] lg:h-[28rem] ${
                        index === 0 ? "aspect-[4/3]" : "aspect-[4/5]"
                      }`}
                    />
                    <span className="mt-3 block text-lg font-bold md:text-xl">{event.title}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Mieten */}
        <section className="border-t border-haus-balken lg:grid lg:grid-cols-[7fr_5fr]">
          <img
            src="/images/location/Bar/Bar_4.jpg"
            alt="Die Bar im Forum"
            loading="lazy"
            className="aspect-[4/3] w-full object-cover lg:aspect-auto lg:h-[36rem]"
          />
          <div className="flex flex-col justify-center px-4 py-14 sm:px-6 lg:px-12 xl:px-16">
            <h2 className={heading}>Deine Party im Forum</h2>
            <p className="mt-5 max-w-[46ch] text-lg leading-relaxed text-haus-matt">
              Für deinen Geburtstag oder eine andere private Feier bekommst du Bar, Gastraum und Gewölbekeller für bis
              zu 60 Leute, mitten in der Stadt.
            </p>
            <p className="mt-4 max-w-[46ch] text-lg leading-relaxed text-haus-matt">
              Ein Abend kostet <strong className="font-semibold text-haus-putz">350 €</strong>, für Schüler und
              Studenten <strong className="font-semibold text-haus-putz">250 €</strong>.
            </p>
            <Link
              to="/location-mieten"
              className={`mt-8 inline-flex h-12 items-center self-start bg-accent-primary px-7 font-semibold text-white transition-colors hover:bg-accent-tertiary ${focusRing}`}
            >
              Freie Termine ansehen
            </Link>
          </div>
        </section>

        {/* Team */}
        <section className="border-t border-haus-balken py-16 md:py-24">
          <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
            <img
              src="/images/Forum_Team.jpg"
              alt="Das Team vom Club Forum auf einer Bank im Hof"
              loading="lazy"
              className="aspect-[4/3] w-full object-cover object-[50%_45%] md:aspect-[2/1]"
            />
            <div className="mt-10 grid gap-12 md:grid-cols-[1fr_16rem] md:gap-16 lg:grid-cols-[1fr_20rem]">
              <div>
                <h2 className={heading}>Wir sind das Forum</h2>
                <div className="mt-5 max-w-[62ch] space-y-5 text-lg leading-relaxed text-haus-matt">
                  <p>
                    Das Forum gibt es seit 1980. Heute machen es junge, ehrenamtliche Böblinger*innen für junge Leute:
                    offene Barabende, Halloween und jedes Jahr die OFTAS.
                  </p>
                  <p>
                    Du willst mitmachen, bei Events helfen oder hast selbst eine Idee für eine Party? Komm auf ein Bier
                    vorbei und quatsch uns an. Wir freuen uns über neue Gesichter.
                  </p>
                </div>
                <p className="mt-6 flex flex-wrap gap-x-8 gap-y-3 text-lg">
                  <Link to="/kontakt" className={textLink}>
                    Schreib uns
                  </Link>
                  <a
                    href="https://www.instagram.com/club_forumbb"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={textLink}
                  >
                    @club_forumbb auf Instagram
                  </a>
                </p>
              </div>
              <figure className="max-w-xs">
                <img
                  src="/images/events/past_events/forum_fortyfive_2025/forum_fortyfive_2.jpeg"
                  alt="Altes gelbes Club-Forum-Programm für ein Konzert am 12. September 1987"
                  loading="lazy"
                  className="aspect-[4/5] w-full object-cover"
                />
                <figcaption className="mt-3 text-haus-matt">Aus dem Archiv: Konzert auf dem Marktplatz, 1987</figcaption>
              </figure>
            </div>
          </div>
        </section>
      </div>
    </Layout>
  );
};

export default Index;
