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
export interface HomeData { child: Child; club: Club; nextEvent: ClubEvent; unreadMessages: number }
