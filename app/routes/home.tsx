import { useEffect, useState } from "react";
import type { Route } from "./+types/home";
import { countUp, formatBalance, HERO_TARGET, screenState } from "../lib/ledger";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Ledger — money that finally makes sense" },
    {
      name: "description",
      content:
        "Ledger is a concept finance-app marketing site — part of the Nathan AI Solutions portfolio.",
    },
  ];
}

const reviews = [
  {
    stars: "★★★★★",
    title: "Finally stuck with one",
    body: "Placeholder review. Third budgeting app I've tried — first one that didn't feel like homework.",
    who: "App Store · June 2026",
  },
  {
    stars: "★★★★★",
    title: "The rebalance thing",
    body: "Placeholder review. It moved money between budgets when I overspent instead of yelling at me. Sold.",
    who: "Google Play · June 2026",
  },
  {
    stars: "★★★★☆",
    title: "Great, one wish",
    body: "Placeholder review. Wish it supported my tiny credit union — everything else is spot on.",
    who: "App Store · May 2026",
  },
  {
    stars: "★★★★★",
    title: "Saved for Japan",
    body: "Placeholder review. The round-ups paid for my flights without me noticing. Genuinely.",
    who: "Google Play · May 2026",
  },
  {
    stars: "★★★★★",
    title: "My partner gets it too",
    body: 'Placeholder review. Joint view ended the "who paid for what" conversation forever.',
    who: "App Store · April 2026",
  },
  {
    stars: "★★★★★",
    title: "Safe to spend = genius",
    body: "Placeholder review. One number that answers the only question I ever had about money.",
    who: "Google Play · April 2026",
  },
];

const features = [
  {
    tag: "01 — SEE IT ALL",
    title: "Every account, one screen",
    body: "Placeholder copy. Connect your banks and see everything in one calm view — balances, bills, and what's actually safe to spend.",
  },
  {
    tag: "02 — BUDGETS THAT BEND",
    title: "Budgets that don't shame you",
    body: "Placeholder copy. Overspent on food? The app quietly rebalances the month instead of turning everything red.",
  },
  {
    tag: "03 — GOALS ON AUTOPILOT",
    title: "Saving that happens by itself",
    body: "Placeholder copy. Set a goal, pick a pace, and spare change plus safe-to-save sweeps do the rest.",
  },
];

const security = [
  { icon: "🔒", title: "256-bit encryption" },
  { icon: "👁", title: "Read-only access" },
  { icon: "🫥", title: "Never sold, ever" },
  { icon: "✓", title: "Regulated" },
];

function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (el)
    window.scrollTo({
      top: el.getBoundingClientRect().top + window.scrollY - 60,
      behavior: "smooth",
    });
}

