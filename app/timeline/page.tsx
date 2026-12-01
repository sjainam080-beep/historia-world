"use client";

import { useState } from "react";
import Link from "next/link";
import "./page.css";

type Era = {
  id: string;
  name: string;
  years: string;
  short: string;
};

type HistoryEvent = {
  id: number;
  era: string;
  year: string;
  title: string;
  description: string;
  detail: string;
  image: string;
  tag: string;
};

const eras: Era[] = [
  { id: "prehistory", name: "Prehistory", years: "3.3M BCE – 3500 BCE", short: "01" },
  { id: "ancient", name: "Ancient World", years: "3500 BCE – 476 CE", short: "02" },
  { id: "medieval", name: "Medieval World", years: "476 – 1450 CE", short: "03" },
  { id: "early-modern", name: "Early Modern", years: "1450 – 1760 CE", short: "04" },
  { id: "industrial", name: "Industrial Age", years: "1760 – 1900 CE", short: "05" },
  { id: "modern", name: "Modern World", years: "1900 – Today", short: "06" },
];

const events: HistoryEvent[] = [
  {
    id: 1,
    era: "prehistory",
    year: "3.3 MILLION BCE",
    title: "The First Tools",
    description: "Human ancestors begin shaping stone tools.",
    detail: "Stone tools discovered at Lomekwi in Kenya are among the oldest known tools. They reveal an extraordinary early chapter in the development of human technology.",
    image: "https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?auto=format&fit=crop&w=1200&q=85",
    tag: "HUMAN ORIGINS",
  },
  {
    id: 2,
    era: "prehistory",
    year: "300,000 BCE",
    title: "Homo sapiens",
    description: "Our species emerges in Africa.",
    detail: "Fossil discoveries, including those at Jebel Irhoud in Morocco, show that early Homo sapiens existed around 300,000 years ago.",
    image: "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?auto=format&fit=crop&w=1200&q=85",
    tag: "EVOLUTION",
  },
  {
    id: 3,
    era: "prehistory",
    year: "10,000 BCE",
    title: "The First Farmers",
    description: "People begin cultivating crops and settling.",
    detail: "Agriculture developed independently in several parts of the world. Farming encouraged permanent settlements and transformed human societies.",
    image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1200&q=85",
    tag: "AGRICULTURE",
  },
  {
    id: 4,
    era: "ancient",
    year: "3500 BCE",
    title: "Mesopotamia",
    description: "Some of the world's first cities flourish.",
    detail: "Sumerian cities such as Uruk became centres of trade, administration and innovation. Cuneiform writing emerged in this region.",
    image: "https://images.unsplash.com/photo-1603565816030-6b389eeb23cb?auto=format&fit=crop&w=1200&q=85",
    tag: "FIRST CIVILIZATIONS",
  },
  {
    id: 5,
    era: "ancient",
    year: "3100 BCE",
    title: "Ancient Egypt",
    description: "Upper and Lower Egypt are unified.",
    detail: "Traditionally associated with King Narmer, the unification of Egypt marks the beginning of its early dynastic period and one of history's most enduring civilizations.",
    image: "https://images.unsplash.com/photo-1539650116574-75c0c6d73f6e?auto=format&fit=crop&w=1200&q=85",
    tag: "ANCIENT EGYPT",
  },
  {
    id: 6,
    era: "ancient",
    year: "2600 BCE",
    title: "Indus Valley Cities",
    description: "Remarkably planned cities rise in South Asia.",
    detail: "Harappa and Mohenjo-daro featured organised streets, drainage systems and standardised weights, revealing sophisticated urban planning.",
    image: "https://images.unsplash.com/photo-1567157577867-05ccb1388e66?auto=format&fit=crop&w=1200&q=85",
    tag: "INDUS VALLEY",
  },
  {
    id: 7,
    era: "ancient",
    year: "1600 BCE",
    title: "The Shang Dynasty",
    description: "Bronze craftsmanship flourishes in China.",
    detail: "The Shang dynasty is known for its bronze work, oracle bone inscriptions and organised royal centres. Its inscriptions are important evidence of early Chinese writing.",
    image: "https://images.unsplash.com/photo-1508804185872-d7badad00f7d?auto=format&fit=crop&w=1200&q=85",
    tag: "ANCIENT CHINA",
  },
  {
    id: 8,
    era: "medieval",
    year: "476 CE",
    title: "Rome's Western Empire",
    description: "The Western Roman Empire comes to an end.",
    detail: "The deposition of Romulus Augustulus is traditionally used to mark the end of the Western Roman Empire. Roman traditions continued in the East.",
    image: "https://images.unsplash.com/photo-1552832230-c0197dd311b5?auto=format&fit=crop&w=1200&q=85",
    tag: "EUROPE",
  },
  {
    id: 9,
    era: "medieval",
    year: "1206 CE",
    title: "The Mongol Empire",
    description: "Genghis Khan unites Mongol tribes.",
    detail: "The unification of Mongol tribes under Genghis Khan began the rise of the largest contiguous land empire in history.",
    image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=85",
    tag: "EMPIRES",
  },
  {
    id: 10,
    era: "early-modern",
    year: "1450 CE",
    title: "The Printing Revolution",
    description: "Printing transforms the spread of knowledge.",
    detail: "Movable-type printing in Europe, associated with Johannes Gutenberg, helped books and ideas reach wider audiences.",
    image: "https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=1200&q=85",
    tag: "INNOVATION",
  },
  {
    id: 11,
    era: "early-modern",
    year: "1492 CE",
    title: "A Connected World",
    description: "Contact between Europe and the Americas expands.",
    detail: "Columbus's voyage began an era of sustained contact, exchange, conquest and colonisation, with devastating consequences for Indigenous peoples.",
    image: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=1200&q=85",
    tag: "GLOBAL HISTORY",
  },
  {
    id: 12,
    era: "industrial",
    year: "1760 CE",
    title: "The Industrial Revolution",
    description: "Machines transform production and daily life.",
    detail: "Beginning in Britain, industrialisation introduced mechanised manufacturing, expanding factories and new transport systems, reshaping societies worldwide.",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=85",
    tag: "INDUSTRY",
  },
  {
    id: 13,
    era: "modern",
    year: "1969 CE",
    title: "First Steps on the Moon",
    description: "Apollo 11 takes humans to the lunar surface.",
    detail: "On 20 July 1969, Neil Armstrong and Buzz Aldrin walked on the Moon while Michael Collins orbited above. It was a defining moment in space exploration.",
    image: "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?auto=format&fit=crop&w=1200&q=85",
    tag: "SPACE AGE",
  },
  {
    id: 14,
    era: "modern",
    year: "1991 CE",
    title: "The World Wide Web",
    description: "The Web becomes publicly available.",
    detail: "Developed by Tim Berners-Lee, the World Wide Web transformed communication and access to information around the world.",
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=85",
    tag: "DIGITAL AGE",
  },
];

