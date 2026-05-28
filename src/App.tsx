import { useState } from "react";
import "./App.css";

type TabDef = { label: string; icon: string };

const SECONDARY_TABS: TabDef[] = [
  { label: "At a glance", icon: "star" },
  { label: "Engagement tools", icon: "bolt" },
  { label: "Quizzes", icon: "quiz" },
  { label: "Badges", icon: "badge" },
  { label: "Resources", icon: "rocket" },
];

const CONTENT_TABS = ["Teaching tools", "Assessment", "Analytics", "Homework"];

function TabIcon({ name }: { name: string }) {
  const common = {
    width: 18,
    height: 18,
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.6,
  };
  switch (name) {
    case "star":
      return (
        <svg viewBox="0 0 24 24" {...common} aria-hidden="true">
          <path d="M12 3l2.6 5.4 5.9.8-4.3 4.1 1.1 5.9L12 16.9 6.7 19.2l1.1-5.9L3.5 9.2l5.9-.8L12 3z" />
        </svg>
      );
    case "bolt":
      return (
        <svg viewBox="0 0 24 24" {...common} aria-hidden="true">
          <path d="M13 3L5 14h6l-1 7 8-11h-6l1-7z" />
        </svg>
      );
    case "quiz":
      return (
        <svg viewBox="0 0 24 24" {...common} aria-hidden="true">
          <rect x="3.5" y="5" width="17" height="13" rx="1.5" />
          <path d="M7 9h6M7 12h8M7 15h5" />
        </svg>
      );
    case "badge":
      return (
        <svg viewBox="0 0 24 24" {...common} aria-hidden="true">
          <path d="M12 3l2.5 4.5L20 9l-3.5 3.5.8 5L12 15l-5.3 2.5.8-5L4 9l5.5-1.5L12 3z" />
          <path d="M9 17l-1 4 4-2 4 2-1-4" />
        </svg>
      );
    case "rocket":
      return (
        <svg viewBox="0 0 24 24" {...common} aria-hidden="true">
          <path d="M14 4c4 0 6 2 6 6-2 0-3 1-5 3l-4 4-4-1-1-4 4-4c2-2 3-3 4-4z" />
          <path d="M9 15l-3 3 1 2 2 1 3-3" />
          <circle cx="15" cy="9" r="1.4" />
        </svg>
      );
    default:
      return null;
  }
}

function WaveDivider() {
  return (
    <svg
      className="wave-divider"
      viewBox="0 0 1200 40"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path
        d="M0 18 C 120 38, 240 0, 360 18 S 600 38, 720 18 840 0, 960 18 1140 38, 1200 18 L1200 40 L0 40 Z"
        fill="#ffffff"
      />
    </svg>
  );
}

function FlagDecor({ flip = false }: { flip?: boolean }) {
  return (
    <svg
      className={`flag-decor ${flip ? "flip" : ""}`}
      viewBox="0 0 80 60"
      aria-hidden="true"
    >
      {flip ? (
        <>
          <path d="M55 50 L55 18 L30 25 L55 32" fill="#7fb7ea" />
          <circle cx="20" cy="14" r="1.6" fill="#f4c64a" />
          <circle cx="14" cy="22" r="1.4" fill="#7fb7ea" />
          <circle cx="22" cy="30" r="1.4" fill="#84c83d" />
          <circle cx="10" cy="10" r="1.2" fill="#f4c64a" />
        </>
      ) : (
        <>
          <circle cx="22" cy="28" r="10" fill="#fcd86a" />
          <path
            d="M22 14 L22 8 M14 22 L8 22 M30 22 L36 22 M16 18 L12 14 M28 18 L32 14"
            stroke="#fcd86a"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <circle cx="55" cy="14" r="1.4" fill="#84c83d" />
          <circle cx="62" cy="22" r="1.4" fill="#7fb7ea" />
          <circle cx="58" cy="34" r="1.4" fill="#f4c64a" />
          <circle cx="68" cy="10" r="1.2" fill="#f4c64a" />
        </>
      )}
    </svg>
  );
}