export default function Home() {
  const [balance, setBalance] = useState("£0.00");
  const [feature, setFeature] = useState(0);

  useEffect(() => {
    const start = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const { value, done } = countUp(now - start, HERO_TARGET);
      setBalance(formatBalance(value));
      if (!done) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  useEffect(() => {
    const fio = new IntersectionObserver(
      (entries) => {
        for (const e of entries)
          if (e.isIntersecting) setFeature(Number((e.target as HTMLElement).dataset.feature));
      },
      { threshold: 0.55 },
    );
    document.querySelectorAll<HTMLElement>("[data-feature]").forEach((el) => fio.observe(el));

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries)
          if (e.isIntersecting) {
            const el = e.target as HTMLElement;
            el.style.opacity = "1";
            el.style.transform = "translateY(0)";
            io.unobserve(el);
          }
      },
      { threshold: 0.12 },
    );
    document.querySelectorAll<HTMLElement>("[data-io]").forEach((el) => io.observe(el));
    return () => {
      fio.disconnect();
      io.disconnect();
    };
  }, []);

  const barHeights = ["40%", "65%", "50%", "80%", "58%"];

  return (
    <div>
      <nav
        className="wrap"
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "16px 40px",
          position: "sticky",
          top: 0,
          zIndex: 40,
          background: "rgba(251,251,249,0.9)",
          backdropFilter: "blur(12px)",
          borderBottom: "1px solid var(--line)",
        }}
      >
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          style={{
            display: "flex",
            alignItems: "center",
            gap: 10,
            cursor: "pointer",
            background: "none",
            border: "none",
            color: "inherit",
          }}
        >
          <div style={{ width: 28, height: 28, borderRadius: 8, background: "var(--mint)" }} />
          <span style={{ fontSize: 16, fontWeight: 700 }}>APP™</span>
        </button>
        <div
          className="nav-links"
          style={{ display: "flex", gap: 26, fontSize: 14, color: "var(--muted)", fontWeight: 500 }}
        >
          <button className="lnk" onClick={() => scrollToId("features")}>
            Features
          </button>
          <button className="lnk" onClick={() => scrollToId("reviews")}>
            Reviews
          </button>
          <button className="lnk" onClick={() => scrollToId("security")}>
            Security
          </button>
        </div>
        <button
          onClick={() => scrollToId("download")}
          style={{
            background: "var(--ink)",
            color: "#fff",
            fontSize: 13.5,
            fontWeight: 600,
            padding: "11px 22px",
            borderRadius: 10,
            cursor: "pointer",
            border: "none",
          }}
        >
          Download
        </button>
      </nav>

      <main>
        {/* HERO */}
        <section
          className="hero-grid wrap"
          style={{
            display: "grid",
            gridTemplateColumns: "1.1fr 1fr",
            padding: "56px 40px 0",
            gap: 24,
            alignItems: "center",
            overflow: "hidden",
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: 22, paddingBottom: 64 }}>
            <div
              style={{
                display: "flex",
                gap: 8,
                alignItems: "center",
                fontSize: 12.5,
                fontWeight: 600,
                color: "var(--mint-dk)",
                animation: "fadeIn 0.6s ease both",
              }}
            >
              <span style={{ letterSpacing: "-1.5px" }}>★★★★★</span>
              <span>4.8 · 40k ratings · placeholder store</span>
            </div>
            <div style={{ overflow: "hidden" }}>
              <h1
                style={{
                  fontSize: 58,
                  lineHeight: 1.04,
                  fontWeight: 700,
                  letterSpacing: "-0.035em",
                  textWrap: "balance",
                  animation: "riseIn 0.8s cubic-bezier(0.16,1,0.3,1) 0.05s both",
                }}
              >
                Money that finally makes sense.
              </h1>
            </div>
            <p
              style={{
                fontSize: 16.5,
                lineHeight: 1.6,
                color: "var(--muted)",
                maxWidth: "42ch",
                animation: "fadeIn 0.7s ease 0.35s both",
              }}
            >
              Placeholder pitch — one sentence on what the app does and the moment it saves you
              every day.
            </p>
            <div
              style={{
                display: "flex",
                gap: 10,
                animation: "fadeIn 0.7s ease 0.5s both",
                flexWrap: "wrap",
              }}
            >
              <button onClick={() => scrollToId("download")} style={storeBtn(true)}>
                <Store label="Download on the" name="App Store" />
              </button>
              <button onClick={() => scrollToId("download")} style={storeBtn(false)}>
                <span style={{ fontSize: 16 }}>▷</span>
                <Store label="Get it on" name="Google Play" muted />
              </button>
            </div>
            <span
              style={{
                fontSize: 12.5,
                color: "var(--faint)",
                animation: "fadeIn 0.7s ease 0.6s both",
              }}
            >
              Free to start · No card required
            </span>
          </div>
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              alignItems: "flex-start",
              height: 460,
              paddingTop: 36,
              boxSizing: "border-box",
              position: "relative",
            }}
          >
            <div
              style={{
                position: "absolute",
                top: 96,
                left: "6%",
                background: "#fff",
                border: "1px solid var(--line)",
                borderRadius: 999,
                padding: "10px 16px",
                display: "flex",
                gap: 8,
                alignItems: "center",
                boxShadow: "0 12px 32px rgba(23,24,26,0.1)",
                animation: "chipPop 0.6s cubic-bezier(0.34,1.56,0.64,1) 1.3s both",
                zIndex: 2,
              }}
            >
              <span
                style={{
                  width: 24,
                  height: 24,
                  borderRadius: "50%",
                  background: "var(--mint-lt)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 11,
                  color: "var(--mint-dk)",
                }}
              >
                ↑
              </span>
              <div style={{ display: "flex", flexDirection: "column", lineHeight: 1.25 }}>
                <span style={{ fontSize: 11.5, fontWeight: 700 }}>Round-up saved</span>
                <span style={{ fontSize: 10.5, color: "var(--mint-dk)", fontWeight: 600 }}>
                  +£0.42 → Japan
                </span>
              </div>
            </div>
            <div
              style={{
                position: "absolute",
                top: 250,
                right: "4%",
                background: "#fff",
                border: "1px solid var(--line)",
                borderRadius: 999,
                padding: "10px 16px",
                display: "flex",
                gap: 8,
                alignItems: "center",
                boxShadow: "0 12px 32px rgba(23,24,26,0.1)",
                animation: "chipPop 0.6s cubic-bezier(0.34,1.56,0.64,1) 1.7s both",
                zIndex: 2,
              }}
            >
              <span
                style={{
                  width: 24,
                  height: 24,
                  borderRadius: "50%",
                  background: "var(--mint)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 11,
                  color: "#fff",
                }}
              >
                ✓
              </span>
              <div style={{ display: "flex", flexDirection: "column", lineHeight: 1.25 }}>
                <span style={{ fontSize: 11.5, fontWeight: 700 }}>Rent paid</span>
                <span style={{ fontSize: 10.5, color: "var(--faint)" }}>Right on time</span>
              </div>
            </div>
            <div
              style={{
                position: "absolute",
                top: 390,
                left: "10%",
                background: "var(--ink)",
                color: "#fff",
                borderRadius: 999,
                padding: "10px 16px",
                display: "flex",
                gap: 8,
                alignItems: "center",
                boxShadow: "0 12px 32px rgba(23,24,26,0.2)",
                animation: "chipPop 0.6s cubic-bezier(0.34,1.56,0.64,1) 2.1s both",
                zIndex: 2,
              }}
            >
              <div style={{ display: "flex", flexDirection: "column", lineHeight: 1.25 }}>
                <span style={{ fontSize: 11.5, fontWeight: 700 }}>Safe to spend</span>
                <span style={{ fontSize: 10.5, color: "var(--mint)", fontWeight: 700 }}>
                  £341 this week
                </span>
              </div>
            </div>
            <div
              style={{
                width: 260,
                height: 520,
                background: "var(--ink)",
                borderRadius: 42,
                padding: 10,
                boxShadow: "0 40px 80px rgba(23,24,26,0.25)",
                animation: "phoneIn 1s cubic-bezier(0.16,1,0.3,1) 0.2s both",
              }}
            >
              <div
                style={{
                  width: "100%",
                  height: "100%",
                  background: "linear-gradient(170deg,#f2f6f2,#dcebe2)",
                  borderRadius: 34,
                  display: "flex",
                  flexDirection: "column",
                  gap: 10,
                  padding: 18,
                  boxSizing: "border-box",
                  overflow: "hidden",
                }}
              >
                <div
                  style={{
                    width: 60,
                    height: 16,
                    background: "var(--ink)",
                    borderRadius: 999,
                    margin: "0 auto",
                    flex: "none",
                  }}
                />
                <span
                  style={{
                    fontSize: 11,
                    color: "var(--muted)",
                    marginTop: 8,
                    animation: "cardUp 0.6s cubic-bezier(0.16,1,0.3,1) 0.7s both",
                  }}
                >
                  Good morning
                </span>
                <span
                  style={{
                    fontSize: 28,
                    fontWeight: 700,
                    letterSpacing: "-0.02em",
                    animation: "cardUp 0.6s cubic-bezier(0.16,1,0.3,1) 0.8s both",
                  }}
                >
                  {balance}
                </span>
                <div
                  style={{
                    background: "#fff",
                    borderRadius: 14,
                    padding: 12,
                    display: "flex",
                    flexDirection: "column",
                    gap: 6,
                    animation: "cardUp 0.6s cubic-bezier(0.16,1,0.3,1) 0.95s both",
                  }}
                >
                  <span style={{ fontSize: 10, color: "var(--faint)" }}>THIS WEEK</span>
                  <div style={{ display: "flex", alignItems: "flex-end", gap: 5, height: 48 }}>
                    {barHeights.map((h, i) => (
                      <div
                        key={i}
                        style={{
                          flex: 1,
                          height: h,
                          background: i === 2 ? "var(--mint)" : "var(--mint-lt)",
                          borderRadius: 3,
                          transformOrigin: "bottom",
                          animation: `barGrow 0.7s cubic-bezier(0.16,1,0.3,1) ${1.1 + i * 0.08}s both`,
                        }}
                      />
                    ))}
                  </div>
                </div>
                <div
                  style={{
                    background: "#fff",
                    borderRadius: 14,
                    padding: 12,
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    animation: "cardUp 0.6s cubic-bezier(0.16,1,0.3,1) 1.15s both",
                  }}
                >
                  <span style={{ fontSize: 11.5, fontWeight: 600 }}>Coffee budget</span>
                  <span style={{ fontSize: 11, color: "var(--mint-dk)", fontWeight: 600 }}>
                    £12 left
                  </span>
                </div>
                <div
                  style={{
                    background: "#fff",
                    borderRadius: 14,
                    padding: 12,
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    animation: "cardUp 0.6s cubic-bezier(0.16,1,0.3,1) 1.3s both",
                  }}
                >
                  <span style={{ fontSize: 11.5, fontWeight: 600 }}>Rent — paid ✓</span>
                  <span style={{ fontSize: 11, color: "var(--faint)" }}>1 Jul</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <div
          className="wrap"
          style={{
            borderTop: "1px solid var(--line)",
            borderBottom: "1px solid var(--line)",
            padding: "22px 40px",
            display: "flex",
            justifyContent: "center",
            gap: 44,
            fontSize: 14,
            fontWeight: 700,
            color: "#c6c5c0",
            flexWrap: "wrap",
          }}
        >
          {["press logo", "press logo", "press logo", "press logo", "press logo"].map((l, i) => (
            <span key={i}>{l}</span>
          ))}
        </div>

        {/* SCROLL FEATURES */}
        <section
          id="features"
          className="features-grid wrap"
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 40,
            padding: "0 40px",
            position: "relative",
          }}
        >
          <div style={{ display: "flex", flexDirection: "column" }}>
            {features.map((f, i) => (
              <div
                key={i}
                data-feature={i}
                style={{
                  minHeight: "78vh",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "center",
                  gap: 16,
                }}
              >
                <span
                  style={{
                    fontFamily: "var(--mono)",
                    fontSize: 12,
                    color: feature === i ? "var(--mint-dk)" : "#b6b8b3",
                    transition: "color 0.3s",
                  }}
                >
                  {f.tag}
                </span>
                <h2
                  style={{
                    fontSize: 38,
                    fontWeight: 700,
                    letterSpacing: "-0.03em",
                    maxWidth: "16ch",
                    color: feature === i ? "var(--ink)" : "#b6b8b3",
                    transition: "color 0.3s",
                  }}
                >
                  {f.title}
                </h2>
                <p
                  style={{
                    fontSize: 15.5,
                    lineHeight: 1.65,
                    color: "var(--muted)",
                    maxWidth: "42ch",
                  }}
                >
                  {f.body}
                </p>
              </div>
            ))}
          </div>
          <div
            className="features-sticky"
            style={{
              position: "sticky",
              top: 0,
              height: "100vh",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <div
              style={{
                width: 270,
                height: 540,
                background: "var(--ink)",
                borderRadius: 44,
                padding: 10,
                boxShadow: "0 40px 80px rgba(23,24,26,0.22)",
              }}
            >
              <div
                style={{
                  width: "100%",
                  height: "100%",
                  borderRadius: 36,
                  overflow: "hidden",
                  position: "relative",
                  background: "linear-gradient(170deg,#f2f6f2,#dcebe2)",
                }}
              >
                <PhoneScreen feature={feature} index={0}>
                  <AccountsScreen />
                </PhoneScreen>
                <PhoneScreen feature={feature} index={1}>
                  <BudgetsScreen />
                </PhoneScreen>
                <PhoneScreen feature={feature} index={2}>
                  <GoalsScreen />
                </PhoneScreen>
              </div>
            </div>
          </div>
        </section>

        {/* STATS */}
        <div
          data-io
          className="stats-grid wrap"
          style={{
            borderTop: "1px solid var(--line)",
            display: "grid",
            gridTemplateColumns: "repeat(4,1fr)",
            padding: "44px 40px",
            gap: 24,
            opacity: 0,
            transform: "translateY(24px)",
            transition: "opacity 0.8s ease,transform 0.8s cubic-bezier(0.16,1,0.3,1)",
          }}
        >
          {[
            ["1.2M+", "placeholder downloads"],
            ["£240", "avg. saved per month (placeholder)"],
            ["4.8★", "across both stores"],
            ["12 sec", "to connect your first bank"],
          ].map(([n, d]) => (
            <div key={d} style={{ display: "flex", flexDirection: "column", gap: 4 }}>
              <span
                style={{
                  fontSize: 34,
                  fontWeight: 700,
                  letterSpacing: "-0.02em",
                  color: "var(--mint-dk)",
                }}
              >
                {n}
              </span>
              <span style={{ fontSize: 13, color: "var(--muted)" }}>{d}</span>
            </div>
          ))}
        </div>

        {/* REVIEWS */}
        <section
          id="reviews"
          className="wrap"
          style={{ background: "#f4f4f0", padding: "64px 40px" }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "baseline",
              marginBottom: 28,
              flexWrap: "wrap",
              gap: 16,
            }}
          >
            <h2 style={{ fontSize: 34, fontWeight: 700, letterSpacing: "-0.03em" }}>
              People actually like their money app now
            </h2>
            <span style={{ fontSize: 13, color: "var(--muted)" }}>
              Placeholder reviews from placeholder stores
            </span>
          </div>
          <div
            className="reviews-grid"
            style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 14 }}
          >
            {reviews.map((r, i) => (
              <div
                key={i}
                data-io
                style={{
                  background: "#fff",
                  border: "1px solid var(--line)",
                  borderRadius: 16,
                  padding: 22,
                  display: "flex",
                  flexDirection: "column",
                  gap: 10,
                  opacity: 0,
                  transform: "translateY(24px)",
                  transition: `opacity 0.7s ease ${i * 0.08}s,transform 0.7s cubic-bezier(0.16,1,0.3,1) ${i * 0.08}s`,
                }}
              >
                <span style={{ color: "var(--mint-dk)", letterSpacing: "1px", fontSize: 13 }}>
                  {r.stars}
                </span>
                <span style={{ fontSize: 14.5, fontWeight: 700 }}>{r.title}</span>
                <p style={{ margin: 0, fontSize: 13.5, lineHeight: 1.6, color: "var(--muted)" }}>
                  {r.body}
                </p>
                <span style={{ fontSize: 12, color: "var(--faint)", marginTop: "auto" }}>
                  {r.who}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* SECURITY */}
        <section
          id="security"
          className="security-grid wrap"
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 48,
            padding: "72px 40px",
            alignItems: "center",
          }}
        >
          <div
            data-io
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 16,
              opacity: 0,
              transform: "translateY(24px)",
              transition: "opacity 0.8s ease,transform 0.8s cubic-bezier(0.16,1,0.3,1)",
            }}
          >
            <span style={{ fontFamily: "var(--mono)", fontSize: 12, color: "var(--mint-dk)" }}>
              SECURITY
            </span>
            <h2
              style={{ fontSize: 34, fontWeight: 700, letterSpacing: "-0.03em", maxWidth: "18ch" }}
            >
              Bank-level security, human-level explanations
            </h2>
            <p style={{ fontSize: 15, lineHeight: 1.65, color: "var(--muted)", maxWidth: "46ch" }}>
              Placeholder copy — read-only connections, encryption in transit and at rest, and we
              never sell your data. Regulated by a placeholder authority.
            </p>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
            {security.map((s, i) => (
              <div
                key={s.title}
                data-io
                style={{
                  border: "1px solid var(--line)",
                  borderRadius: 16,
                  padding: 22,
                  display: "flex",
                  flexDirection: "column",
                  gap: 8,
                  opacity: 0,
                  transform: "translateY(24px)",
                  transition: `opacity 0.7s ease ${0.1 + i * 0.1}s,transform 0.7s cubic-bezier(0.16,1,0.3,1) ${0.1 + i * 0.1}s`,
                }}
              >
                <span style={{ fontSize: 18, color: "var(--mint-dk)" }}>{s.icon}</span>
                <span style={{ fontSize: 14, fontWeight: 700 }}>{s.title}</span>
                <span style={{ fontSize: 12.5, color: "var(--muted)" }}>Placeholder line.</span>
              </div>
            ))}
          </div>
        </section>

        {/* DOWNLOAD */}
        <section
          id="download"
          className="cta-grid"
          style={{
            margin: "0 auto 64px",
            maxWidth: 1240,
            width: "calc(100% - 80px)",
            background: "var(--ink)",
            color: "#fff",
            borderRadius: 28,
            padding: "64px 48px",
            display: "grid",
            gridTemplateColumns: "1.2fr 1fr",
            gap: 40,
            alignItems: "center",
            overflow: "hidden",
            position: "relative",
          }}
        >
          <div
            style={{
              position: "absolute",
              top: -120,
              right: -60,
              width: 400,
              height: 400,
              background: "radial-gradient(circle,oklch(0.62 0.15 165 / 0.25),transparent 65%)",
              pointerEvents: "none",
            }}
          />
          <div style={{ display: "flex", flexDirection: "column", gap: 20, position: "relative" }}>
            <h2
              style={{
                fontSize: 40,
                fontWeight: 700,
                letterSpacing: "-0.03em",
                textWrap: "balance",
              }}
            >
              Your first budget takes two minutes.
            </h2>
            <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
              <span
                style={{
                  display: "flex",
                  gap: 10,
                  alignItems: "center",
                  background: "#fff",
                  color: "var(--ink)",
                  padding: "13px 24px",
                  borderRadius: 12,
                  cursor: "pointer",
                }}
              >
                <Store label="Download on the" name="App Store" />
              </span>
              <span
                style={{
                  display: "flex",
                  gap: 10,
                  alignItems: "center",
                  border: "1.5px solid rgba(255,255,255,0.3)",
                  color: "#fff",
                  padding: "13px 24px",
                  borderRadius: 12,
                  cursor: "pointer",
                }}
              >
                <span style={{ fontSize: 16 }}>▷</span>
                <Store label="Get it on" name="Google Play" />
              </span>
            </div>
            <span style={{ fontSize: 12.5, opacity: 0.6 }}>
              Free to start · Premium from £4.99/mo · placeholder terms
            </span>
          </div>
          <div style={{ display: "flex", justifyContent: "center", position: "relative" }}>
            <div
              style={{
                width: 150,
                height: 150,
                background: "#fff",
                borderRadius: 24,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                gap: 8,
                color: "var(--ink)",
              }}
            >
              <div
                style={{
                  width: 92,
                  height: 92,
                  background: "repeating-conic-gradient(#17181a 0% 25%, #fff 0% 50%)",
                  backgroundSize: "14px 14px",
                  borderRadius: 8,
                }}
              />
              <span style={{ fontFamily: "var(--mono)", fontSize: 9, color: "var(--faint)" }}>
                QR — placeholder
              </span>
            </div>
          </div>
        </section>
      </main>

      <footer
        className="wrap"
        style={{
          borderTop: "1px solid var(--line)",
          padding: "26px 40px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          fontSize: 12.5,
          color: "var(--faint)",
          flexWrap: "wrap",
          gap: 12,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <div style={{ width: 20, height: 20, borderRadius: 6, background: "var(--mint)" }} />
          <span style={{ fontWeight: 700, color: "var(--ink)" }}>APP™</span>
        </div>
        <span style={{ fontFamily: "var(--mono)", fontSize: 10.5 }}>
          CONCEPT MOCKUP — PLACEHOLDER BRAND FOR PORTFOLIO DEMONSTRATION
        </span>
        <div style={{ display: "flex", gap: 22 }}>
          <span>Privacy</span>
          <span>Terms</span>
        </div>
      </footer>
    </div>
  );
}

