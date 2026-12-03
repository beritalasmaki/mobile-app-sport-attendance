export type ThemeId = "blue" | "pitch" | "yellow";
export type Mode = "light" | "dark";

export interface Child { id: string; firstName: string; lastName: string }
export interface Club { id: string; name: string; team: string; theme: ThemeId }
export interface ClubEvent {
  id: string;
  title: string;
  start: string; // ISO 8601
  end: string;
  place: string;
}
export interface HomeData { child: Child; club: Club; children: Child[]; clubs: Club[]; nextEvent: ClubEvent; unreadMessages: number }

export type EventType = "training" | "match";
export type Rsvp = "going" | "no";
export interface EventItem extends ClubEvent {
  type: EventType;
  team: string;
  going: number; // confirmed by others (the user's own answer is added on top)
  capacity: number;
  rsvp: Rsvp | null;
  /** true when the event belongs to the selected child's team (tabs Tulevat / Omat), false for other teams (Muut). */
  ownTeam: boolean;
}
