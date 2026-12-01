
import Link from "next/link";
import { notFound } from "next/navigation";

type GalleryImage = {
  src: string;
  title: string;
  description: string;
  source: string;
};

type Fact = {
  title: string;
  description: string;
};

type Civilization = {
  name: string;
  subtitle: string;
  period: string;
  location: string;
  overview: string;
  image: string;
  facts: Fact[];
  achievements: string[];
  cities: string[];
  gallery: GalleryImage[];
};

const commons = (filename: string) =>
  `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(filename)}?width=1400`;

const data: Record<string, Civilization> = {
  mesopotamia: {
    name: "Mesopotamia",
    subtitle: "THE CRADLE OF CIVILIZATION",
    period: "c. 3500 BCE – 539 BCE",
    location: "Between the Tigris and Euphrates rivers",
    overview:
      "Discover the world of ancient Sumer, Akkad, Babylon and Assyria. Mesopotamia was home to some of the earliest cities, writing systems, monumental temples and organized states.",
    image:
      "https://curiosmos.com/wp-content/uploads/2019/03/uruk_illustration.webp",
    facts: [
      {
        title: "The first cities",
        description:
          "Uruk became one of the world's earliest major cities, with large temples, workshops, administration and extensive trade.",
      },
      {
        title: "Cuneiform writing",
        description:
          "Scribes pressed wedge-shaped marks into clay tablets to record trade, laws, stories and administration.",
      },
      {
        title: "The Code of Hammurabi",
        description:
          "Babylonian king Hammurabi is associated with a famous collection of laws inscribed on a stone monument.",
      },
      {
        title: "Mathematics and astronomy",
        description:
          "Mesopotamian scholars developed sophisticated mathematical and astronomical traditions. The base-60 system influenced how we measure time.",
      },
    ],
    achievements: [
      "Cuneiform writing",
      "Early urban government",
      "Mathematics based on 60",
      "Monumental ziggurats",
      "Written law collections",
      "Long-distance trade",
    ],
    cities: ["Uruk", "Ur", "Babylon", "Nineveh"],
    gallery: [
      {
        src: commons("Ziggurat of Ur.jpg"),
        title: "The Ziggurat of Ur",
        description:
          "A monumental temple platform built in ancient Sumer during the early Bronze Age.",
        source: "Wikimedia Commons",
      },
      {
        src: commons("Tablet with Cuneiform Writing.jpg"),
        title: "A cuneiform tablet",
        description:
          "A clay tablet bearing the distinctive wedge-shaped marks of cuneiform writing.",
        source: "Wikimedia Commons",
      },
      {
        // Corrected: this is an existing Wikimedia Commons filename.
        src: commons("Ishtar or Babylon Gate.jpg"),
        title: "The Ishtar Gate",
        description:
          "A monumental gate associated with ancient Babylon and the city's history under Nebuchadnezzar II.",
        source: "Wikimedia Commons — Narjes Ahmed (CC BY-SA 4.0)",
      },
    ],
  },

  "ancient-egypt": {
    name: "Ancient Egypt",
    subtitle: "KINGDOM OF THE PHARAOHS",
    period: "c. 3100 BCE – 30 BCE",
    location: "The Nile River valley in northeastern Africa",
    overview:
      "Travel into the world of the pharaohs. Along the Nile, Egyptian society developed powerful kingdoms, monumental pyramids, elaborate religious traditions, distinctive art and a writing system using hieroglyphs.",
    image:
      "https://images.squarespace-cdn.com/content/v1/6047d405b02148755fb6e601/b215fd09-416f-422d-872e-2e8843556aae/image_2025-03-21_132120783.png?format=1500w",
    facts: [
      {
        title: "The Nile shaped Egyptian life",
        description:
          "The river provided water, transport and fertile soil that supported farming in an otherwise dry landscape.",
      },
      {
        title: "The Great Pyramid",
        description:
          "The Great Pyramid of Giza was built for Pharaoh Khufu during the Old Kingdom and remains an extraordinary engineering achievement.",
      },
      {
        title: "Hieroglyphic writing",
        description:
          "Egyptians used hieroglyphs in religious, royal and administrative contexts, alongside other forms of writing.",
      },
      {
        title: "Mummification",
        description:
          "Some Egyptians preserved the bodies of the dead as part of beliefs about the afterlife. Practices varied across time and society.",
      },
    ],
    achievements: [
      "Pyramid construction",
      "Hieroglyphic writing",
      "Papyrus production",
      "Calendar systems",
      "Medicine and healing",
      "Monumental temples",
    ],
    cities: ["Memphis", "Thebes", "Amarna", "Alexandria"],
    gallery: [
      {
        src: commons("The Giza Pyramids.jpg"),
        title: "The Pyramids of Giza",
        description:
          "The pyramid complex includes the pyramids of Khufu, Khafre and Menkaure.",
        source: "Wikimedia Commons",
      },
      {
        src: commons("Hieroglyphs in Karnak temples.jpg"),
        title: "Hieroglyphs at Karnak",
        description:
          "Carved Egyptian symbols decorate the pillars and walls of the Karnak temple complex.",
        source: "Wikimedia Commons",
      },
      {
        src: commons(
          "Columns of the Temple of Karnak civilization of the Pharaohs.jpg"
        ),
        title: "The columns of Karnak",
        description:
          "The monumental columns show the scale and architectural ambition of Egyptian temples.",
        source: "Wikimedia Commons",
      },
    ],
  },

  "indus-valley": {
    name: "Indus Valley Civilization",
    subtitle: "THE CITIES OF THE INDUS",
    period: "c. 2600 BCE – 1900 BCE (Mature Harappan period)",
    location: "Present-day Pakistan and northwest India",
    overview:
      "Enter the world of Harappa and Mohenjo-daro. The Indus Valley Civilization was one of the great urban civilizations of the ancient world, known for carefully planned settlements, standardized bricks, drainage systems and extensive trade.",
    image:
      "https://images.squarespace-cdn.com/content/v1/6047d405b02148755fb6e601/7d031c97-049f-4b81-ae9b-41d9327118e5/Gemini_Generated_Image_z39ml3z39ml3z39m.png?format=1500w",
    facts: [
      {
        title: "Carefully planned cities",
        description:
          "Major settlements such as Mohenjo-daro and Harappa had organized streets and carefully constructed buildings.",
      },
      {
        title: "Advanced drainage",
        description:
          "Many houses were connected to covered drains, showing sophisticated urban sanitation and water management.",
      },
      {
        title: "A still-undeciphered script",
        description:
          "Indus inscriptions appear on seals and other objects, but their writing system has not yet been conclusively deciphered.",
      },
      {
        title: "Wide trade connections",
        description:
          "Indus communities exchanged goods with regions including parts of Central Asia and Mesopotamia.",
      },
    ],
    achievements: [
      "Urban planning",
      "Covered drainage systems",
      "Standardized weights",
      "Craft and bead production",
      "Maritime and land trade",
      "Baked-brick construction",
    ],
    cities: ["Harappa", "Mohenjo-daro", "Dholavira", "Lothal"],
    gallery: [
      {
        src: commons("Mohenjo-daro.jpg"),
        title: "The ruins of Mohenjo-daro",
        description:
          "Excavated remains of one of the largest cities of the Indus Valley Civilization.",
        source: "Wikimedia Commons",
      },
      {
        src: commons("Great Bath of Mohenjo-daro.jpg"),
        title: "The Great Bath",
        description:
          "A large brick-lined water structure in the citadel area of Mohenjo-daro.",
        source: "Wikimedia Commons",
      },
      {
        src: commons("Harappan seals (Indus Valley).jpg"),
        title: "Harappan seals",
        description:
          "Engraved seals from the Indus world, including distinctive animal motifs.",
        source: "Wikimedia Commons",
      },
    ],
  },

  "ancient-china": {
    name: "Ancient China",
    subtitle: "THE EARLY CHINESE WORLD",
    period: "Shang dynasty: c. 1600–1046 BCE",
    location: "The Yellow River region and beyond",
    overview:
      "Explore early Chinese society, from farming settlements to powerful royal centers. The Shang dynasty provides some of the earliest securely attested evidence of Chinese writing and sophisticated bronze craftsmanship.",
    image:
      "https://static.wixstatic.com/media/c90d45_ba1dc2a4d0ba4764a0f59173d2a0bae3~mv2.png/v1/fill/w_1400,h_900,al_c,q_90/c90d45_ba1dc2a4d0ba4764a0f59173d2a0bae3~mv2.png",
    facts: [
      {
        title: "Oracle bone inscriptions",
        description:
          "Shang rulers used inscribed animal bones and turtle shells in divination. These inscriptions are among the earliest known examples of Chinese writing.",
      },
      {
        title: "Bronze craftsmanship",
        description:
          "Shang artisans created sophisticated bronze vessels and objects using complex casting techniques.",
      },
      {
        title: "The Yellow River",
        description:
          "The Yellow River basin supported important early settlements and agricultural communities.",
      },
      {
        title: "Early dynasties",
        description:
          "The Shang and Zhou dynasties are central to early written Chinese history. The earlier Xia dynasty belongs to traditional chronology, though its identification remains debated.",
      },
    ],
    achievements: [
      "Bronze casting",
      "Oracle bone writing",
      "Early state administration",
      "Ritual vessels",
      "Silk production",
      "Agricultural development",
    ],
    cities: ["Anyang", "Zhengzhou", "Erlitou", "Xi'an region"],
    gallery: [
      {
        src: commons("Shang Bronze Vessel (10197384624).jpg"),
        title: "A Shang bronze vessel",
        description:
          "A bronze vessel associated with the archaeological remains of the Shang period.",
        source: "Wikimedia Commons",
      },
      {
        src: commons("Shang Oracle Bone (Museum Photo) (45868930051).jpg"),
        title: "A Shang oracle bone",
        description:
          "An inscribed animal bone used in divination during the Shang dynasty.",
        source: "Wikimedia Commons",
      },
      {
        src: commons(
          "Inscribed oracle bone, Shang Dynasty, Xiaotun, Anyang, Henan.jpg"
        ),
        title: "Oracle bone inscriptions",
        description:
          "Writing carved onto an oracle bone from the Shang dynasty at Anyang.",
        source: "Wikimedia Commons",
      },
    ],
  },
};