export default function TimelinePage() {
  const [activeEra, setActiveEra] = useState("prehistory");
  const [selectedId, setSelectedId] = useState(1);

  const visibleEvents = events.filter((event) => event.era === activeEra);
  const selectedEvent =
    events.find((event) => event.id === selectedId) ?? events[0];

  function selectEra(eraId: string) {
    setActiveEra(eraId);
    const firstEvent = events.find((event) => event.era === eraId);
    if (firstEvent) setSelectedId(firstEvent.id);
  }

  function selectEvent(event: HistoryEvent) {
    setSelectedId(event.id);
  }

  return (
    <main className="time-machine">
      <header className="tm-topbar">
        <Link href="/" className="tm-logo">
          HISTORIA<span>.</span>
        </Link>

        <div className="tm-top-center">
          <span className="tm-live-dot" />
          HISTORICAL ARCHIVE
          <span className="tm-top-divider">/</span>
          SYSTEM 001
        </div>

        <Link href="/" className="tm-exit">
          <span>←</span> EXIT ARCHIVE
        </Link>
      </header>

      <div className="tm-main">
        <aside className="tm-sidebar">
          <div className="tm-side-heading">
            <span>01 / CHRONOLOGY</span>
            <h2>Choose<br />an era<span>.</span></h2>
          </div>

          <div className="tm-era-list">
            {eras.map((era) => (
              <button
                key={era.id}
                className={`tm-era-button ${activeEra === era.id ? "active" : ""}`}
                onClick={() => selectEra(era.id)}
              >
                <span className="tm-era-number">{era.short}</span>
                <span className="tm-era-info">
                  <strong>{era.name}</strong>
                  <small>{era.years}</small>
                </span>
                <span className="tm-era-chevron">↗</span>
              </button>
            ))}
          </div>

          <div className="tm-sidebar-bottom">
            <span className="tm-sidebar-line" />
            <p>THE STORY OF<br />HUMANITY</p>
            <span>EST. 3.3 MILLION BCE</span>
          </div>
        </aside>

        <section className="tm-centre">
          <div className="tm-centre-heading">
            <div>
              <span className="tm-kicker">02 / TIME NAVIGATOR</span>
              <h1>Journey through <em>time.</em></h1>
            </div>
            <span className="tm-event-count">
              {String(visibleEvents.length).padStart(2, "0")} EVENTS
            </span>
          </div>

          <div className="tm-era-caption">
            <span className="tm-caption-orb" />
            {eras.find((era) => era.id === activeEra)?.name.toUpperCase()}
            <span className="tm-caption-line" />
            <span>{eras.find((era) => era.id === activeEra)?.years}</span>
          </div>

          <div className="tm-timeline-rail">
            <div className="tm-rail-line" />
            {visibleEvents.map((event, index) => (
              <button
                key={event.id}
                className={`tm-marker ${selectedId === event.id ? "selected" : ""}`}
                onClick={() => selectEvent(event)}
                aria-label={`Explore ${event.title}`}
              >
                <span className="tm-marker-stem" />
                <span className="tm-marker-orb">
                  <span />
                </span>
                <span className="tm-marker-year">{event.year}</span>
                <span className="tm-marker-title">{event.title}</span>
                <span className="tm-marker-index">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </button>
            ))}
          </div>

          <div className="tm-instruction">
            <span className="tm-instruction-icon">✳</span>
            SELECT A TIME MARKER TO EXPLORE ITS HISTORY
          </div>

          <div className="tm-centre-footer">
            <span>PAST IS THE KEY TO THE FUTURE.</span>
            <span>HISTORIA / TIME SYSTEM</span>
          </div>
        </section>

        <aside className="tm-detail-panel" key={selectedEvent.id}>
          <div className="tm-detail-top">
            <span className="tm-kicker">03 / EVENT DOSSIER</span>
            <span className="tm-record">RECORD #{String(selectedEvent.id).padStart(3, "0")}</span>
          </div>

          <div className="tm-detail-image">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={selectedEvent.image} alt={selectedEvent.title} />
            <div className="tm-image-overlay" />
            <span className="tm-image-tag">{selectedEvent.tag}</span>
            <span className="tm-image-year">{selectedEvent.year}</span>
          </div>

          <div className="tm-detail-content">
            <span className="tm-kicker">HISTORICAL MOMENT</span>
            <h2>{selectedEvent.title}<span>.</span></h2>
            <p className="tm-detail-summary">{selectedEvent.description}</p>
            <div className="tm-detail-divider" />
            <span className="tm-kicker">THE STORY</span>
            <p className="tm-detail-text">{selectedEvent.detail}</p>
          </div>

          <div className="tm-detail-bottom">
            <span><i /> ARCHIVE VERIFIED</span>
            <span>{String(selectedEvent.id).padStart(2, "0")} / 14</span>
          </div>
        </aside>
      </div>

      <footer className="tm-bottom-bar">
        <span>© HISTORIA — THE STORY OF HUMANITY</span>
        <span className="tm-bottom-centre">EXPLORE · DISCOVER · UNDERSTAND</span>
        <span>TIME MACHINE <b>● ONLINE</b></span>
      </footer>
    </main>
  );
}