function Store({ label, name, muted }: { label: string; name: string; muted?: boolean }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", lineHeight: 1.15 }}>
      <span
        style={{
          fontSize: 10,
          opacity: muted ? 1 : 0.7,
          color: muted ? "var(--muted)" : undefined,
        }}
      >
        {label}
      </span>
      <span style={{ fontSize: 15, fontWeight: 600 }}>{name}</span>
    </div>
  );
}

function storeBtn(dark: boolean): React.CSSProperties {
  return {
    display: "flex",
    gap: 10,
    alignItems: "center",
    background: dark ? "var(--ink)" : "transparent",
    color: dark ? "#fff" : "var(--ink)",
    border: dark ? "none" : "1.5px solid #d8d9d5",
    padding: "12px 22px",
    borderRadius: 12,
    cursor: "pointer",
  };
}

function PhoneScreen({
  feature,
  index,
  children,
}: {
  feature: number;
  index: number;
  children: React.ReactNode;
}) {
  const { op, y } = screenState(feature, index);
  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        padding: 18,
        display: "flex",
        flexDirection: "column",
        gap: 10,
        boxSizing: "border-box",
        opacity: op,
        transform: `translateY(${y})`,
        transition: "opacity 0.45s ease,transform 0.55s cubic-bezier(0.16,1,0.3,1)",
      }}
    >
      {children}
    </div>
  );
}

