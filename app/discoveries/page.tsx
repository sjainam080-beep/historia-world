
"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import "./page.css";

type Discovery = {
  id: number;
  title: string;
  category: string;
  period: string;
  civilization: string;
  description: string;
  importance: string;
  image: string;
  year: string;
};

const discoveries: Discovery[] = [
  {
    id: 1,
    title: "The Invention of Writing",
    category: "Communication",
    period: "c. 3400 BCE",
    civilization: "Mesopotamia",
    description:
      "In ancient Mesopotamia, people developed cuneiform, one of the earliest known writing systems. It began as a way to record goods, trade and administration.",
    importance:
      "Writing transformed human civilization. People could preserve knowledge, record laws, manage cities and pass information across generations.",
    image:
      "https://images.unsplash.com/photo-1455390582262-044cdead277a?w=1200",
    year: "3400 BCE",
  },
  {
    id: 2,
    title: "The Great Pyramids",
    category: "Architecture",
    period: "c. 2560 BCE",
    civilization: "Ancient Egypt",
    description:
      "The Great Pyramid of Giza was built during the reign of Pharaoh Khufu. It became one of the most extraordinary architectural achievements of the ancient world.",
    importance:
      "Its construction demonstrates the Egyptians' advanced engineering, organisation, mathematics and ability to coordinate enormous building projects.",
    image:
      "https://images.unsplash.com/photo-1503177119275-0aa32b3a9368?w=1200",
    year: "2560 BCE",
  },
  {
    id: 3,
    title: "The Wheel",
    category: "Technology",
    period: "c. 3500 BCE",
    civilization: "Mesopotamia",
    description:
      "Some of the earliest known wheeled vehicles appeared in Mesopotamia. The wheel also became important in pottery production.",
    importance:
      "The wheel changed transportation, manufacturing and trade, helping people move goods and build more connected societies.",
    image:
      "https://images.unsplash.com/photo-1516979187457-637abb4f9353?w=1200",
    year: "3500 BCE",
  },
  {
    id: 4,
    title: "The Indus City Network",
    category: "Engineering",
    period: "c. 2600 BCE",
    civilization: "Indus Valley",
    description:
      "Cities such as Mohenjo-daro and Harappa developed carefully planned streets, standardised bricks and sophisticated drainage systems.",
    importance:
      "Their urban planning reveals remarkable knowledge of construction, sanitation and organised city life thousands of years ago.",
    image:
      "https://images.unsplash.com/photo-1567157577867-05ccb1388e66?w=1200",
    year: "2600 BCE",
  },
  {
    id: 5,
    title: "Papermaking",
    category: "Communication",
    period: "c. 105 CE",
    civilization: "Ancient China",
    description:
      "Papermaking is traditionally associated with Cai Lun, a Chinese court official during the Han dynasty, who improved the process around 105 CE.",
    importance:
      "Paper made recording and sharing information more practical and helped knowledge spread across societies.",
    image:
      "https://images.unsplash.com/photo-1532012197267-da84d127e765?w=1200",
    year: "105 CE",
  },
  {
    id: 6,
    title: "The Compass",
    category: "Technology",
    period: "Ancient China",
    civilization: "Ancient China",
    description:
      "Early magnetic compasses were developed in China. Over time, they became important tools for navigation.",
    importance:
      "The compass helped sailors navigate more reliably and contributed to long-distance maritime travel and global connections.",
    image:
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=1200",
    year: "Ancient era",
  },
  {
    id: 7,
    title: "The Printing Revolution",
    category: "Communication",
    period: "c. 1450 CE",
    civilization: "Europe",
    description:
      "Johannes Gutenberg's movable-type printing press helped make the production of books faster and more consistent in Europe.",
    importance:
      "Printing accelerated the spread of ideas, education, scientific discoveries and literature.",
    image:
      "https://images.unsplash.com/photo-1507842217343-583bb7270b66?w=1200",
    year: "1450 CE",
  },
  {
    id: 8,
    title: "The Industrial Revolution",
    category: "Technology",
    period: "From c. 1760 CE",
    civilization: "Britain",
    description:
      "New machines, factories and improved steam power transformed manufacturing and transportation during the Industrial Revolution.",
    importance:
      "It changed how people worked, travelled and lived, shaping the modern industrial world.",
    image:
      "https://images.unsplash.com/photo-1513828583688-c52646db42da?w=1200",
    year: "1760 CE",
  },
];

