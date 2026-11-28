import { createSignal, onSettled, type Accessor } from "solid-js";

const msToNextMinute = (t: number) => 60_000 - (t % 60_000);

export function createClock(): Accessor<number> {
  const [time, setTime] = createSignal(Date.now());

  onSettled(() => {
    let timeout: number;

    const tick = () => {
      const t = Date.now();
      setTime(t);
      timeout = setTimeout(tick, msToNextMinute(t));
    };

    const onVisibility = () => {
      clearTimeout(timeout);
      if (!document.hidden) tick();
    };

    timeout = setTimeout(tick, msToNextMinute(Date.now()));
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      clearTimeout(timeout);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  });

  return time;
}
