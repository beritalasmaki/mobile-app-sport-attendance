import { useEffect, useMemo, useRef, useState } from "react";
import { createEvents, createHomeData, type Rsvp } from "@club-coach/shared";
import type { Platform, Route } from "../routes";
import { HeroBackground } from "./HeroBackground";
import { Sticker } from "./Sticker";
import { SheetTexture } from "./SheetTexture";
import { Avatar, Crest, Selector } from "./Selector";
import { NextEventCard } from "./NextEventCard";
import { QuickTiles } from "./QuickTiles";
import { BottomBar } from "./BottomBar";
import { EventsScreen } from "./EventsScreen";
import { MemberCardScreen } from "./MemberCardScreen";
import { SystemBar } from "./SystemBar";
import { Onboarding } from "./Onboarding";

const fromHash = (): Route | null => (window.location.hash === "#/events" ? "events" : window.location.hash === "#/home" ? "home" : window.location.hash === "#/cards" ? "cards" : null);
/** A deep link (#/home, #/events) skips the onboarding; otherwise every phone starts with it. */
const startsWithOnboarding = () => fromHash() === null;

/** One phone: system bars (decorative, wide screens only) around the app. Each phone keeps its own state. */
export function Phone({ platform, initial }: { platform: Platform; initial: Route }) {
  const now = useMemo(() => new Date(), []);
  const data = useMemo(() => createHomeData(now), [now]);
  const [events, setEvents] = useState(() => createEvents(now));
  const [onboarding, setOnboarding] = useState(startsWithOnboarding);
  const [route, setRoute] = useState<Route>(() => (platform === "ios" ? fromHash() : null) ?? initial);
  // The hero grows and shrinks with the screen; the player sticker scales with it so the head never leaves the screen.
  const heroRef = useRef<HTMLElement>(null);
  const [stickerScale, setStickerScale] = useState(1);
  useEffect(() => {
    const el = heroRef.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setStickerScale(Math.max(0.5, Math.min(1, (el.clientHeight - el.offsetTop) / 236))));
    ro.observe(el);
    return () => ro.disconnect();
  }, [route]);
  const [toast, setToast] = useState<{ id: string; text: string; undo: () => void } | null>(null);
  useEffect(() => {
    if (!toast) return;
    const t = window.setTimeout(() => setToast(null), 3500);
    return () => window.clearTimeout(t);
  }, [toast]);
  const onRsvp = (id: string, value: Rsvp) => {
    const before = events.find((e) => e.id === id)?.rsvp ?? null;
    const after = before === value ? null : value;
    const apply = (r: Rsvp | null) => setEvents((list) => list.map((e) => (e.id === id ? { ...e, rsvp: r } : e)));
    apply(after);
    setToast({
      id: `${id}-${Date.now()}`,
      text: after === "going" ? "Ilmoittauduit tapahtumaan" : after === "no" ? "Merkitty: et osallistu" : "Vastaus poistettu",
      undo: () => { apply(before); setToast(null); },
    });
  };

  return (
    <div className={`phone phone--${platform}`} data-route={onboarding ? "onboarding" : route}>
      <SystemBar platform={platform} />
      <main className="screen">
        {onboarding ? (
          <Onboarding onDone={() => { setRoute("home"); setOnboarding(false); }} />
        ) : route === "home" ? (
          <div className="route" key="home">
            <header className="hero" ref={heroRef}>
              <HeroBackground />
            </header>
            <div className="sheet">
              <SheetTexture />
              <Sticker scale={stickerScale} />
              <div className="sheet-body">
                <Selector ariaLabel={`Valittu henkilö: ${data.child.firstName} ${data.child.lastName}. Vaihda henkilöä`} leading={<Avatar />} label={`${data.child.firstName} ${data.child.lastName}`} />
                <Selector ariaLabel={`Valittu seura: ${data.club.name}, ${data.club.team}. Vaihda seuraa`} leading={<Crest />} label={data.club.name} sublabel={data.club.team} />
                <NextEventCard event={data.nextEvent} now={now} onOpen={() => setRoute("events")} />
                <QuickTiles onOpen={() => setRoute("events")} onCards={() => setRoute("cards")} />
              </div>
            </div>
          </div>
        ) : route === "cards" ? (
          <div className="route" key="cards"><MemberCardScreen child={data.child} club={data.club} onBack={() => setRoute("home")} /></div>
        ) : (
          <div className="route" key="events"><EventsScreen child={data.child} events={events} onRsvp={onRsvp} /></div>
        )}
      </main>
      {toast && (
        <div className="toast" role="status" key={toast.id}>
          <span>{toast.text}</span>
          <button type="button" onClick={toast.undo}>Kumoa</button>
        </div>
      )}
      {!onboarding && <BottomBar unread={data.unreadMessages} route={route === "cards" ? "home" : route} onNavigate={setRoute} />}
      <div className="home-zone" aria-hidden="true"><span /></div>
    </div>
  );
}