const facts = [
  {
    number: "01",
    title: "The world's earliest known writing",
    text: "Cuneiform developed in ancient Mesopotamia and was initially used for practical record-keeping.",
    civilization: "MESOPOTAMIA",
  },
  {
    number: "02",
    title: "A civilisation with advanced drainage",
    text: "Many Indus Valley cities had carefully planned streets and covered drainage systems.",
    civilization: "INDUS VALLEY",
  },
  {
    number: "03",
    title: "The ancient Egyptian calendar",
    text: "Egyptians developed a 365-day civil calendar that helped organise agriculture and administration.",
    civilization: "ANCIENT EGYPT",
  },
  {
    number: "04",
    title: "China's ancient inventions",
    text: "Paper, printing, gunpowder and the compass are commonly known as the Four Great Inventions of ancient China.",
    civilization: "ANCIENT CHINA",
  },
  {
    number: "05",
    title: "The Great Pyramid's long record",
    text: "The Great Pyramid of Giza remained the tallest human-made structure for thousands of years.",
    civilization: "ANCIENT EGYPT",
  },
  {
    number: "06",
    title: "A very old mathematical system",
    text: "The Mesopotamians used a base-60 number system. Its legacy survives in our 60-minute hours and 360-degree circles.",
    civilization: "MESOPOTAMIA",
  },
];

const categories = [
  "All",
  "Technology",
  "Architecture",
  "Engineering",
  "Communication",
];

