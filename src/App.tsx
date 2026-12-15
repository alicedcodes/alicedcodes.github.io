import { createMemo, onSettled } from "solid-js";

import "./App.css";
import { createClock } from "./primitives/create-clock";

const LOCALE = "en-AU";
const TIME_ZONE = "Australia/Brisbane";

const timeFormat = new Intl.DateTimeFormat(LOCALE, { timeZone: TIME_ZONE, timeStyle: "short" });
const weekDayFormat = new Intl.DateTimeFormat(LOCALE, { timeZone: TIME_ZONE, weekday: "long" });
const dayFormat = new Intl.DateTimeFormat(LOCALE, { timeZone: TIME_ZONE, day: "numeric" });

const ordinalRules = new Intl.PluralRules(LOCALE, { type: "ordinal" });
const ordinalSuffixes: Partial<Record<Intl.LDMLPluralRule, string>> = {
  one: "st",
  two: "nd",
  few: "rd",
};

const ordinal = (n: number) => `${n}${ordinalSuffixes[ordinalRules.select(n)] ?? "th"}`;

export default function App() {
  const now = createClock();

  const timeAndDay = createMemo(() => {
    const n = now();
    const day = Number(dayFormat.format(n));
    return `${timeFormat.format(n)} on ${weekDayFormat.format(n)} the ${ordinal(day)}`;
  });

  onSettled(() => {
    const openFromHash = () => {
      const id = decodeURIComponent(location.hash.slice(1));
      if (!id) return;

      const details = document.getElementById(id)?.closest("details");
      if (details) details.open = true;
    };

    openFromHash();
    window.addEventListener("hashchange", openFromHash);
    return () => window.removeEventListener("hashchange", openFromHash);
  });

  return (
    <>
      <main class="mx-auto max-w-4xl p-8 md:p-16">
        <h1>
          <img
            src="https://www.github.com/alicedcodes.png"
            class="inline aspect-square h-lh rounded-sm border border-primary align-bottom"
          />{" "}
          Hey, I'm <b>Alice</b>…
        </h1>

        <p>
          An amateur programmer from <b>Brisbane, Australia</b>, where is it <b>{timeAndDay()}</b>.
        </p>

        <details open>
          <summary>
            <h2 id="professional">Professional</h2>
          </summary>

          <p>
            I write websites in <b>TypeScript</b>, alongside <b>SolidJS and TailwindCSS</b> for more
            complex projects. I also know some <b>Rust</b>. My open-source code is available on{" "}
            <a href="https://www.github.com/alicedcodes">my GitHub account</a>.
          </p>

          <h3>
            <a href="https://alicedcodes.github.io/infinite-minesweeper">Infinite Minesweeper</a>
          </h3>

          <img
            src="https://alicedcodes.github.io/infinite-minesweeper/preview.png"
            class="project-image md:float-right"
          />

          <p>
            An infinite game of Minesweeper I made because I was unhappy with the other options.
            It's playable offline as a PWA, and designed to be fast with a small memory footprint
            while having a modern look and feel.
          </p>
        </details>

        <details>
          <summary>
            <h2 id="personal">Personal</h2>
          </summary>

          <h3>Played Games</h3>

          <p>
            My absolute favourite game of all time is <b>Hollow Knight: Silksong</b>, an incredible
            game with hundreds of hours of playtime and free DLC, for only $30! I'm also a big fan
            of the Pokémon games and <b>Dooz's ROM Hacks</b>, as well as Rhythm Paradise, Slay the
            Spire, and BTD6.
          </p>
        </details>
      </main>
    </>
  );
}
