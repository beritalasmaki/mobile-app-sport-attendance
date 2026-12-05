import { useEffect, useMemo, useRef, useState } from "react";
import { createEvents, createRegistrations, createHomeData, type Rsvp, type ThemeId } from "@club-coach/shared";
import type { Platform, Route } from "../routes";
import { HeroBackground } from "./HeroBackground";
import { Sticker } from "./Sticker";
import { RegistrationsScreen } from "./RegistrationsScreen";
import { personVariant } from "./Person";
import { SheetTexture } from "./SheetTexture";
import { Avatar, Crest, Selector } from "./Selector";
import { NextEventCard } from "./NextEventCard";
import { QuickTiles } from "./QuickTiles";
import { BottomBar } from "./BottomBar";
import { EventsScreen } from "./EventsScreen";
import { EventDetailScreen, type DetailTab } from "./EventDetailScreen";
import { MemberCardScreen } from "./MemberCardScreen";
import { SystemBar } from "./SystemBar";
import { Onboarding } from "./Onboarding";

const HASH_ROUTES: Record<string, Route> = { "#/events": "events", "#/home": "home", "#/cards": "cards", "#/registrations": "registrations", "#/event": "event", "#/event/messages": "event" };
const fromHash = (): Route | null => HASH_ROUTES[window.location.hash] ?? null;
const detailTabFromHash = (): DetailTab => (window.location.hash === "#/event/messages" ? "messages" : "info");
/** A deep link (#/home, #/events) skips the onboarding; otherwise every phone starts with it. */
const startsWithOnboarding = () => fromHash() === null;

/** One phone: system bars (decorative, wide screens only) around the app. Each phone keeps its own state. */
export function Phone({ platform, initial, onTheme }: { platform: Platform; initial: Route; onTheme: (t: ThemeId) => void }) {
  const now = useMemo(() => new Date(), []);
  const data = useMemo(() => createHomeData(now), [now]);
  const [childId, setChildId] = useState(data.child.id);
  const member = data.children.find((c) => c.id === childId) ?? data.children[0];
  const child = member;
  const [clubId, setClubId] = useState(data.club.id);
  const club = member.clubs.find((c) => c.id === clubId) ?? member.clubs[0];
  // Picking a club changes the colour theme; picking another child switches to their first club.
  const pickClub = (id: string) => { const c = member.clubs.find((x) => x.id === id); if (c) { setClubId(c.id); onTheme(c.theme); } };
  const pickContext = (childId: string, cid: string) => { const m = data.children.find((x) => x.id === childId); const c = m?.clubs.find((x) => x.id === cid); if (m && c) { setChildId(m.id); setClubId(c.id); onTheme(c.theme); } };
  const pickChild = (id: string) => { const m = data.children.find((x) => x.id === id); if (m) { setChildId(m.id); setClubId(m.clubs[0].id); onTheme(m.clubs[0].theme); } };
  // Events belong to the selected club/team; each team keeps its own sign-ups.
  const [eventsByClub, setEventsByClub] = useState<Record<string, ReturnType<typeof createEvents>>>({});
  const events = eventsByClub[club.id] ?? createEvents(now, club.team);
  const setEvents = (fn: (l: typeof events) => typeof events) => setEventsByClub((m) => ({ ...m, [club.id]: fn(m[club.id] ?? createEvents(now, club.team)) }));
  const [eventId, setEventId] = useState("");
  const [fullScreen, setFullScreen] = useState(false);
  const [registrations, setRegistrations] = useState(() => createRegistrations());
  const openEvent = (id: string) => { setEventId(id); setRoute("event"); };
  const [onboarding, setOnboarding] = useState(startsWithOnboarding);
  const [route, setRoute] = useState<Route>(() => (platform === "ios" ? fromHash() : null) ?? initial);
  // The hero grows and shrinks with the screen (the effect re-runs when the hero mounts: route change or onboarding done); the player sticker scales with it so the head never leaves the screen.
  const heroRef = useRef<HTMLElement>(null);
  const [stickerScale, setStickerScale] = useState(1);
  useEffect(() => {
    const el = heroRef.current;
    if (!el) return;
    // The head must stay clear of the status bar / camera island: top of the head sits at least 24 px below the safe area.
    const probe = document.createElement("div");
    probe.style.cssText = "position:absolute;visibility:hidden;height:var(--safe-top)";
    el.appendChild(probe);
    const ro = new ResizeObserver(() => setStickerScale(Math.max(0.5, Math.min(1, (el.clientHeight + 36 - probe.offsetHeight - 24) / 208))));
    ro.observe(el);
    return () => { ro.disconnect(); probe.remove(); };
  }, [route, onboarding]);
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
              <HeroBackground theme={club.theme} sport={club.sport} />
            </header>
            <div className="sheet">
              <SheetTexture />
              <Sticker scale={stickerScale} variant={personVariant(child.firstName)} />
              <div className="sheet-body">
                <Selector ariaLabel={`Valittu henkilö: ${child.firstName} ${child.lastName}. Vaihda henkilöä`} menuLabel="Valitse henkilö" value={child.id} onChange={pickChild}
                  options={data.children.map((c) => ({ id: c.id, label: `${c.firstName} ${c.lastName}`, leading: <Avatar variant={personVariant(c.firstName)} /> }))} />
                <Selector ariaLabel={`Valittu seura: ${club.name}, ${club.team}. Vaihda seuraa`} menuLabel="Valitse seura" value={club.id} onChange={pickClub}
                  options={member.clubs.map((c) => ({ id: c.id, label: c.name, sublabel: c.team, leading: <Crest club={c} /> }))} />
                <NextEventCard event={events[0]} now={now} onOpen={() => openEvent(events[0].id)} />
                <QuickTiles onOpen={() => setRoute("registrations")} onCards={() => setRoute("cards")} />
              </div>
            </div>
          </div>
        ) : route === "registrations" ? (
          <div className="route" key="registrations"><RegistrationsScreen items={registrations} onToggle={(id) => setRegistrations((rs) => rs.map((r) => (r.id === id ? { ...r, registered: !r.registered } : r)))} onBack={() => setRoute("home")} /></div>
        ) : route === "cards" ? (
          <div className="route" key="cards"><MemberCardScreen child={child} club={club} onBack={() => setRoute("home")} /></div>
        ) : route === "event" ? (
          <div className="route route--fill" key={`event-${eventId}`}>
            <EventDetailScreen event={events.find((e) => e.id === eventId) ?? events[0]} childName={child.firstName} initialTab={detailTabFromHash()} onBack={() => setRoute("events")} onRsvp={onRsvp} onFullScreen={setFullScreen} />
          </div>
        ) : (
          <div className="route" key="events"><EventsScreen child={member} club={club} members={data.children} onPick={pickContext} events={events} onRsvp={onRsvp} onOpen={openEvent} /></div>
        )}
      </main>
      {toast && (
        <div className="toast" role="status" key={toast.id}>
          <span>{toast.text}</span>
          <button type="button" onClick={toast.undo}>Kumoa</button>
        </div>
      )}
      {!onboarding && !(route === "event" && fullScreen) && <BottomBar unread={data.unreadMessages} route={route === "cards" || route === "registrations" ? "home" : route === "event" ? "events" : route} onNavigate={setRoute} />}
      <div className="home-zone" aria-hidden="true"><span /></div>
    </div>
  );
}