function App() {
  const [activeSecondary, setActiveSecondary] = useState("At a glance");
  const [activeContent, setActiveContent] = useState("Teaching tools");

  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="topbar-inner">
          <a
            href="#"
            className="brand"
            onClick={(e) => e.preventDefault()}
            aria-label="Home"
          >
            <span className="brand-pill">
              <span className="brand-text">IXL</span>
            </span>
          </a>

          <nav className="main-nav" aria-label="Primary">
            <a
              href="#"
              className="nav-link active"
              onClick={(e) => e.preventDefault()}
            >
              My IXL
            </a>
            <a
              href="#"
              className="nav-link"
              onClick={(e) => e.preventDefault()}
            >
              Learning
            </a>
            <a
              href="#"
              className="nav-link"
              onClick={(e) => e.preventDefault()}
            >
              Assessment
            </a>
            <a
              href="#"
              className="nav-link"
              onClick={(e) => e.preventDefault()}
            >
              Analytics
            </a>
            <a
              href="#"
              className="nav-link"
              onClick={(e) => e.preventDefault()}
            >
              Homework
            </a>
          </nav>

          <div className="top-actions">
            <button className="top-btn" aria-label="Search">
              <svg
                viewBox="0 0 24 24"
                width="20"
                height="20"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <circle cx="11" cy="11" r="6" />
                <path d="M20 20l-4-4" strokeLinecap="round" />
              </svg>
            </button>
            <button className="top-btn bell" aria-label="Notifications">
              <svg
                viewBox="0 0 24 24"
                width="18"
                height="18"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M6 17h12l-1.5-2v-4a4.5 4.5 0 10-9 0v4L6 17z" />
                <path d="M10 20a2 2 0 004 0" />
              </svg>
            </button>
            <button className="top-btn avatar-btn" aria-label="Profile">
              <span className="avatar"></span>
            </button>
          </div>
        </div>
      </header>

      <div
        className="secondary-tabs"
        role="tablist"
        aria-label="Dashboard sections"
      >
        <div className="secondary-tabs-inner">
          {SECONDARY_TABS.map((tab) => (
            <button
              key={tab.label}
              type="button"
              role="tab"
              aria-selected={activeSecondary === tab.label}
              className={`sec-tab ${activeSecondary === tab.label ? "active" : ""}`}
              onClick={() => setActiveSecondary(tab.label)}
            >
              <TabIcon name={tab.icon} />
              <span>{tab.label}</span>
            </button>
          ))}
        </div>
      </div>

      <main className="dashboard-shell">
        <div className="welcome-row">
          <h1>Welcome, Teacher!</h1>
          <button type="button" className="students-pill">
            All students
            <svg
              viewBox="0 0 24 24"
              width="16"
              height="16"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path
                d="M6 9l6 6 6-6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </div>

        <div className="welcome-banner">
          <FlagDecor />
          <p>
            Getting started with IXL is easy! We&apos;ve put together a helpful{" "}
            <a href="#" onClick={(e) => e.preventDefault()}>
              welcome kit
            </a>{" "}
            to lead the way.
          </p>
          <FlagDecor flip />
        </div>

        <article className="summary-card">
          <div className="summary-top">
            <div className="summary-top-inner">
              <span className="label">THIS YEAR, WE&apos;VE ANSWERED</span>
              <span className="big-num">0</span>
              <span className="label">QUESTIONS!</span>
            </div>
            <WaveDivider />
          </div>

          <div className="summary-body">
            <section className="skill-progress">
              <h2>Skill progress</h2>
              <div className="skill-inner">
                <div className="stat-lines">
                  <p>
                    <strong>0</strong>
                    <span>SKILLS MASTERED</span>
                  </p>
                  <p>
                    <strong>0</strong>
                    <span>SKILLS PROFICIENT</span>
                  </p>
                  <p>
                    <strong>0</strong>
                    <span>SKILLS PRACTICED</span>
                  </p>
                </div>
                <div className="mountain-wrap">
                  <img
                    className="mountain-illustration"
                    src="https://www.ixl.com/assets/analytics/teacher/teacherDashboard/mountain-icon-no-data.svg"
                    alt=""
                  />
                </div>
              </div>
              <div className="footline">
                <svg
                  viewBox="0 0 24 24"
                  width="14"
                  height="14"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M13 3L5 14h6l-1 7 8-11h-6l1-7z" />
                </svg>
                0 skills practiced this week
                <span className="chev">›</span>
              </div>
            </section>

            <section className="time-spent">
              <h2>Time spent</h2>
              <div className="ring-wrap">
                <div className="ring">
                  <div className="ring-inner">
                    <span className="ring-num">
                      0 <em>hr</em>
                    </span>
                    <small>THIS YEAR</small>
                  </div>
                </div>
                <ul className="legend">
                  <li>
                    <span className="dot dark"></span>SCHOOL
                  </li>
                  <li>
                    <span className="dot light"></span>HOME
                  </li>
                </ul>
              </div>
              <div className="footline">
                <svg
                  viewBox="0 0 24 24"
                  width="14"
                  height="14"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M13 3L5 14h6l-1 7 8-11h-6l1-7z" />
                </svg>
                0 students on IXL now
                <span className="chev">›</span>
              </div>
            </section>
          </div>
        </article>

        <div
          className="content-tabs"
          role="tablist"
          aria-label="Content sections"
        >
          {CONTENT_TABS.map((tab) => (
            <button
              key={tab}
              type="button"
              role="tab"
              aria-selected={activeContent === tab}
              className={`content-tab ${activeContent === tab ? "active" : ""}`}
              onClick={() => setActiveContent(tab)}
            >
              {tab}
            </button>
          ))}
        </div>

        <section className="content-grid">
          <article className="panel">
            <h3>Suggested skills</h3>
            <p>
              Suggest skills to your students by clicking the star next to each
              skill! Your students will see everything you&apos;ve assigned on
              their dashboard.
            </p>
          </article>

          <article className="panel">
            <div className="panel-head">
              <h3>Pinned skill plans</h3>
              <a href="#" onClick={(e) => e.preventDefault()}>
                Go to skill plans <span className="chev">›</span>
              </a>
            </div>
            <p>
              Get ready-made skill plans that perfectly match your state
              standards, textbooks, and more! Pin your plans for easy access.
            </p>
            <div className="pinned-illustration" aria-hidden="true">
              <div className="leaf"></div>
              <div className="board"></div>
              <div className="pencil"></div>
            </div>
          </article>
        </section>
      </main>

      <button type="button" className="floating-help" aria-label="Help">
        <span>R</span>
        <span className="ping" aria-hidden="true"></span>
      </button>
    </div>
  );
}

export default App;