const notch = (
  <div
    style={{
      width: 60,
      height: 16,
      background: "var(--ink)",
      borderRadius: 999,
      margin: "0 auto",
      flex: "none",
    }}
  />
);
const acctRow = (name: string, sw: string, amt: string) => (
  <div
    style={{
      background: "#fff",
      borderRadius: 14,
      padding: 12,
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
    }}
  >
    <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
      <div style={{ width: 24, height: 24, borderRadius: 8, background: sw }} />
      <span style={{ fontSize: 11.5, fontWeight: 600 }}>{name}</span>
    </div>
    <span style={{ fontSize: 11.5, fontWeight: 600 }}>{amt}</span>
  </div>
);

function AccountsScreen() {
  return (
    <>
      {notch}
      <span style={{ fontSize: 11, color: "var(--muted)", marginTop: 6 }}>All accounts</span>
      <span style={{ fontSize: 26, fontWeight: 700, letterSpacing: "-0.02em" }}>£6,204.11</span>
      {acctRow("Current", "var(--mint-lt)", "£2,418")}
      {acctRow("Joint", "#e8e4f4", "£1,286")}
      {acctRow("Savings", "#f4ead9", "£2,500")}
      <div
        style={{
          background: "var(--ink)",
          color: "#fff",
          borderRadius: 14,
          padding: 12,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginTop: "auto",
        }}
      >
        <span style={{ fontSize: 11.5, fontWeight: 600 }}>Safe to spend</span>
        <span style={{ fontSize: 13, fontWeight: 700, color: "var(--mint)" }}>£341</span>
      </div>
    </>
  );
}

