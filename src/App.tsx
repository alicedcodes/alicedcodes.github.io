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
            class="h-lh inline rounded-full align-bottom"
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
    </>
  );
}