// Generate the four known civilization routes.
export function generateStaticParams() {
  return Object.keys(data).map((slug) => ({ slug }));
}

// Required for the blocking-rendering option suggested by this project.
export const instant = false;

export default async function CivilizationDetail({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const civilization = data[slug];

  if (!civilization) notFound();

  return (
    <main className="history-page">
      <nav className="navbar">
        <Link href="/" className="brand">
          HISTORIA
        </Link>

        <div className="nav-links">
          <Link href="/">Home</Link>
          <Link href="/human-history">Human Evolution</Link>
          <Link href="/civilizations">Civilizations</Link>
        </div>

        <Link href="/civilizations" className="nav-cta">
          ALL CIVILIZATIONS
        </Link>
      </nav>

      <header
        className="history-hero civilization-detail-hero"
        style={{
          backgroundImage: `linear-gradient(90deg, rgba(5,7,9,.92), rgba(5,7,9,.28)), url("${civilization.image}")`,
        }}
      >
        <div className="history-hero-content">
          <div className="eyebrow">
            <span className="eyebrow-line" />
            HISTORIA — CIVILIZATION ARCHIVE
          </div>

          <h1>{civilization.name}</h1>
          <p>{civilization.subtitle}</p>
          <p>{civilization.overview}</p>
        </div>

        <div className="history-hero-footer">
          {civilization.period}
        </div>
      </header>

      <section className="history-introduction">
        <div className="eyebrow">
          <span className="eyebrow-line" />
          CIVILIZATION PROFILE
        </div>

        <h2>Discover the world behind the name.</h2>

        <div className="history-fact-strip">
          <div>
            <strong>PERIOD</strong>
            {civilization.period}
          </div>

          <div>
            <strong>REGION</strong>
            {civilization.location}
          </div>

          <div>
            <strong>ARCHIVE</strong>
            {civilization.name}
          </div>
        </div>
      </section>

      <section className="civilization-gallery-section">
        <div className="timeline-heading">
          <div className="eyebrow">
            <span className="eyebrow-line" />
            EXPLORE THE EVIDENCE
          </div>

          <h2>History in pictures.</h2>

          <p>
            Explore archaeological sites and surviving objects connected
            with this civilization.
          </p>
        </div>

        <div className="civilization-gallery">
          {civilization.gallery.map((item, index) => (
            <article className="civilization-gallery-item" key={item.title}>
              <a href={item.src} target="_blank" rel="noreferrer">
                <img src={item.src} alt={item.title} loading="lazy" />
                <span className="gallery-expand">VIEW IMAGE ↗</span>
              </a>

              <div className="gallery-caption">
                <span>IMAGE 0{index + 1}</span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <small>{item.source}</small>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="timeline-section">
        <div className="timeline-heading">
          <div className="eyebrow">
            <span className="eyebrow-line" />
            DID YOU KNOW?
          </div>

          <h2>Fascinating facts</h2>

          <p>
            Discover the achievements, traditions and ideas that made
            this civilization remarkable.
          </p>
        </div>

        <div className="civilization-facts-grid">
          {civilization.facts.map((fact, index) => (
            <article className="civilization-fact" key={fact.title}>
              <span>FACT 0{index + 1}</span>
              <h3>{fact.title}</h3>
              <p>{fact.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="branching-section">
        <div className="branching-content">
          <div className="eyebrow">
            <span className="eyebrow-line" />
            LEGACY & ACHIEVEMENTS
          </div>

          <h2>What did they leave behind?</h2>

          <p>
            These achievements help historians understand how people
            organized their societies and changed the course of history.
          </p>
        </div>

        <div className="civilization-achievements">
          {civilization.achievements.map((achievement) => (
            <div key={achievement}>
              <span>✦</span>
              {achievement}
            </div>
          ))}
        </div>
      </section>

      <section className="timeline-section">
        <div className="timeline-heading">
          <div className="eyebrow">
            <span className="eyebrow-line" />
            IMPORTANT SETTLEMENTS
          </div>

          <h2>Places that shaped history</h2>
        </div>

        <div className="civilization-cities">
          {civilization.cities.map((city, index) => (
            <div key={city}>
              <span>0{index + 1}</span>
              <strong>{city}</strong>
            </div>
          ))}
        </div>
      </section>

      {/* Main HISTORIA footer */}
      <footer className="footer">
        <Link href="/" className="brand">
          HISTORIA
        </Link>

        <span>THE STORY OF HUMANITY</span>

        <Link href="/civilizations">
          ALL CIVILIZATIONS ↗
        </Link>
      </footer>
    </main>
  );
}
