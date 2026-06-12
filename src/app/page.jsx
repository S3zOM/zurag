"use client";

import { useEffect, useMemo, useState } from "react";

const sections = [
  {
    id: "grid1",
    countId: "cnt1",
    title: "First Days",
    label: "Chapter One",
    ghost: "I",
    labels: [
      "Welcome Day",
      "First Assembly",
      "Meet the Teacher",
      "New Faces",
      "Morning Circle",
      "Class Photo",
      "First Lesson",
      "Partner Work",
      "Classroom Tour",
      "Name Tags",
      "Ice Breakers",
      "Read Aloud",
      "Snack Time",
      "Afternoon Play",
      "Art Corner",
      "Library Visit",
      "Science Lab",
      "Music Class",
      "PE Day",
      "Friday Fun",
    ],
  },
  {
    id: "grid2",
    countId: "cnt2",
    title: "Adventures Together",
    label: "Chapter Two",
    ghost: "II",
    labels: [
      "Field Trip",
      "Workshop",
      "Sports Day",
      "Lunchtime",
      "On the Road",
      "Group Project",
      "Science Fair",
      "Drama Class",
      "Cultural Day",
      "Cooking Class",
      "Garden Club",
      "Book Fair",
      "Nature Walk",
      "Swimming",
      "Art Exhibition",
      "Team Game",
      "Movie Day",
      "Guest Speaker",
      "Debate Club",
      "Tech Class",
    ],
  },
  {
    id: "grid3",
    countId: "cnt3",
    title: "Milestones & Memories",
    label: "Chapter Three",
    ghost: "III",
    labels: [
      "End of Term",
      "Award Ceremony",
      "Talent Show",
      "Graduation Day",
      "Farewell Party",
      "Class Photo",
      "Yearbook",
      "Trophy Day",
      "Last Lesson",
      "Final Assembly",
      "Best Moments",
      "Thank You Day",
      "Teacher Gifts",
      "Prom Night",
      "Certificate Day",
      "Reflection",
      "Yearbook Sign",
      "Goodbye Circle",
      "Alumni Photo",
      "See You Soon",
    ],
  },
];

const widePos = new Set([0, 7, 14]);
const tallPos = new Set([3, 11]);

// Manual image assignment:
// 1) Put your images in public/.
// 2) Add the file names below (just the file name, not the full path).
// 3) The component will load each image from /<fileName>.
// 4) Use up to 20 images per section.
const manualImageNames = [
  [
    // Section 1 images (first semester)
    "photo1.jpeg",
    "photo2.jpeg",
    "photo3.jpeg",
    "photo4.jpeg",
    "photo5.jpeg",
    "photo6.jpeg",
    "photo7.jpeg",
    "photo8.jpeg",
    "photo9.jpeg",
    "photo10.jpeg",
    "photo11.jpeg",
    "photo12.jpeg",
    "photo13.jpeg",
    "photo14.jpeg",
    "photo15.jpeg",
    "photo16.jpeg",
    "photo17.jpeg",
    "photo18.jpeg",
    "photo19.jpeg",
    "photo20.jpeg",
  ],
  [
    // Section 2 images (school camp)
    "photo21.jpeg",
    "photo22.jpeg",
    "photo23.jpeg",
    "photo24.jpeg",
    "photo25.jpeg",
    "photo26.jpeg",
    "photo27.jpeg",
    "photo28.jpeg",
    "photo29.jpeg",
    "photo30.jpeg",
    "photo31.jpeg",
    "photo32.jpeg",
    "photo33.jpeg",
    "photo34.jpeg",
    "photo35.jpeg",
    "photo36.jpeg",
    "photo37.jpeg",
    "photo38.jpeg",
    "photo39.jpeg",
    "photo40.jpeg",
  ],
  [
    // Section 3 images (last semester)
    "photo41.jpeg",
    "photo42.jpeg",
    "photo43.jpeg",
    "photo44.jpeg",
    "photo45.jpeg",
    "photo46.jpeg",
    "photo47.jpeg",
    "photo48.jpeg",
    "photo49.jpeg",
    "photo50.jpeg",
    "photo51.jpeg",
    "photo52.jpeg",
    "photo53.jpeg",
    "photo54.jpeg",
    "photo55.jpeg",
    "photo56.jpeg",
    "photo57.jpeg",
    "photo58.jpeg",
    "photo59.jpeg",
    "photo60.jpeg",
  ],
];

