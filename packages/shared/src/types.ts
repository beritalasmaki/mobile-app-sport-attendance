export type ThemeId = "blue" | "pitch" | "yellow";
export type Mode = "light" | "dark";

export interface Child { id: string; firstName: string; lastName: string }
export type Sport = "football" | "hockey";
export type CrestKind = "shield" | "round" | "hex";
export interface Club { id: string; name: string; team: string; theme: ThemeId; crest: CrestKind; sport?: Sport }
/** A child with the clubs/teams they play in; the club decides the colour theme. */
export interface Member extends Child { clubs: Club[] }
export interface ClubEvent {
  id: string;
  title: string;
  start: string; // ISO 8601
  end: string;
  place: string;
}
export interface HomeData { child: Child; club: Club; children: Member[]; nextEvent: ClubEvent; unreadMessages: number }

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

/** Sign-up to a team, camp, tournament or season (not an event: events are single sessions you RSVP to). */
export type RegistrationKind = "camp" | "tournament" | "season";
export interface Registration {
  id: string;
  kind: RegistrationKind;
  title: string;
  /** ISO 8601, last moment to sign up. */
  deadline: string;
  /** Offered by the member's own club (otherwise another club's). */
  ownClub: boolean;
  registered: boolean;
}
