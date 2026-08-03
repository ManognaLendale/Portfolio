import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import "./index.css";

/** Sections for nav + scrollspy */
const SECTIONS = ["about", "education", "skills", "projects", "contact"];

export default function App() {
  const [active, setActive] = useState<string>("about");
  const [menuOpen, setMenuOpen] = useState(false);

  // Scrollspy
  useEffect(() => {
    const observers: IntersectionObserver[] = [];
    SECTIONS.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const io = new IntersectionObserver(
        (entries) => entries.forEach((e) => e.isIntersecting && setActive(id)),
        { rootMargin: "-40% 0px -55% 0px", threshold: 0.01 },
      );
      io.observe(el);
      observers.push(io);
    });
    return () => observers.forEach((o) => o.disconnect());
  }, []);

  // link styles
  const desktopLink = (id: string) =>
    `px-2 md:px-3 py-1 rounded-md border transition ${
      active === id
        ? "text-white bg-white/15 border-white/40 shadow-sm"
        : "text-white/80 hover:text-white border-transparent hover:bg-white/10"
    }`;

  const mobileLink = (id: string) =>
    `block w-full text-left px-4 py-2 rounded-md ${
      active === id
        ? "bg-white/10 text-white"
        : "text-white/90 hover:bg-white/10"
    }`;

  return (
    // Outer breathing room; dynamic top padding when the header is visible on About
    <div
      className="min-h-screen bg-slate-50 p-3 md:p-6"
      style={{ paddingTop: active === "about" ? "82px" : 0 }}
    >
      {/* FULL-WIDTH, FIXED NAVBAR — render ONLY on About */}
      {active === "about" && (
        <header className="fixed inset-x-0 top-0 z-50">
          <nav
            className="w-full border-b shadow-sm"
            style={{
              background: "linear-gradient(90deg, #2B1E3F 0%, #3B2F52 100%)",
              borderColor: "rgba(255,255,255,0.08)",
              backdropFilter: "saturate(110%) blur(6px)",
              WebkitBackdropFilter: "saturate(110%) blur(6px)",
            }}
          >
            <div className="mx-auto max-w-6xl px-4 md:px-6 py-3 flex items-center justify-between">
              <h1 className="text-lg md:text-xl font-semibold text-white">
                Manogna Lendale
              </h1>

              {/* Desktop links */}
              <div className="hidden sm:flex items-center gap-1 md:gap-2">
                {SECTIONS.map((id) => (
                  <a key={id} href={`#${id}`} className={desktopLink(id)}>
                    {id[0].toUpperCase() + id.slice(1)}
                  </a>
                ))}
              </div>

              {/* Mobile menu button */}
              <button
                className="sm:hidden inline-flex items-center justify-center rounded-md p-2 text-white/90 hover:bg-white/10"
                aria-label="Toggle navigation"
                onClick={() => setMenuOpen((v) => !v)}
              >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M4 7h16M4 12h16M4 17h16"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                </svg>
              </button>
            </div>

            {/* Mobile sheet */}
            {menuOpen && (
              <div className="sm:hidden px-4 pb-3">
                <div className="rounded-lg border border-white/10 bg-white/5 backdrop-blur p-2">
                  {SECTIONS.map((id) => (
                    <a
                      key={id}
                      href={`#${id}`}
                      className={mobileLink(id)}
                      onClick={() => setMenuOpen(false)}
                    >
                      {id[0].toUpperCase() + id.slice(1)}
                    </a>
                  ))}
                </div>
              </div>
            )}
          </nav>
        </header>
      )}

      {/* One main container for the whole page */}
      <div className="relative rounded-2xl overflow-hidden shadow-xl bg-white">
        {/* HERO — Vintage Mauve */}
        <section className="relative overflow-hidden vintage-hero">
          <div className="texture -z-10" />
          <div className="vignette -z-10" />
          <div className="mx-auto max-w-6xl px-5 sm:px-6 md:px-12 py-10 sm:py-12 md:py-16 grid md:grid-cols-[auto,1fr] gap-8 md:gap-10 items-center">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7 }}
              className="justify-self-start"
            >
              <img
                src="/Manognah.jpg"
                alt="Manogna Lendale"
                className="rounded-full w-40 h-40 sm:w-48 sm:h-48 md:w-56 md:h-56 object-cover shadow-xl ring-4 ring-white/80"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7 }}
              className="text-left"
            >
              <h2
                className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight mb-2"
                style={{ color: "#2D2026" }}
              >
                Manogna Lendale
              </h2>
              <p
                className="text-base sm:text-lg mb-6"
                style={{ color: "#4A3940" }}
              >
                Data Analyst | Excel | SQL | Python | Power BI
              </p>

              <div className="flex flex-wrap gap-3">
                <button
                  onClick={() =>
                    (window.location.href =
                      "/Manogna_Lendale_Resume_DataAnalyst_2026.pdf")
                  }
                  className="px-4 sm:px-5 py-2.5 rounded-lg text-white shadow transition"
                  style={{
                    background:
                      "linear-gradient(90deg, #7A5C65 0%, #6A4F58 100%)",
                  }}
                >
                  View Resume
                </button>

                <button
                  onClick={() =>
                    (window.location.href =
                      "http://www.linkedin.com/in/manogna-lendale-202a88284")
                  }
                  className="px-4 sm:px-5 py-2.5 rounded-lg bg-white/85 border transition hover:bg-white"
                  style={{
                    border: "1px solid rgba(42,31,39,0.18)",
                    color: "#0b0a0b",
                  }}
                >
                  LinkedIn
                </button>

                <button
                  onClick={() =>
                    (window.location.href =
                      "https://github.com/ManognaLendale/Employee-Dashboard")
                  }
                  className="px-4 sm:px-5 py-2.5 rounded-lg bg-white/85 border transition hover:bg-white"
                  style={{
                    border: "1px solid rgba(42,31,39,0.18)",
                    color: "#2A1F27",
                  }}
                >
                  GitHub
                </button>
              </div>
            </motion.div>
          </div>
        </section>

        {/* ABOUT */}
        <section
          id="about"
          className="border-t border-slate-200"
          style={{ background: "#faf7ff" }}
        >
          <div className="mx-auto max-w-6xl px-5 sm:px-6 md:px-12 py-12 md:py-16 grid md:grid-cols-2 gap-8 md:gap-10">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10% 0px -10% 0px" }}
              transition={{ duration: 0.6 }}
              className="space-y-5"
            >
              <h3
                className="text-xl sm:text-2xl font-semibold"
                style={{ color: "#5e4b8a" }}
              >
                About Me
              </h3>
              <p
                className="leading-relaxed text-sm sm:text-base"
                style={{ color: "#3b2f52" }}
              >
                Data Analyst with proven skills in Excel, SQL, Python, and Power
                BI, focused on extracting insights from data to drive business
                decisions. I’ve built interactive dashboards and reports to
                visualize key metrics and trends.
              </p>

              <div
                className="border-l-4 pl-4 rounded-sm"
                style={{ borderColor: "#E0B0FF", background: "#f6f1ff" }}
              >
                <p className="text-sm" style={{ color: "#3b2f52" }}>
                  <span className="font-semibold" style={{ color: "#5e4b8a" }}>
                    Focus:
                  </span>{" "}
                  Data Cleaning • Dashboard Development • Data Visualization •
                  Business Insights
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                {["Excel", "SQL", "Python", "Power BI"].map((t) => (
                  <span
                    key={t}
                    className="px-3 py-1 rounded-full text-xs sm:text-sm"
                    style={{ background: "#E0B0FF", color: "#2b1e3f" }}
                  >
                    {t}
                  </span>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10% 0px -10% 0px" }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="grid grid-cols-2 gap-3 sm:gap-4"
            >
              {[
                {
                  icon: "🧩",
                  title: "Strengths",
                  text: "Excel • SQL • Python • Power BI",
                },
                {
                  icon: "📈",
                  title: "Dashboards",
                  text: "Employee Dashboard • Sales Reports",
                },
                {
                  icon: "🧹",
                  title: "Data Cleaning",
                  text: "Power Query • Excel",
                },
                {
                  icon: "📉",
                  title: "Visualization",
                  text: "Charts • KPIs • Slicers",
                },
              ].map((c) => (
                <div
                  key={c.title}
                  className="rounded-xl p-4 shadow-sm border bg-white"
                  style={{ borderColor: "#eadbff" }}
                >
                  <div className="text-2xl">{c.icon}</div>
                  <div
                    className="mt-2 font-semibold text-sm sm:text-base"
                    style={{ color: "#5e4b8a" }}
                  >
                    {c.title}
                  </div>
                  <p className="text-xs sm:text-sm text-slate-700">{c.text}</p>
                </div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* EDUCATION – timeline */}
        <section id="education" className="bg-white border-t border-slate-200">
          <div className="mx-auto max-w-6xl px-5 sm:px-6 md:px-12 py-12 md:py-16">
            <h3
              className="text-xl sm:text-2xl font-semibold mb-6 sm:mb-8"
              style={{ color: "#5e4b8a" }}
            >
              Education
            </h3>

            <div className="relative">
              <div
                className="absolute left-3 sm:left-4 top-0 bottom-0 w-1 rounded-full"
                style={{
                  background: "linear-gradient(180deg,#E0B0FF,#c7b3ff,#a0a8ff)",
                }}
              />
              <div className="space-y-6 sm:space-y-8">
                <TimelineItem
                  title="Avanthi PG College, Osmania University — MCA"
                  rightChips={[
                    { text: "2023–2025" },
                    { text: "8.4/10", filled: true },
                  ]}
                />
                <TimelineItem
                  title="Shashank Degree College, Telangana University — B.Sc (M.P.Cs)"
                  rightChips={[
                    { text: "2021–2023" },
                    { text: "8.8/10", filled: true },
                  ]}
                />
                <TimelineItem
                  title="Tagore Junior College, Banswada — Intermediate (MPC)"
                  rightChips={[
                    { text: "2018–2020" },
                    { text: "9.1/10", filled: true },
                  ]}
                />
              </div>
            </div>
          </div>
        </section>

        {/* SKILLS */}
        <section id="skills" className="bg-slate-100 border-t border-slate-200">
          <div className="mx-auto max-w-6xl px-5 sm:px-6 md:px-12 py-12 md:py-16">
            <h3
              className="text-xl sm:text-2xl font-semibold mb-6 sm:mb-8"
              style={{ color: "#5e4b8a" }}
            >
              Technical Skills
            </h3>
            <div className="grid grid-cols-3 gap-3 sm:gap-4">
              {[
                "Excel",
                "Advanced Excel",
                "SQL",
                "MySQL",
                "Python",
                "NumPy",
                "Pandas",
                "Matplotlib",
                "Power BI",
                "Power Query",
                "Pivot Tables",
                "GitHub",
              ].map((s) => (
                <div
                  key={s}
                  className="shadow-sm p-3 rounded-lg text-center text-sm transition"
                  style={{
                    backgroundColor: "#E0B0FF",
                    border: "1px solid #c792ff",
                    color: "#2b1e3f",
                  }}
                  onMouseEnter={(e) =>
                    (e.currentTarget.style.backgroundColor = "#d79aff")
                  }
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.backgroundColor = "#E0B0FF")
                  }
                >
                  {s}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* PROJECTS */}
        <section id="projects" className="bg-white border-t border-slate-200">
          <div className="mx-auto max-w-6xl px-5 sm:px-6 md:px-12 py-12 md:py-16">
            <h3 className="text-xl sm:text-2xl font-semibold mb-6 sm:mb-8 text-slate-900">
              Projects
            </h3>
            <div className="grid md:grid-cols-2 gap-5 md:gap-6">
              <div className="rounded-xl p-5 text-white shadow-lg bg-gradient-to-br from-cyan-500 to-blue-600 hover:translate-y-[-2px] hover:shadow-xl transition">
                <h4 className="font-semibold text-lg mb-2">
                  Employee Analytics Dashboard
                </h4>
                <p className="text-white/90">
                  Built an interactive Employee Analytics Dashboard using
                  Microsoft Excel with Pivot Tables, KPI Cards, Pivot Charts,
                  and Slicers to analyze employee salary, departments, gender,
                  and city-wise performance.
                </p>
              </div>
              <div className="rounded-xl p-5 text-white shadow-lg bg-gradient-to-br from-violet-500 to-fuchsia-600 hover:translate-y-[-2px] hover:shadow-xl transition">
                <h4 className="font-semibold text-lg mb-2">Sales Dashboard</h4>
                <p className="text-white/90">
                  Created an interactive Sales Dashboard in Excel to monitor
                  revenue, sales trends, product performance, and regional
                  analysis using charts and slicers.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section
          id="contact"
          className="bg-black text-white border-t border-slate-800"
        >
          <div className="mx-auto max-w-6xl px-5 sm:px-6 md:px-12 py-12">
            <h3 className="text-xl sm:text-2xl font-semibold mb-6">Contact</h3>
            <div className="flex flex-col md:flex-row md:items-center md:gap-8 gap-3">
              <div className="flex items-center gap-2">
                <span className="font-medium">Email:</span>
                <a
                  href="mailto:manogna489@gmail.com"
                  className="hover:underline"
                  style={{ color: "#E0B0FF" }}
                >
                  manogna489@gmail.com
                </a>
              </div>

              <div className="hidden md:block h-5 w-px bg-white/30" />

              <div className="flex items-center gap-2">
                <span className="font-medium">Phone:</span>
                <a
                  href="tel:+919390315298"
                  className="hover:underline"
                  style={{ color: "#E0B0FF" }}
                >
                  +91 93903 15298
                </a>
              </div>

              <div className="hidden md:block h-5 w-px bg-white/30" />

              <div className="flex items-center gap-2">
                <span className="font-medium">LinkedIn:</span>
                <a
                  href="http://www.linkedin.com/in/manogna-lendale-202a88284"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:underline"
                  style={{ color: "#E0B0FF" }}
                >
                  Profile Link
                </a>
              </div>

              <div className="hidden md:block h-5 w-px bg-white/30" />

              <div className="flex items-center gap-2">
                <span className="font-medium">GitHub:</span>
                {/* <span className="text-white/70"></span> */}
                <a
                  href="https://github.com/Manogna132"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:underline"
                  style={{ color: "#E0B0FF" }}
                >
                  Profile Link
                </a>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

/* ---------- Helpers ---------- */
type Chip = { text: string; filled?: boolean };

function TimelineItem({
  title,
  rightChips = [],
}: {
  title: string;
  rightChips?: Chip[];
}) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 24 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "-10% 0px -10% 0px" }}
      transition={{ duration: 0.5 }}
      className="relative pl-10 sm:pl-12"
    >
      {/* timeline dot */}
      <div
        className="absolute left-1.5 sm:left-1 top-2 w-4 h-4 sm:w-6 sm:h-6 rounded-full ring-4 ring-white"
        style={{ background: "#E0B0FF" }}
      />
      {/* card */}
      <div
        className="rounded-xl p-4 sm:p-5 shadow-sm border bg-white"
        style={{ borderColor: "#eadbff" }}
      >
        <div className="flex items-center justify-between gap-4 flex-wrap">
          <div className="font-semibold text-slate-900 text-sm sm:text-base">
            {title}
          </div>
          <div className="flex items-center gap-2">
            {rightChips.map((c, i) => (
              <span
                key={i}
                className="text-xs px-2 py-1 rounded-full"
                style={
                  c.filled
                    ? { background: "#E0B0FF", color: "#2b1e3f" }
                    : {
                        background: "#f6f1ff",
                        color: "#5e4b8a",
                        border: "1px solid #eadbff",
                      }
                }
              >
                {c.text}
              </span>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
