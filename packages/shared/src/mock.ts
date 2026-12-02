import type { HomeData } from "./types";

/** Fictional data only (no real people, clubs or crests). The next event is always today at 17:30. */
export function createHomeData(now: Date = new Date()): HomeData {
  const start = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 17, 30);
  const end = new Date(start.getTime() + 90 * 60_000);
  return {
    child: { id: "c1", firstName: "Jaakko", lastName: "Jokiperä" },
    club: { id: "k1", name: "Sinitähti FC", team: "Töölö 2017 Siniset", theme: "blue" },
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
