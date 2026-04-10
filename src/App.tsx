import { Fragment, useEffect, useRef, useState } from "react";

const tickerItems = [
  { lane: "Shanghai → Los Angeles", change: "↓ -12%", tone: "down" },
  { lane: "Rotterdam → New York", change: "↑ +8%", tone: "up" },
  { lane: "Ningbo → Singapore", change: "↓ -5%", tone: "down" },
  { lane: "Hamburg → Dubai", change: "↑ +6%", tone: "up" },
];

const navLinks = ["Features", "Solutions", "Resources", "Plans & Pricing"];

const promptChips = ["Ask Ai", "Routing", "Schedules", "Tracking"] as const;

const trustItems = [
  "4000+ Global Ports",
  "100+ Shipping Lines",
  "Air & Ocean Schedules",
  "Real-time Logistics Data",
];

type FakeResult = {
  query: string;
  lane: string;
  transit: string;
  rate: string;
};

function buildFakeResult(query: string): FakeResult {
  const q = query.trim();
  return {
    query: q,
    lane: "Shanghai (CNSHA) → Los Angeles (USLAX)",
    transit: "18–22 days · Ocean",
    rate: "$2,840 / 40' HC (indicative)",
  };
}

export default function App() {
  const [activeChip, setActiveChip] = useState<(typeof promptChips)[number]>("Ask Ai");
  const [prompt, setPrompt] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<FakeResult | null>(null);
  const loadTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (loadTimer.current) clearTimeout(loadTimer.current);
    };
  }, []);

  const canSearch = prompt.trim().length > 0 && !loading;

  const runSearch = () => {
    if (!canSearch) return;
    if (loadTimer.current) clearTimeout(loadTimer.current);
    setLoading(true);
    setResult(null);
    const submitted = prompt.trim();
    loadTimer.current = setTimeout(() => {
      setResult(buildFakeResult(submitted));
      setLoading(false);
      loadTimer.current = null;
    }, 1400);
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      runSearch();
    }
  };

  return (
    <div className="min-h-screen bg-black text-white antialiased">
      {/* Live market rates ticker */}
      <div className="w-full border-b border-white/[0.04] bg-[#010101]">
        <p className="sr-only">Live market rates</p>
        <div
          className="relative flex h-10 max-h-10 min-h-0 items-stretch overflow-hidden [mask-image:linear-gradient(90deg,transparent_0%,black_8%,black_92%,transparent_100%)]"
          aria-hidden
        >
          <div className="absolute inset-0 flex min-h-0 items-center">
            <div className="flex w-max items-center will-change-transform motion-reduce:animate-none animate-[ticker-marquee_55s_linear_infinite]">
              {[0, 1].map((dup) => (
                <div
                  key={dup}
                  className="flex shrink-0 items-center gap-1.5 pr-3 text-sm font-medium leading-none tabular-nums"
                >
                  <span className="shrink-0 whitespace-nowrap text-white/55">Live market rates</span>
                  <span className="mx-0.5 opacity-50" aria-hidden>•</span>
                  {tickerItems.map((item, i) => (
                    <Fragment key={`${dup}-${item.lane}`}>
                      <span className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap">
                        <span className="text-white/85">{item.lane}</span>
                        <span
                          className={
                            item.tone === "up" ? "text-emerald-500/80" : "text-red-500/80"
                          }
                        >
                          {item.change}
                        </span>
                      </span>
                      {i < tickerItems.length - 1 && (
                        <span className="mx-0.5 shrink-0 select-none text-white/60" aria-hidden>
                          •
                        </span>
                      )}
                    </Fragment>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Pill nav */}
      <div className="px-4 pt-5 pb-2 md:px-8">
        <nav
          className="mx-auto flex max-w-[920px] items-center justify-between gap-4 rounded-full border border-white/[0.08] bg-white/[0.06] px-4 py-2.5 pl-5 shadow-[0_8px_32px_-8px_rgba(0,0,0,0.5)] backdrop-blur-xl md:gap-6 md:px-6"
          aria-label="Main"
        >
          <a href="/" className="flex shrink-0 items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-[#0ea5e9] to-[#2563eb] ring-1 ring-white/20" />
            <span className="hidden text-[11px] font-semibold tracking-[0.12em] text-white sm:inline">
              FLUENT CARGO
            </span>
          </a>
          <div className="hidden min-w-0 flex-1 justify-center md:flex">
            <div className="flex items-center gap-7 text-[13px] text-white/65">
              {navLinks.map((label) => (
                <a key={label} href="#" className="whitespace-nowrap transition-colors hover:text-white">
                  {label}
                </a>
              ))}
            </div>
          </div>
          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              className="rounded-full bg-white px-4 py-2 text-[12px] font-medium text-zinc-900 transition-opacity hover:opacity-90"
            >
              Get a quote
            </button>
            <button
              type="button"
              className="flex items-center gap-1.5 rounded-full bg-[#0066ff] px-3.5 py-2 text-[12px] font-medium text-white transition-opacity hover:opacity-95"
            >
              <svg className="h-3.5 w-3.5 opacity-90" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                />
              </svg>
              Sign in
            </button>
          </div>
        </nav>
      </div>

      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-gradient-to-b from-[#030712] via-[#071c3a] via-[40%] to-white pb-20 pt-10 md:pb-28 md:pt-14">
        {/* Blue glow */}
        <div
          className="pointer-events-none absolute left-1/2 top-[-8%] h-[min(72vh,620px)] w-[min(110vw,1000px)] -translate-x-1/2 bg-[radial-gradient(ellipse_70%_60%_at_50%_45%,rgba(0,102,255,0.55)_0%,rgba(0,80,200,0.2)_45%,transparent_72%)]"
          aria-hidden
        />
        {/* Dot map */}
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.22] [background-image:radial-gradient(rgba(147,197,253,0.55)_1px,transparent_1px)] [background-size:16px_16px] [mask-image:radial-gradient(ellipse_88%_70%_at_50%_42%,black_15%,transparent_70%)]"
          aria-hidden
        />

        <div className="relative mx-auto max-w-[720px] px-6 text-center">
          <p className="text-[11px] font-medium tracking-[0.2em] text-white/55 md:text-[12px] md:tracking-[0.22em]">
            4000+ PORTS • MAJOR CARRIERS • REAL-TIME DATA
          </p>
          <h1 className="mx-auto mt-6 max-w-[20ch] text-[2rem] font-semibold leading-[1.12] tracking-[-0.02em] text-white sm:max-w-none sm:text-4xl md:mt-8 md:text-[2.65rem] md:leading-[1.08]">
            Plan, compare and track global shipments in seconds.
          </h1>

          <div className="mx-auto mt-14 max-w-[640px] text-left md:mt-16">
            <div className="rounded-2xl border border-zinc-200/70 bg-gradient-to-b from-white to-zinc-50/50 p-7 shadow-[0_24px_70px_-18px_rgba(15,23,42,0.18),0_0_0_1px_rgba(15,23,42,0.04)] md:rounded-[1.125rem] md:p-9">
              <p className="text-[15px] font-medium leading-[1.45] tracking-[-0.015em] text-zinc-500 md:text-[15.5px]">
                Ask about routes, rates, or shipments.
              </p>

              <div className="mt-7 flex flex-wrap gap-2.5">
                {promptChips.map((label) => {
                  const active = activeChip === label;
                  return (
                    <button
                      key={label}
                      type="button"
                      onClick={() => setActiveChip(label)}
                      className={`rounded-full px-3.5 py-[7px] text-[12px] font-medium tracking-[-0.01em] transition-[color,background-color,border-color,box-shadow] ${
                        active
                          ? "border border-blue-500/20 bg-blue-500/[0.055] text-zinc-800 shadow-[0_1px_0_rgba(59,130,246,0.08)] ring-1 ring-inset ring-blue-500/[0.12]"
                          : "border border-zinc-200/90 bg-white text-zinc-500 shadow-[0_1px_0_rgba(15,23,42,0.04)] hover:border-zinc-300 hover:bg-zinc-50/90 hover:text-zinc-700"
                      }`}
                    >
                      {label}
                    </button>
                  );
                })}
              </div>

              <div className="relative mt-7">
                <textarea
                  rows={4}
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  onKeyDown={onKeyDown}
                  disabled={loading}
                  placeholder="What's happening with my shipment?"
                  className="w-full resize-none rounded-[11px] border border-zinc-200/90 bg-white px-4 py-4 pr-14 text-[14px] leading-[1.55] text-zinc-900 placeholder:text-zinc-400/85 outline-none shadow-[inset_0_1px_0_rgba(255,255,255,0.95),inset_0_1px_2px_rgba(15,23,42,0.04)] transition-[border-color,box-shadow] focus:border-blue-300/90 focus:ring-2 focus:ring-blue-500/[0.14] disabled:opacity-65"
                />
                <button
                  type="button"
                  onClick={runSearch}
                  disabled={!canSearch}
                  className="absolute right-3 bottom-3 flex h-9 w-9 items-center justify-center rounded-lg bg-zinc-100 text-zinc-600 shadow-[0_1px_0_rgba(15,23,42,0.06)] transition-colors hover:bg-zinc-200/95 disabled:pointer-events-none disabled:opacity-35"
                  aria-label={loading ? "Searching" : "Search"}
                >
                  {loading ? (
                    <svg className="h-4 w-4 animate-spin text-[#0066ff]" viewBox="0 0 24 24" fill="none">
                      <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                      />
                      <path
                        className="opacity-90"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                      />
                    </svg>
                  ) : (
                    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                    </svg>
                  )}
                </button>
              </div>

              {loading && (
                <p className="mt-4 text-[12px] font-medium text-blue-600/85" role="status">
                  Searching routes…
                </p>
              )}

              <p className="mt-5 text-[12px] leading-[1.55] text-zinc-400">
                e.g. Are there any shipment delays?, What are the market rates China → US?
              </p>
            </div>

            {result && !loading && (
              <div className="mt-5 rounded-2xl border border-zinc-200/85 bg-white p-6 text-left shadow-[0_16px_48px_-20px_rgba(15,23,42,0.12)] md:p-7">
                <p className="text-[11px] font-semibold tracking-wide text-[#0066ff] uppercase">Result</p>
                <p className="mt-2 text-[13px] leading-snug text-zinc-500">
                  For “{result.query.length > 120 ? `${result.query.slice(0, 120)}…` : result.query}”
                </p>
                <div className="mt-4 space-y-3 border-t border-zinc-100 pt-4 text-[14px]">
                  <div>
                    <p className="text-[11px] font-medium tracking-wide text-zinc-400 uppercase">Lane</p>
                    <p className="mt-0.5 font-medium text-zinc-900">{result.lane}</p>
                  </div>
                  <div>
                    <p className="text-[11px] font-medium tracking-wide text-zinc-400 uppercase">Transit</p>
                    <p className="mt-0.5 text-zinc-700">{result.transit}</p>
                  </div>
                  <div>
                    <p className="text-[11px] font-medium tracking-wide text-zinc-400 uppercase">Rate</p>
                    <p className="mt-0.5 text-zinc-700">{result.rate}</p>
                  </div>
                </div>
                <p className="mt-4 text-[12px] text-zinc-400">
                  Demo data — connect your TMS for live pricing and schedules.
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Trust strip */}
      <section className="bg-white px-6 pb-20 pt-2 md:pb-24">
        <div className="mx-auto max-w-[900px]">
          <p className="text-center text-[11px] font-semibold tracking-[0.18em] text-[#0066ff] md:text-[12px] md:tracking-[0.2em]">
            BUILT ON REAL-TIME GLOBAL SHIPPING DATA
          </p>
          <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {trustItems.map((label) => (
              <div key={label} className="flex flex-col items-center gap-3 text-center">
                <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#0066ff]/25 text-[#0066ff]">
                  <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 13l4 4L19 7" />
                  </svg>
                </span>
                <span className="text-[13px] font-medium text-zinc-800">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
