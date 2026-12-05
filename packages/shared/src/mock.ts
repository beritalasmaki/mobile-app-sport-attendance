import type { Registration, Club, EventItem, HomeData } from "./types";

const SININEN: Club = { id: "k1", name: "Sinitähti FC", team: "Töölö 2017 Siniset", theme: "blue", crest: "shield", sport: "football" };
const VIHREA: Club = { id: "k2", name: "Kotka United", team: "Kotka 2017 Vihreät", theme: "pitch", crest: "round", sport: "football" };
const KELTAINEN: Club = { id: "k3", name: "Auringonnousu FC", team: "Vantaa 2015 Keltaiset", theme: "yellow", crest: "hex", sport: "hockey" };

/** Fictional data only (no real people, clubs or crests). The next event is always today at 17:30. */
export function createHomeData(now: Date = new Date()): HomeData {
  const start = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 17, 30);
  const end = new Date(start.getTime() + 90 * 60_000);
  return {
    child: { id: "c1", firstName: "Jaakko", lastName: "Jokiperä" },
    club: SININEN,
    children: [
      { id: "c1", firstName: "Jaakko", lastName: "Jokiperä", clubs: [SININEN, VIHREA] },
      { id: "c2", firstName: "Aino", lastName: "Jokiperä", clubs: [{ ...SININEN, id: "k4", team: "Töölö 2015 Siniset" }, KELTAINEN] },
      { id: "c3", firstName: "Sami", lastName: "Virtanen", clubs: [{ ...VIHREA, id: "k5", team: "Kotka 2016 Vihreät" }] },
      { id: "c4", firstName: "Lea", lastName: "Virtanen", clubs: [{ ...KELTAINEN, id: "k6", team: "Vantaa 2014 Keltaiset" }, { ...SININEN, id: "k7", team: "Töölö 2014 Siniset" }] },
      { id: "c5", firstName: "Samuel", lastName: "Heikkinen", clubs: [{ ...SININEN, id: "k8", team: "Töölö 2016 Siniset" }] },
      { id: "c6", firstName: "Lilja", lastName: "Heikkinen", clubs: [{ ...VIHREA, id: "k9", team: "Kotka 2014 Vihreät" }, { ...KELTAINEN, id: "k10", team: "Vantaa 2016 Keltaiset" }] },
    ],
    nextEvent: {
      id: "e1",
      title: "Miniklubi-18 harjoitukset ja pelianalyysi tekonurmella",
      start: start.toISOString(),
      end: end.toISOString(),
      place: "Saharan tekonurmikenttä, pohjoissisäänkäynti",
    },
    unreadMessages: 3,
  };
}

const day = (now: Date, offset: number, h: number, m: number, minutes: number) => {
  const s = new Date(now.getFullYear(), now.getMonth(), now.getDate() + offset, h, m);
  return { start: s.toISOString(), end: new Date(s.getTime() + minutes * 60_000).toISOString() };
};

/** Fictional events relative to "now", sorted by start. Long titles on purpose, to expose truncation. */
export function createEvents(now: Date = new Date(), team: string = "Töölö 2017 Siniset"): EventItem[] {
  const own = team;
  const place = "Saharan tekonurmikenttä, kenttä 2";
  const list: EventItem[] = [
    { id: "e1", type: "training", title: "Miniklubi-18 harjoitukset ja pelianalyysi tekonurmella", team: own, ...day(now, 0, 17, 30, 90), place: "Saharan tekonurmikenttä, pohjoissisäänkäynti", going: 8, capacity: 12, rsvp: "going", ownTeam: true },
    { id: "e2", type: "match", title: "Turnausottelu: Esimerkki United vs Sinitähti FC", team: own, ...day(now, 2, 10, 0, 90), place, going: 8, capacity: 12, rsvp: null, ownTeam: true },
    { id: "e3", type: "training", title: "Kuntopiiri ja palauttava venyttely", team: own, ...day(now, 3, 11, 0, 60), place, going: 6, capacity: 12, rsvp: null, ownTeam: true },
    { id: "e4", type: "training", title: "Torjuntaharjoitus maalivahdeille ja puolustajille", team: own, ...day(now, 6, 17, 30, 75), place, going: 5, capacity: 12, rsvp: "no", ownTeam: true },
    { id: "e5", type: "match", title: `Harjoitusottelu: ${own} vs Esimerkki Valkoiset`, team: own, ...day(now, 9, 12, 0, 90), place, going: 10, capacity: 12, rsvp: null, ownTeam: true },
    { id: "e6", type: "training", title: "Syysleirin infotilaisuus vanhemmille", team: "Töölö 2016 Valkoiset", ...day(now, 4, 18, 0, 60), place: "Seurataloni, kerhohuone", going: 14, capacity: 40, rsvp: null, ownTeam: false },
    { id: "e7", type: "match", title: "Sarjaottelu: Töölö 2016 Valkoiset vs Esimerkki Rangers", team: "Töölö 2016 Valkoiset", ...day(now, 7, 9, 30, 90), place, going: 11, capacity: 14, rsvp: null, ownTeam: false },
  ];
  return list.sort((a, b) => a.start.localeCompare(b.start));
}

/** Open and joined sign-ups (teams, camps, tournaments); deadlines are fixed so the prototype reads the same every day. */
export function createRegistrations(): Registration[] {
  return [
    { id: "r1", kind: "camp", title: "Talvileiri 2027 · P2016", deadline: "2026-12-14T23:59:00", ownClub: true, registered: false },
    { id: "r2", kind: "tournament", title: "Halliturnaus · Töölö 2017 Siniset", deadline: "2026-12-18T23:59:00", ownClub: true, registered: false },
    { id: "r3", kind: "season", title: "Kevätkausi · T2016", deadline: "2027-01-11T23:59:00", ownClub: true, registered: false },
    { id: "r4", kind: "camp", title: "Syysleiri 2026 · Töölö 2017 Siniset", deadline: "2026-11-20T23:59:00", ownClub: true, registered: true },
    { id: "r5", kind: "season", title: "Futsal-kerho · Kotka 2017", deadline: "2026-12-20T23:59:00", ownClub: false, registered: false },
  ];
}
