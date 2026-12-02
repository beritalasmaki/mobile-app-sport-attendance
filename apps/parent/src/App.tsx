import { useMemo } from "react";
import { createHomeData } from "@club-coach/shared";
import { useTheme } from "./useTheme";
import { HeroBackground, StatusBar } from "./components/HeroBackground";
import { Sticker } from "./components/Sticker";
import { SheetTexture } from "./components/SheetTexture";
import { Avatar, Crest, Selector } from "./components/Selector";
import { NextEventCard } from "./components/NextEventCard";
import { QuickTiles } from "./components/QuickTiles";
import { BottomBar } from "./components/BottomBar";
import { ThemeSwitcher } from "./components/ThemeSwitcher";

export function App() {
  const now = useMemo(() => new Date(), []);
  const data = useMemo(() => createHomeData(now), [now]);
  const { theme, setTheme, mode, setMode, themes } = useTheme(data.club.theme);

  return (
    <div className="stage">
      <div className="phone">
        <main className="screen">
          <header className="hero">
            <HeroBackground />
            <StatusBar />
          </header>
          <div className="sheet">
            <SheetTexture />
            <Sticker />
            <div className="sheet-body">
              <Selector
                ariaLabel={`Valittu henkilö: ${data.child.firstName} ${data.child.lastName}. Vaihda henkilöä`}
                leading={<Avatar initial={data.child.firstName[0]} />}
                label={`${data.child.firstName} ${data.child.lastName}`}
              />
              <Selector
                ariaLabel={`Valittu seura: ${data.club.name}, ${data.club.team}. Vaihda seuraa`}
                leading={<Crest />}
                label={data.club.name}
                sublabel={data.club.team}
              />
              <NextEventCard event={data.nextEvent} now={now} />
              <QuickTiles />
            </div>
          </div>
        </main>
        <BottomBar unread={data.unreadMessages} />
        <div className="home-zone" aria-hidden="true"><span /></div>
      </div>
      <ThemeSwitcher theme={theme} mode={mode} themes={themes} setTheme={setTheme} setMode={setMode} />
    </div>
  );
}
