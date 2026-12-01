
import Link from "next/link";

const civilizations = [
  {
    slug: "mesopotamia",
    number: "01",
    name: "Mesopotamia",
    era: "c. 3500 BCE – 539 BCE",
    region: "Between the Tigris and Euphrates",
    subtitle: "THE WORLD'S FIRST CITIES",
    description:
      "Walk through the bustling streets of ancient Sumer, discover the people who built the first cities, and explore the beginnings of writing.",
    image:
      "https://curiosmos.com/wp-content/uploads/2019/03/uruk_illustration.webp",
    imageCaption: "Artistic reconstruction of ancient Uruk",
    highlights: ["First cities", "Cuneiform", "Ziggurats"],
  },
  {
    slug: "ancient-egypt",
    number: "02",
    name: "Ancient Egypt",
    era: "c. 3100 BCE – 30 BCE",
    region: "The Nile River valley",
    subtitle: "LIFE IN THE LAND OF PHARAOHS",
    description:
      "Experience daily life beside the Nile, meet the people of ancient Egypt, and discover the world of temples, kings and monumental pyramids.",
    image:
      "https://images.squarespace-cdn.com/content/v1/6047d405b02148755fb6e601/b215fd09-416f-422d-872e-2e8843556aae/image_2025-03-21_132120783.png?format=1000w",
    imageCaption: "Artistic reconstruction of daily life along the ancient Nile",
    highlights: ["Pharaohs", "Hieroglyphs", "Pyramids"],
  },
  {
    slug: "indus-valley",
    number: "03",
    name: "Indus Valley",
    era: "c. 2600 BCE – 1900 BCE",
    region: "Present-day Pakistan and northwest India",
    subtitle: "THE CITIES OF THE INDUS",
    description:
      "Enter a reconstructed Harappan city, see its inhabitants and markets, and explore the remarkable urban planning of the Indus world.",
    image:
      "https://images.squarespace-cdn.com/content/v1/6047d405b02148755fb6e601/7d031c97-049f-4b81-ae9b-41d9327118e5/Gemini_Generated_Image_z39ml3z39ml3z39m.png?format=1500w",
    imageCaption: "AI-generated artistic reconstruction of an Indus Valley city",
    highlights: ["Harappa", "Mohenjo-daro", "Urban planning"],
  },
  {
    slug: "ancient-china",
    number: "04",
    name: "Ancient China",
    era: "Shang dynasty: c. 1600–1046 BCE",
    region: "The Yellow River region and beyond",
    subtitle: "THE EARLY CHINESE WORLD",
    description:
      "Explore an early Chinese settlement, discover the Shang dynasty, and learn about bronze craftsmanship and oracle bone writing.",
    image:
      "https://static.wixstatic.com/media/c90d45_ba1dc2a4d0ba4764a0f59173d2a0bae3~mv2.png/v1/fill/w_1400,h_900,al_c,q_90/c90d45_ba1dc2a4d0ba4764a0f59173d2a0bae3~mv2.png",
    imageCaption: "Artistic reconstruction of a Shang dynasty settlement",
    highlights: ["Shang dynasty", "Oracle bones", "Bronze"],
  },
];

export default function CivilizationsPage() {
  return (
    <main className="civ-world">
      <nav className="civ-nav">
        <Link href="/" className="civ-logo">
          HISTORIA<span>.</span>
        </Link>

        <div className="civ-nav-links">
          <Link href="/">Home</Link>
          <Link href="/human-history">Human Evolution</Link>
          <Link href="/civilizations">Civilizations</Link>
        </div>

        <Link href="/" className="civ-nav-action">
          THE ARCHIVE ↗
        </Link>
      </nav>

      <header className="civ-hero">
        <div className="civ-hero-image" />
        <div className="civ-hero-shade" />

        <div className="civ-hero-content">
          <div className="civ-kicker">
            <span />
            HISTORIA — CHAPTER 02
          </div>

          <h1>
            WORLDS THAT
            <br />
            <em>CHANGED</em> HISTORY.
          </h1>

          <p>
            Before the modern world, extraordinary civilizations
            built cities, shaped ideas and transformed human life.
            Step inside their worlds.
          </p>

          <a href="#civilization-worlds" className="civ-explore-button">
            EXPLORE THE FOUR WORLDS <span>↓</span>
          </a>
        </div>

        <div className="civ-hero-bottom">
          <span>FOUR ANCIENT CIVILIZATIONS</span>
          <span>3500 BCE — ONWARD</span>
        </div>
      </header>

      <section className="civ-intro" id="civilization-worlds">
        <div>
          <div className="civ-kicker">
            <span /> THE ANCIENT WORLD
          </div>
          <h2>Step into another time.</h2>
        </div>

        <p>
          These are not just names in a history book. Each world
          had its own people, cities, traditions, inventions and
          stories. Choose one to explore its history.
        </p>
      </section>

      <section className="civ-card-grid">
        {civilizations.map((civilization) => (
          <Link
            href={`/civilizations/${civilization.slug}`}
            className="civ-card"
            key={civilization.slug}
          >
            <div className="civ-card-image">
              <img
                src={civilization.image}
                alt={civilization.imageCaption}
                loading="lazy"
              />

              <div className="civ-card-image-shade" />

              <span className="civ-card-number">
                {civilization.number}
              </span>

              <span className="civ-card-image-caption">
                {civilization.imageCaption}
              </span>

              <span className="civ-card-open">↗</span>
            </div>

            <div className="civ-card-body">
              <div className="civ-card-subtitle">
                {civilization.subtitle}
              </div>

              <h3>{civilization.name}</h3>

              <p>{civilization.description}</p>

              <div className="civ-tags">
                {civilization.highlights.map((highlight) => (
                  <span key={highlight}>{highlight}</span>
                ))}
              </div>

              <div className="civ-card-details">
                <div>
                  <span>HISTORICAL PERIOD</span>
                  <strong>{civilization.era}</strong>
                </div>

                <div>
                  <span>REGION</span>
                  <strong>{civilization.region}</strong>
                </div>
              </div>

              <div className="civ-card-link">
                ENTER THIS CIVILIZATION <span>↗</span>
              </div>
            </div>
          </Link>
        ))}
      </section>

      <section className="civ-ending">
        <div className="civ-kicker">
          <span /> THE HUMAN STORY
        </div>

        <h2>Every civilization leaves a legacy.</h2>

        <p>
          Discover how the ancient world helped shape the world we
          live in today.
        </p>

        <Link href="/human-history" className="civ-explore-button">
          GO BACK IN TIME <span>↗</span>
        </Link>
      </section>

      <footer className="civ-footer">
        <Link href="/" className="civ-logo">
          HISTORIA<span>.</span>
        </Link>

        <p>THE STORY OF HUMANITY</p>
        <span>CHAPTER 02 — CIVILIZATIONS</span>
      </footer>
    </main>
  );
}
