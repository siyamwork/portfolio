"use client";

import { useCallback, useEffect, useRef, useState } from "react";

const SIZE = 36;
const algorithms = ["Insertion", "Selection", "Bubble"] as const;
type Algorithm = (typeof algorithms)[number];
type Step = { order: number[]; hot: number[] };

const sorted = Array.from({ length: SIZE }, (_, i) => i);

function* sort(kind: Algorithm, input: number[]): Generator<Step> {
  const a = [...input];
  const swap = (i: number, j: number) => {
    [a[i], a[j]] = [a[j], a[i]];
  };
  if (kind === "Insertion") {
    for (let i = 1; i < a.length; i++)
      for (let j = i; j > 0 && a[j - 1] > a[j]; j--) {
        swap(j - 1, j);
        yield { order: [...a], hot: [a[j - 1]] };
      }
  } else if (kind === "Selection") {
    for (let i = 0; i < a.length - 1; i++) {
      let min = i;
      for (let j = i + 1; j < a.length; j++) {
        if (a[j] < a[min]) min = j;
        if (j % 3 === 0) yield { order: [...a], hot: [a[j], a[min]] };
      }
      swap(i, min);
      yield { order: [...a], hot: [a[i]] };
    }
  } else {
    for (let end = a.length - 1; end > 0; end--)
      for (let j = 0; j < end; j++)
        if (a[j] > a[j + 1]) {
          swap(j, j + 1);
          yield { order: [...a], hot: [a[j + 1]] };
        }
  }
}

/** The three sorts from the Sorting-Algorithms repository, drawn as they run. */
export function Sorter() {
  const [kind, setKind] = useState<Algorithm>("Insertion");
  const [step, setStep] = useState<Step>({ order: sorted, hot: [] });
  const [running, setRunning] = useState(false);
  const raf = useRef(0);
  const root = useRef<HTMLDivElement>(null);

  const run = useCallback((k: Algorithm) => {
    cancelAnimationFrame(raf.current);
    const start = [...sorted];
    for (let i = start.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [start[i], start[j]] = [start[j], start[i]];
    }
    setStep({ order: start, hot: [] });
    setRunning(true);
    const steps = sort(k, start);
    const from = performance.now() + 500;
    let done = 0;
    const tick = (now: number) => {
      const due = Math.max(0, Math.floor((now - from) / 11));
      let latest: Step | undefined;
      while (done < due) {
        const next = steps.next();
        if (next.done) {
          setStep({ order: sorted, hot: [] });
          setRunning(false);
          return;
        }
        latest = next.value;
        done++;
      }
      if (latest) setStep(latest);
      raf.current = requestAnimationFrame(tick);
    };
    raf.current = requestAnimationFrame(tick);
  }, []);

  useEffect(() => {
    const el = root.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        run("Insertion");
      },
      { threshold: 0.6 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf.current);
    };
  }, [run]);

  return (
    <div className="sorter" ref={root}>
      <div className="bars" role="img" aria-label={`Bars being ordered by ${kind.toLowerCase()} sort`}>
        {step.order.map((v, i) => (
          <span
            key={v}
            data-hot={step.hot.includes(v) || undefined}
            style={{
              height: `${8 + (v / (SIZE - 1)) * 92}%`,
              left: `${(i / SIZE) * 100}%`,
              width: `${100 / SIZE}%`,
            }}
          />
        ))}
      </div>
      <div className="sorter-controls">
        <fieldset>
          <legend className="sr-only">Sorting algorithm</legend>
          <div className="segments dark">
            {algorithms.map((k) => (
              <label key={k}>
                <input
                  type="radio"
                  name="algorithm"
                  checked={kind === k}
                  onChange={() => {
                    setKind(k);
                    run(k);
                  }}
                />
                <span>{k}</span>
              </label>
            ))}
          </div>
        </fieldset>
        <button type="button" className="button" onClick={() => run(kind)}>
          {running ? "Restart" : "Shuffle and sort"}
        </button>
      </div>
    </div>
  );
}