const budgetRow = (name: string, sub: string, pct: string, over?: boolean) => (
  <div
    style={{
      background: "#fff",
      borderRadius: 14,
      padding: 12,
      display: "flex",
      flexDirection: "column",
      gap: 7,
    }}
  >
    <div style={{ display: "flex", justifyContent: "space-between" }}>
      <span style={{ fontSize: 11.5, fontWeight: 600 }}>{name}</span>
      <span style={{ fontSize: 11, color: over ? "oklch(0.6 0.18 25)" : "var(--faint)" }}>
        {sub}
      </span>
    </div>
    <div style={{ height: 6, background: "var(--mint-lt)", borderRadius: 999, overflow: "hidden" }}>
      <div
        style={{
          height: "100%",
          width: pct,
          background: over ? "oklch(0.65 0.16 25)" : "var(--mint)",
          borderRadius: 999,
        }}
      />
    </div>
  </div>
);

function BudgetsScreen() {
  return (
    <>
      {notch}
      <span style={{ fontSize: 11, color: "var(--muted)", marginTop: 6 }}>July budgets</span>
      <span style={{ fontSize: 22, fontWeight: 700, letterSpacing: "-0.02em" }}>
        £820 of £1,100
      </span>
      {budgetRow("Food", "£310 / £340", "91%")}
      {budgetRow("Transport", "£96 / £150", "64%")}
      {budgetRow("Fun", "£214 / £180", "100%", true)}
      <div
        style={{
          background: "var(--mint-lt)",
          borderRadius: 14,
          padding: 12,
          fontSize: 11,
          lineHeight: 1.5,
          color: "var(--mint-dk)",
          fontWeight: 500,
          marginTop: "auto",
        }}
      >
        Rebalanced: £34 moved from Transport to Fun. No drama.
      </div>
    </>
  );
}

