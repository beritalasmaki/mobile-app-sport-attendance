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
import { SystemBar } from "./SystemBar";

const fromHash = (): Route | null => (window.location.hash === "#/events" ? "events" : window.location.hash === "#/home" ? "home" : null);

/** One phone: system bars (decorative, wide screens only) around the app. Each phone keeps its own state. */
export function Phone({ platform, initial }: { platform: Platform; initial: Route }) {
  const now = useMemo(() => new Date(), []);
  const data = useMemo(() => createHomeData(now), [now]);
  const [events, setEvents] = useState(() => createEvents(now));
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
  const onRsvp = (id: string, value: Rsvp) =>
    setEvents((list) => list.map((e) => (e.id === id ? { ...e, rsvp: e.rsvp === value ? null : value } : e)));

  return (
    <div className={`phone phone--${platform}`} data-route={route}>
      <SystemBar platform={platform} />
      <main className="screen">
        {route === "home" ? (
          <>
            <header className="hero" ref={heroRef}>
              <HeroBackground />
            </header>
            <div className="sheet">
              <SheetTexture />
              <Sticker scale={stickerScale} />
              <div className="sheet-body">
                <Selector ariaLabel={`Valittu henkilö: ${data.child.firstName} ${data.child.lastName}. Vaihda henkilöä`} leading={<Avatar />} label={`${data.child.firstName} ${data.child.lastName}`} />
                <Selector ariaLabel={`Valittu seura: ${data.club.name}, ${data.club.team}. Vaihda seuraa`} leading={<Crest />} label={data.club.name} sublabel={data.club.team} />
                <NextEventCard event={data.nextEvent} now={now} />
                <QuickTiles />
              </div>
            </div>
          </>
        ) : (
          <EventsScreen child={data.child} events={events} onRsvp={onRsvp} />
        )}
      </main>
      <BottomBar unread={data.unreadMessages} route={route} onNavigate={setRoute} />
      <div className="home-zone" aria-hidden="true"><span /></div>
    </div>
  );
}