export default function DiscoveriesPage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<Discovery | null>(null);
  const [factIndex, setFactIndex] = useState(0);

  const filteredDiscoveries = useMemo(() => {
    return discoveries.filter((item) => {
      const matchesCategory =
        activeCategory === "All" || item.category === activeCategory;

      const query = search.toLowerCase();

      const matchesSearch =
        item.title.toLowerCase().includes(query) ||
        item.civilization.toLowerCase().includes(query) ||
        item.description.toLowerCase().includes(query);

      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, search]);

  const nextFact = () => {
    setFactIndex((current) => (current + 1) % facts.length);
  };

  return (
    <main className="discoveries-page">
      <div className="discoveries-background" />

      <header className="discoveries-header">
        <Link href="/" className="discoveries-logo">
          HISTORIA<span>.</span>
          <small>THE STORY OF HUMANITY</small>
        </Link>

        <nav className="discoveries-nav">
          <Link href="/">HOME</Link>
          <Link href="/human-history">HUMAN HISTORY</Link>
          <Link href="/civilizations">CIVILIZATIONS</Link>
          <Link href="/timeline">TIMELINE</Link>
          <Link href="/discoveries" className="active">
            DISCOVERIES
          </Link>
        </nav>

        <div className="discoveries-status">
          <span />
          ARCHIVE ONLINE
        </div>
      </header>

      <section className="discoveries-hero">
        <div className="discoveries-hero-content">
          <div className="discoveries-eyebrow">
            <span /> THE HUMAN KNOWLEDGE ARCHIVE
          </div>

          <h1>
            THE POWER OF
            <br />
            <span>DISCOVERY.</span>
          </h1>

          <p>
            Every invention changed something.
            <br />
            Every discovery moved humanity forward.
            <br />
            Explore the ideas that shaped our world.
          </p>

          <a href="#discovery-archive" className="discoveries-explore">
            EXPLORE THE ARCHIVE <span>↓</span>
          </a>
        </div>

        <div className="discoveries-hero-art">
          <div className="hero-orbit orbit-one" />
          <div className="hero-orbit orbit-two" />
          <div className="hero-orbit orbit-three" />

          <div className="hero-art-label">
            <span>HUMANITY</span>
            <strong>∞</strong>
            <span>INVENTION · KNOWLEDGE · PROGRESS</span>
          </div>

          <div className="hero-art-bottom">
            <span>FROM THE FIRST TOOL</span>
            <span>TO THE MODERN WORLD</span>
          </div>
        </div>

        <div className="discoveries-hero-index">
          <span>01</span> / 04
        </div>
      </section>

      <section className="discoveries-stats">
        <div>
          <strong>4</strong>
          <span>ANCIENT CIVILIZATIONS</span>
        </div>
        <div>
          <strong>8</strong>
          <span>HISTORIC DISCOVERIES</span>
        </div>
        <div>
          <strong>6</strong>
          <span>FASCINATING FACTS</span>
        </div>
        <div>
          <strong>5,000+</strong>
          <span>YEARS OF HUMAN INNOVATION</span>
        </div>
      </section>

      <section
        className="discovery-archive"
        id="discovery-archive"
      >
        <div className="discovery-section-heading">
          <div>
            <div className="discoveries-eyebrow">
              <span /> THE ARCHIVE
            </div>
            <h2>
              MOMENTS THAT
              <br />
              <span>CHANGED HISTORY.</span>
            </h2>
          </div>

          <p>
            Explore the inventions, engineering achievements and ideas
            that transformed human civilisation.
          </p>
        </div>

        <div className="discovery-controls">
          <div className="discovery-filters">
            {categories.map((category) => (
              <button
                key={category}
                className={
                  activeCategory === category ? "selected" : ""
                }
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="discovery-search">
            <span>⌕</span>
            <input
              type="search"
              placeholder="Search discoveries..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
          </div>
        </div>

        <div className="discovery-grid">
          {filteredDiscoveries.map((item, index) => (
            <button
              className="discovery-card"
              key={item.id}
              onClick={() => setSelected(item)}
              style={{ animationDelay: `${index * 70}ms` }}
            >
              <div className="discovery-card-image">
                <img src={item.image} alt={item.title} />
                <span className="discovery-card-number">
                  {String(item.id).padStart(2, "0")}
                </span>
                <span className="discovery-card-open">↗</span>
              </div>

              <div className="discovery-card-content">
                <div className="discovery-card-meta">
                  <span>{item.category}</span>
                  <span>{item.year}</span>
                </div>

                <h3>{item.title}</h3>
                <p>{item.description}</p>

                <div className="discovery-card-footer">
                  <span>{item.civilization}</span>
                  <span>EXPLORE DISCOVERY ↗</span>
                </div>
              </div>
            </button>
          ))}
        </div>

        {filteredDiscoveries.length === 0 && (
          <div className="discovery-empty">
            <span>⌕</span>
            <h3>No discoveries found</h3>
            <p>Try another search or choose a different category.</p>
            <button
              onClick={() => {
                setSearch("");
                setActiveCategory("All");
              }}
            >
              RESET FILTERS
            </button>
          </div>
        )}
      </section>

      <section className="fact-section">
        <div className="fact-section-heading">
          <div className="discoveries-eyebrow">
            <span /> BEYOND THE TEXTBOOK
          </div>
          <h2>
            HISTORY IS FULL
            <br />
            OF <span>SURPRISES.</span>
          </h2>
          <p>
            Small details. Extraordinary stories. Discover the facts
            that make the ancient world come alive.
          </p>
        </div>

        <div className="fact-showcase">
          <div className="fact-showcase-top">
            <span>HISTORIA / FACT FILE</span>
            <span>
              {String(factIndex + 1).padStart(2, "0")} — 06
            </span>
          </div>

          <div className="fact-number">
            {facts[factIndex].number}
          </div>

          <div className="fact-showcase-content">
            <span className="fact-civilization">
              {facts[factIndex].civilization}
            </span>

            <h3>{facts[factIndex].title}</h3>

            <p>{facts[factIndex].text}</p>

            <button onClick={nextFact}>
              DISCOVER ANOTHER FACT <span>→</span>
            </button>
          </div>

          <div className="fact-showcase-footer">
            <span>KNOWLEDGE HAS NO END.</span>
            <span>HISTORIA ARCHIVE</span>
          </div>
        </div>

        <div className="fact-progress">
          {facts.map((fact, index) => (
            <button
              key={fact.number}
              className={index === factIndex ? "active" : ""}
              onClick={() => setFactIndex(index)}
              aria-label={`Show fact ${index + 1}`}
            />
          ))}
        </div>
      </section>

      <section className="civilization-facts">
        <div className="civilization-facts-heading">
          <div className="discoveries-eyebrow">
            <span /> FOUR WORLDS. COUNTLESS STORIES.
          </div>
          <h2>
            THE ANCIENT WORLD
            <br />
            <span>HAD SECRETS.</span>
          </h2>
        </div>

        <div className="civilization-facts-grid">
          <Link
            href="/civilizations/mesopotamia"
            className="civilization-fact-card mesopotamia-fact"
          >
            <span>01 / THE LAND BETWEEN RIVERS</span>
            <h3>Mesopotamia</h3>
            <p>
              Explore the birthplace of some of the world's earliest
              cities, writing systems and recorded laws.
            </p>
            <strong>EXPLORE CIVILIZATION ↗</strong>
          </Link>

          <Link
            href="/civilizations/ancient-egypt"
            className="civilization-fact-card egypt-fact"
          >
            <span>02 / THE LAND OF THE PHARAOHS</span>
            <h3>Ancient Egypt</h3>
            <p>
              Discover monumental architecture, hieroglyphs,
              mathematics and remarkable preservation techniques.
            </p>
            <strong>EXPLORE CIVILIZATION ↗</strong>
          </Link>

          <Link
            href="/civilizations/indus-valley"
            className="civilization-fact-card indus-fact"
          >
            <span>03 / THE PLANNED CITIES</span>
            <h3>Indus Valley</h3>
            <p>
              Uncover carefully planned cities, standardised bricks
              and advanced urban drainage.
            </p>
            <strong>EXPLORE CIVILIZATION ↗</strong>
          </Link>

          <Link
            href="/civilizations/ancient-china"
            className="civilization-fact-card china-fact"
          >
            <span>04 / THE ANCIENT EAST</span>
            <h3>Ancient China</h3>
            <p>
              Explore early dynasties, bronze craftsmanship,
              papermaking and influential inventions.
            </p>
            <strong>EXPLORE CIVILIZATION ↗</strong>
          </Link>
        </div>
      </section>

      <footer className="discoveries-footer">
        <Link href="/" className="discoveries-logo">
          HISTORIA<span>.</span>
          <small>THE STORY OF HUMANITY</small>
        </Link>

        <p>
          THE PAST BUILT THE PRESENT.
          <br />
          THE FUTURE BEGINS WITH KNOWLEDGE.
        </p>

        <span>© HISTORIA — THE HISTORY ARCHIVE</span>
      </footer>

      {selected && (
        <div
          className="discovery-modal-backdrop"
          onClick={() => setSelected(null)}
        >
          <div
            className="discovery-modal"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              className="discovery-modal-close"
              onClick={() => setSelected(null)}
              aria-label="Close discovery"
            >
              ×
            </button>

            <div className="discovery-modal-image">
              <img src={selected.image} alt={selected.title} />
            </div>

            <div className="discovery-modal-content">
              <span className="discoveries-eyebrow">
                <span /> {selected.civilization.toUpperCase()}
              </span>

              <div className="discovery-modal-meta">
                {selected.category} / {selected.period}
              </div>

              <h2>{selected.title}</h2>

              <p>{selected.description}</p>

              <div className="discovery-importance">
                <span>WHY IT MATTERS</span>
                <p>{selected.importance}</p>
              </div>

              <button onClick={() => setSelected(null)}>
                RETURN TO THE ARCHIVE →
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