const initialSlots = sections.map((section, sectionIndex) =>
  section.labels.map((label, slotIndex) => ({
    label,
    imgSrc:
      manualImageNames[sectionIndex] && manualImageNames[sectionIndex][slotIndex]
        ? `/${manualImageNames[sectionIndex][slotIndex]}`
        : "",
  })),
);

export default function Home() {
  const [slots, setSlots] = useState(initialSlots);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);
  const [navVisible, setNavVisible] = useState(false);
  const logoSrc = "/logo.png";
  const [particles] = useState(() =>
    Array.from({ length: 18 }, () => ({
      left: `${Math.random() * 100}%`,
      size: Math.random() * 14 + 4,
      duration: Math.random() * 14 + 8,
      delay: Math.random() * 12,
      opacity: Math.random() * 0.3 + 0.05,
    })),
  );

  const filledSlots = useMemo(
    () =>
      slots
        .flatMap((section, sectionIndex) =>
          section
            .map((slot, slotIndex) =>
              slot.imgSrc
                ? { ...slot, sectionIndex, slotIndex }
                : null,
            )
            .filter(Boolean),
        )
        .filter(Boolean),
    [slots],
  );

  useEffect(() => {
    const handleScroll = () => {
      setNavVisible(window.scrollY > window.innerHeight * 0.55);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      },
      { threshold: 0.08 },
    );

    document.querySelectorAll("[data-obs]").forEach((node) => io.observe(node));
    document.querySelectorAll(".photo-slot").forEach((node) => io.observe(node));

    return () => io.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = lightboxOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [lightboxOpen]);

  const handleSlotClick = (sectionIndex, slotIndex) => {
    const slot = slots[sectionIndex][slotIndex];
    if (!slot.imgSrc) return;
    const index = filledSlots.findIndex(
      (item) =>
        item.sectionIndex === sectionIndex && item.slotIndex === slotIndex,
    );
    if (index >= 0) {
      setLightboxIndex(index);
      setLightboxOpen(true);
    }
  };

  const handleLightboxNav = (direction) => {
    if (!filledSlots.length) return;
    setLightboxIndex((current) => {
      return (
        (current + direction + filledSlots.length) % filledSlots.length
      );
    });
  };

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!lightboxOpen) return;
      if (e.key === "Escape") setLightboxOpen(false);
      if (e.key === "ArrowLeft") handleLightboxNav(-1);
      if (e.key === "ArrowRight") handleLightboxNav(1);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [lightboxOpen, filledSlots.length]);

  const currentLightbox = filledSlots[lightboxIndex] || null;

  return (
    <>
      <nav className={`nav ${navVisible ? "show" : ""}`} id="nav">
        <div className="nav-brand">
          <div className="nav-brand-logo" id="navLogoRing">
            {logoSrc ? (
              <img src={logoSrc} alt="School Logo" />
            ) : (
              <span className="nav-logo-ph" id="navLogoPh">
                S
              </span>
            )}
          </div>
          <span className="nav-brand-text">Class Album</span>
        </div>
        <ul className="nav-links">
          <li>
            <a href="#s1">First Days</a>
          </li>
          <li>
            <a href="#s2">Adventures</a>
          </li>
          <li>
            <a href="#s3">Milestones</a>
          </li>
        </ul>
        <span className="nav-count" id="navCount">
          {filledSlots.length} / 60 photos
        </span>
      </nav>

      <header className="hero" id="hero">
        {particles.map((particle, index) => (
          <div
            key={index}
            className="particle"
            style={{
              left: particle.left,
              width: `${particle.size}px`,
              height: `${particle.size}px`,
              animationDuration: `${particle.duration}s`,
              animationDelay: `${particle.delay}s`,
              opacity: particle.opacity,
            }}
          />
        ))}

        <div className="hero-logo-wrap">
          <div
            className="school-logo-ring"
            id="logoRing"
            title="School logo"
          >
            {logoSrc ? (
              <img id="logoImg" src={logoSrc} alt="School Logo" />
            ) : (
              <div className="school-logo-ph" id="logoPh">
                <svg
                  width="26"
                  height="26"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  viewBox="0 0 24 24"
                >
                  <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                  <polyline points="9 22 9 12 15 12 15 22" />
                </svg>
                <span>School Logo</span>
              </div>
            )}
          </div>
          <p className="hero-school-name">Click logo to upload</p>
        </div>

        <p className="hero-year">Class of 2024 – 2025</p>
        <h1 className="hero-title">
          Our <em>Class</em>
          <br /> Album
        </h1>
        <div className="hero-rule" />
        <p className="hero-sub">
          A collection of shared moments, laughter, and growth — all in one place.
        </p>
        <div className="hero-stats">
          <div className="hero-stat">
            <div className="hero-stat-num">3</div>
            <div className="hero-stat-label">Chapters</div>
          </div>
          <div className="hero-stat">
            <div className="hero-stat-num" id="statPhotos">
              {filledSlots.length}
            </div>
            <div className="hero-stat-label">Photos</div>
          </div>
          <div className="hero-stat">
            <div className="hero-stat-num">60</div>
            <div className="hero-stat-label">Memories</div>
          </div>
        </div>
        <div className="hero-scroll">
          <div className="scroll-line" />
          Scroll to explore
        </div>
      </header>

      {sections.map((section, sectionIndex) => (
        <div className="section-wrap" id={`s${sectionIndex + 1}`} key={section.id}>
          <div className="section-ghost-num">{section.ghost}</div>
          <div className="section-inner">
            <div className="section-header" data-obs>
              <div>
                <p className="section-eyebrow">{section.label}</p>
                <h2 className="section-title">{section.title}</h2>
              </div>
              <div className="section-count-badge" id={section.countId}>
                {slots[sectionIndex].filter((slot) => slot.imgSrc).length} / 20
              </div>
            </div>
            <div className="section-divider" data-obs />
            <div className="photo-grid" id={section.id}>
              {section.labels.map((label, slotIndex) => {
                const slot = slots[sectionIndex][slotIndex];
                const filled = Boolean(slot.imgSrc);
                return (
                  <div
                    key={`${sectionIndex}-${slotIndex}`}
                    className={`photo-slot${widePos.has(slotIndex) ? " wide" : ""}${tallPos.has(slotIndex) ? " tall" : ""}`}
                    data-section-idx={sectionIndex}
                    data-slot-idx={slotIndex}
                    onClick={() => handleSlotClick(sectionIndex, slotIndex)}
                  >
                    {!filled && (
                      <div className="photo-placeholder">
                        <svg
                          width="28"
                          height="28"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.5"
                          viewBox="0 0 24 24"
                        >
                          <rect x="3" y="3" width="18" height="18" rx="3" />
                          <circle cx="8.5" cy="8.5" r="1.5" />
                          <path d="m21 15-5-5L5 21" />
                        </svg>
                        <span>Add Photo</span>
                      </div>
                    )}
                    {filled && <img src={slot.imgSrc} alt={label} />}
                    <div className="photo-overlay">
                      <span className="overlay-label">{label}</span>
                      <div className="overlay-icon">
                        <svg
                          width="14"
                          height="14"
                          fill="none"
                          stroke="#fff"
                          strokeWidth="2"
                          viewBox="0 0 24 24"
                        >
                          <circle cx="11" cy="11" r="8" />
                          <path d="m21 21-4.35-4.35" />
                        </svg>
                      </div>
                    </div>
                    <div className="slot-num">{String(slotIndex + 1).padStart(2, "0")}</div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      ))}

      <div className="sep">
        <div className="sep-line" />
        <div className="sep-icon">✦ ✦ ✦</div>
        <div className="sep-line" />
      </div>

      <footer>
        <div className="ft-logo" id="ftLogo">
          {logoSrc ? (
            <img id="ftLogoImg" src={logoSrc} alt="School Logo" />
          ) : (
            <span className="ft-logo-ph" id="ftLogoPh">
              ✦
            </span>
          )}
        </div>
        <p className="ft-title">Class Album</p>
        <p className="ft-sub">Every picture tells our story</p>
        <div className="ft-divider" />
        <span className="ft-year">Class of 2024 – 2025</span>
      </footer>

      <div className={`lightbox${lightboxOpen ? " active" : ""}`} id="lightbox" onClick={(event) => { if (event.target === event.currentTarget) setLightboxOpen(false); }}>
        <button className="lb-close" id="lbClose" type="button" onClick={() => setLightboxOpen(false)}>
          ✕
        </button>
        <button className="lb-nav lb-prev" id="lbPrev" type="button" onClick={() => handleLightboxNav(-1)}>
          ‹
        </button>
        <img className="lb-img" id="lbImg" src={currentLightbox?.imgSrc || ""} alt={currentLightbox?.label || ""} />
        <button className="lb-nav lb-next" id="lbNext" type="button" onClick={() => handleLightboxNav(1)}>
          ›
        </button>
        <div className="lb-counter" id="lbCounter">
          {filledSlots.length ? `${lightboxIndex + 1} / ${filledSlots.length}` : "0 / 0"}
        </div>
      </div>
    </>
  );
}