function GoalsScreen() {
  return (
    <>
      {notch}
      <span style={{ fontSize: 11, color: "var(--muted)", marginTop: 6 }}>Goals</span>
      <div
        style={{
          background: "var(--ink)",
          color: "#fff",
          borderRadius: 16,
          padding: 16,
          display: "flex",
          flexDirection: "column",
          gap: 10,
        }}
      >
        <span style={{ fontSize: 11, opacity: 0.7 }}>JAPAN, APRIL 2027</span>
        <span style={{ fontSize: 24, fontWeight: 700 }}>
          £1,860 <span style={{ fontSize: 12, fontWeight: 500, opacity: 0.6 }}>/ £3,000</span>
        </span>
        <div
          style={{
            height: 7,
            background: "rgba(255,255,255,0.15)",
            borderRadius: 999,
            overflow: "hidden",
          }}
        >
          <div
            style={{ height: "100%", width: "62%", background: "var(--mint)", borderRadius: 999 }}
          />
        </div>
        <span style={{ fontSize: 10.5, opacity: 0.7 }}>On pace — done 3 weeks early</span>
      </div>
      <div
        style={{
          background: "#fff",
          borderRadius: 14,
          padding: 12,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <span style={{ fontSize: 11.5, fontWeight: 600 }}>Round-ups this week</span>
        <span style={{ fontSize: 11.5, fontWeight: 700, color: "var(--mint-dk)" }}>+£8.42</span>
      </div>
      <div
        style={{
          background: "#fff",
          borderRadius: 14,
          padding: 12,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <span style={{ fontSize: 11.5, fontWeight: 600 }}>Safe-to-save sweep</span>
        <span style={{ fontSize: 11.5, fontWeight: 700, color: "var(--mint-dk)" }}>+£45.00</span>
      </div>
    </>
  );
}
