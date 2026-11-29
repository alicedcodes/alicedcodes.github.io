import { createMemo } from "solid-js";
import "./App.css";
import { createClock } from "./primitives/create-clock";

const TIME_ZONE = "Australia/Brisbane";

const timeFormat = new Intl.DateTimeFormat(navigator.language, {
  timeZone: TIME_ZONE,
  timeStyle: "short",
});
const dayFormat = new Intl.DateTimeFormat(navigator.language, {
  timeZone: TIME_ZONE,
  weekday: "long",
});

export default function App() {
  const now = createClock();

  const timeAndDay = createMemo(() => {
    const n = now();
    return `${timeFormat.format(n)} on ${dayFormat.format(n)}`;
  });

  return (
    <>
      <h1>
        <a href="https://www.github.com/alicedcodes">
          <img
            src="https://www.github.com/alicedcodes.png"
            class="inline h-lh rounded-full align-bottom"
          />
        </a>{" "}
        Hey, I'm Alice...
      </h1>

      <p class="text-xl">
        An amateur programmer from <b>Brisbane, Australia</b>, where it's <b>{timeAndDay()}</b>.
      </p>

      <p>
        I write websites in <b>TypeScript</b>, alongside <b>SolidJS and TailwindCSS</b> for more
        complex websites.
      </p>

      <hr />

      <h2>Projects I've worked on</h2>

      <h3>
        <a href="https://alicedcodes.github.io/infinite-minesweeper">Infinite Minesweeper</a>
      </h3>

      <img
        src="https://alicedcodes.github.io/infinite-minesweeper/preview.png"
        class="project-image md:float-right md:mb-2 md:ml-2"
      />

      <p>
        An infinite game of Minesweeper I made because I was unhappy with the other options. It's
        playable offline as a PWA and designed to be fast with a small memory footprint (usually
        around 1.4 MiB), while having a modern look and feel.
      </p>
    </>
  );
}
