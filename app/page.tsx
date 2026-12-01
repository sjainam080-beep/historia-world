
import Link from "next/link";

const sections = [
  {
    number: "01",
    title: "Human Evolution",
    description:
      "Travel millions of years into the past and discover the ancient relatives who shaped humanity.",
    image:
      "https://www.sapiens.org/app/uploads/2023/05/01_Evolution-depicted-on-museum-wall-1.jpg",
    href: "/human-history",
    label: "EXPLORE HUMAN ORIGINS",
  },
  {
    number: "02",
    title: "Ancient Civilizations",
    description:
      "Discover the extraordinary societies that built cities, monuments and empires.",
    image:
      "https://images.unsplash.com/photo-1568322445389-f64ac2515020?w=1200&q=85",
    href: "/civilizations",
    label: "DISCOVER CIVILIZATIONS",
  },
  {
    number: "03",
    title: "World Timeline",
    description:
      "Explore the defining moments that transformed the human world.",
    image:
      "https://images.unsplash.com/photo-1461360370896-922624d12aa1?w=1200&q=85",
    href: "/timeline",
    label: "TRAVEL THROUGH TIME",
  },
  {
    number: "04",
    title: "Discoveries & Facts",
    description:
      "Uncover remarkable inventions, discoveries and surprising stories from history.",
    image:
      "https://images.unsplash.com/photo-1461360228754-6e81c478b882?w=1200&q=85",
    href: "/discoveries",
    label: "EXPLORE THE ARCHIVE",
  },
];

export default function HomePage() {
  return (
    <main className="home-page">
      <header className="navbar">
        <Link href="/" className="brand" aria-label="HISTORIA home">
          <span className="brand-copy">
            <strong>HISTORIA</strong>
            <small>THE STORY OF HUMANITY</small>
          </span>
        </Link>

        <nav className="nav-links" aria-label="Main navigation">
          <Link href="/">Home</Link>
          <Link href="/human-history">Human Evolution</Link>
          <Link href="/civilizations">Civilizations</Link>
          <Link href="/timeline">Timeline</Link>
        </nav>

        <Link href="/human-history" className="nav-cta">
          BEGIN EXPLORING <span aria-hidden="true">↗</span>
        </Link>
      </header>

      <section className="hero">
        <div className="hero-background" />
        <div className="hero-overlay" />

        <div className="hero-content">
          <p className="eyebrow">
            <span className="eyebrow-line" />
            THE HUMAN HISTORY ARCHIVE
          </p>

          <h1>
            BEFORE US.
            <br />
            <span>BEYOND TIME.</span>
          </h1>

          <p className="hero-description">
            Every civilization has a beginning. Every discovery
            has a story. Explore the extraordinary journey of
            humanity, from our earliest ancestors to the world
            we know today.
          </p>

          <div className="hero-actions">
            <Link href="/human-history" className="primary-btn">
              EXPLORE HUMAN EVOLUTION <span aria-hidden="true">↗</span>
            </Link>

            <Link href="/civilizations" className="secondary-btn">
              DISCOVER CIVILIZATIONS
            </Link>
          </div>
        </div>

        <div className="hero-bottom">
          <span>ONE PLANET. MILLIONS OF STORIES.</span>
          <span>SCROLL TO EXPLORE <span aria-hidden="true">↓</span></span>
        </div>
      </section>

      <section className="home-intro">
        <div className="intro-heading">
          <p className="eyebrow">A JOURNEY THROUGH TIME</p>
          <h2>
            The story of us
            <br />
            <span>is just beginning.</span>
          </h2>
        </div>

        <p className="intro-description">
          From the first human ancestors to the rise of powerful
          civilizations, history is a story of survival,
          imagination, innovation and change. Step into the
          archive and explore each chapter at your own pace.
        </p>
      </section>

      <section className="home-collection">
        <div className="collection-heading">
          <div>
            <p className="eyebrow">THE HISTORIA COLLECTION</p>
            <h2>Choose your chapter.</h2>
          </div>

          <span className="chapter-count">
            <strong>04</strong> CHAPTERS
          </span>
        </div>

        <div className="collection-grid">
          {sections.map((section) => (
            <Link
              href={section.href}
              className="collection-card"
              key={section.number}
            >
              <div
                className="collection-image"
                style={{
                  backgroundImage: `url("${section.image}")`,
                }}
              />

              <div className="collection-shade" />

              <div className="collection-card-content">
                <span className="collection-number">
                  CHAPTER {section.number}
                </span>

                <h3>{section.title}</h3>

                <p>{section.description}</p>

                <span className="collection-link">
                  {section.label}
                  <span aria-hidden="true">↗</span>
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="home-final">
        <p className="eyebrow">THE ARCHIVE IS OPEN</p>

        <h2>
          History isn&apos;t
          <br />
          <span>just the past.</span>
        </h2>

        <p>
          It is the story of how we became who we are.
          Start exploring.
        </p>

        <Link href="/human-history" className="primary-btn">
          BEGIN THE JOURNEY <span aria-hidden="true">↗</span>
        </Link>
      </section>

      <footer className="footer home-footer">
        <Link href="/" className="footer-brand" aria-label="HISTORIA home">
          HISTORIA
        </Link>

        <p>AN ARCHIVE OF HUMANITY, THROUGH TIME.</p>

        <span className="footer-year">EST. 2026</span>
      </footer>
    </main>
  );
}
