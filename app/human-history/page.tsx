
import Link from "next/link";

type Stage = {
  number: string;
  name: string;
  subtitle: string;
  date: string;
  image: string | null;
  description: string;
  features: string[];
  note?: string;
  imageCredit?: string;
  imageSource?: string;
};

const imageBase =
  "https://mchenry.edu/origins/images/skulls-slider/";

const stages: Stage[] = [
  {
    number: "01",
    name: "Sahelanthropus tchadensis",
    subtitle: "One of the earliest possible hominins",
    date: "Around 7–6 million years ago",
    image: imageBase + "Sahelanthropus_tchadensis_g.jpg",
    description:
      "Sahelanthropus is one of the earliest species proposed to belong to the human evolutionary lineage. Its fossils were discovered in Chad, Africa. Its skull provides clues about the earliest stages of human evolution.",
    features: ["Central Africa", "Early hominin", "Ancient fossils"],
    imageCredit: "John Gurche / Hall of Human Origins",
    imageSource: "https://mchenry.edu/origins/index.html",
  },
  {
    number: "02",
    name: "Ardipithecus ramidus",
    subtitle: "An ancient relative from Ethiopia",
    date: "Around 4.4 million years ago",
    image: imageBase + "Ardipithecus_ramidus_g.jpg",
    description:
      "Ardipithecus ramidus lived in woodland environments in what is now Ethiopia. Its anatomy provides clues about early forms of upright walking, while its feet and hands also show adaptations for climbing.",
    features: ["Ethiopia", "Woodland habitats", "Early bipedalism"],
    imageCredit: "John Gurche / Hall of Human Origins",
    imageSource: "https://mchenry.edu/origins/index.html",
  },
  {
    number: "03",
    name: "Australopithecus afarensis",
    subtitle: "The species represented by Lucy",
    date: "Around 3.9–2.9 million years ago",
    image: imageBase + "Australopithecus_afarensis_g.jpg",
    description:
      "Australopithecus afarensis walked upright but retained features useful for climbing. The famous fossil known as Lucy belongs to this species. Fossils have been found in eastern Africa.",
    features: ["Eastern Africa", "Upright walking", "Lucy fossil"],
    imageCredit: "John Gurche / Hall of Human Origins",
    imageSource: "https://mchenry.edu/origins/index.html",
  },
  {
    number: "04",
    name: "Paranthropus boisei",
    subtitle: "The powerful-jawed human relative",
    date: "Around 2.3–1.2 million years ago",
    image: imageBase + "Paranthropus_boisei_g.jpg",
    description:
      "Paranthropus boisei had a powerful chewing system, including large molars and strong jaw muscles. It lived in Africa alongside early members of the genus Homo. It represents a separate evolutionary branch.",
    features: ["Eastern Africa", "Powerful jaws", "Parallel branch"],
    imageCredit: "John Gurche / Hall of Human Origins",
    imageSource: "https://mchenry.edu/origins/index.html",
  },
  {
    number: "05",
    name: "Homo habilis",
    subtitle: "An early member of our genus",
    date: "Around 2.4–1.4 million years ago",
    image: imageBase + "Homo_habilis_g.jpg",
    description:
      "Homo habilis is an early species of the genus Homo. Fossils are associated with relatively large brains compared with earlier hominins. Some early stone tools are found in archaeological contexts associated with early Homo.",
    features: ["Genus Homo", "Stone tools", "Larger brain"],
    imageCredit: "John Gurche / Hall of Human Origins",
    imageSource: "https://mchenry.edu/origins/index.html",
  },
  {
    number: "06",
    name: "Homo rudolfensis",
    subtitle: "A different early human form",
    date: "Around 2.4–1.8 million years ago",
    image: imageBase + "Homo_rudolfensis_g.jpg",
    description:
      "Homo rudolfensis is known from fossils discovered in East Africa. Its classification and relationship to other early Homo species remain debated. It shows that early human evolution involved several forms living around the same time.",
    features: ["East Africa", "Early Homo", "Scientific debate"],
    imageCredit: "John Gurche / Hall of Human Origins",
    imageSource: "https://mchenry.edu/origins/index.html",
  },
  {
    number: "07",
    name: "Homo erectus",
    subtitle: "A remarkable journey beyond Africa",
    date: "Around 1.9 million–110,000 years ago",
    image: imageBase + "Homo_erectus_g.jpg",
    description:
      "Homo erectus had body proportions suited to long-distance walking. It spread beyond Africa into parts of Asia and is associated with important developments in stone-tool technology. Some populations may also have used fire.",
    features: ["Africa and Asia", "Long-distance walking", "Stone technology"],
    imageCredit: "John Gurche / Hall of Human Origins",
    imageSource: "https://mchenry.edu/origins/index.html",
  },
  {
    number: "08",
    name: "Homo heidelbergensis",
    subtitle: "An important Middle Pleistocene human",
    date: "Around 700,000–200,000 years ago",
    image: imageBase + "Homo_heidelbergensis_g.jpg",
    description:
      "Homo heidelbergensis is a name used for some Middle Pleistocene human fossils. These populations are associated with large brains and sophisticated hunting in some regions. Their exact relationship to Neanderthals and modern humans is debated.",
    features: ["Africa and Europe", "Hunting", "Middle Pleistocene"],
    imageCredit: "John Gurche / Hall of Human Origins",
    imageSource: "https://mchenry.edu/origins/index.html",
  },
  {
    number: "09",
    name: "Homo naledi",
    subtitle: "A surprising discovery in South Africa",
    date: "Around 335,000–236,000 years ago",
    image: imageBase + "Homo_naledi_g.jpg",
    description:
      "Homo naledi was discovered in the Rising Star cave system in South Africa. It combined a small brain with a mixture of features seen in earlier and later human relatives. Its discovery expanded our understanding of human diversity.",
    features: ["South Africa", "Rising Star cave", "Distinctive anatomy"],
    imageCredit: "John Gurche / Hall of Human Origins",
    imageSource: "https://mchenry.edu/origins/index.html",
  },
  {
    number: "10",
    name: "Neanderthals",
    subtitle: "Our close relatives in Ice Age Eurasia",
    date: "Around 400,000–40,000 years ago",
    image: imageBase + "Homo_neanderthalensis_g.jpg",
    description:
      "Neanderthals lived across Europe and parts of western and central Asia. They made tools, hunted large animals and cared for members of their communities. Neanderthals also interbred with some populations of Homo sapiens.",
    features: ["Europe and Asia", "Complex tools", "Interbreeding"],
    imageCredit: "John Gurche / Hall of Human Origins",
    imageSource: "https://mchenry.edu/origins/index.html",
  },
  {
    number: "11",
    name: "Denisovans",
    subtitle: "An ancient human group revealed through DNA",
    date: "At least around 200,000–50,000 years ago",
    image:
      "https://humanorigins.si.edu/sites/default/files/styles/full_width/public/2023-11/DenisovanGirlHighRes_GoodColors.jpg.webp?itok=GMk_-WJb",
    description:
      "Denisovans were identified largely through ancient DNA recovered from fossils found in Denisova Cave in Siberia. They were close relatives of Neanderthals and interbred with ancestors of some people living today.",
    features: ["Asia", "Ancient DNA", "Interbreeding"],
    note:
      "This is an artistic reconstruction by Maayan Harel, based on anatomical estimates derived from ancient DNA. It is an interpretation, not a photograph.",
    imageCredit: "Maayan Harel / Mayaan Visuals",
    imageSource:
      "https://humanorigins.si.edu/research/whats-hot-human-origins/ancient-dna-reveals-history-denisova-cave",
  },
  {
    number: "12",
    name: "Homo sapiens",
    subtitle: "The only surviving human species",
    date: "Around 300,000 years ago to today",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/5/5e/Homo_sapiens_sapiens_%28Fundort_Jebel_Irhoud_Marokko%29.jpg",
    description:
      "Homo sapiens evolved in Africa around 300,000 years ago. Our species spread across the world, developed diverse cultures, created art and complex technologies, and built the civilizations explored throughout HISTORIA.",
    features: ["African origins", "Art and culture", "Modern humanity"],
    note:
      "This reconstruction represents an interpretation of early Homo sapiens. No single face represents all modern humans.",
    imageCredit: "Wikimedia Commons",
    imageSource: "https://commons.wikimedia.org/",
  },
];

export default function HumanHistoryPage() {
  return (
    <main className="history-page">
      <header className="navbar">
        <Link href="/" className="brand">
          <span className="brand-symbol">H</span>
          <span>
            <strong>HISTORIA</strong>
            <small>THE STORY OF HUMANITY</small>
          </span>
        </Link>

        <nav className="nav-links">
          <Link href="/">Home</Link>
          <Link href="/human-history">Human Evolution</Link>
          <Link href="/civilizations">Civilizations</Link>
          <Link href="/timeline">Timeline</Link>
        </nav>

        <Link href="/civilizations" className="nav-cta">
          NEXT CHAPTER <span>↗</span>
        </Link>
      </header>

      <section className="history-hero">
        <div className="history-hero-bg" />
        <div className="history-hero-overlay" />

        <div className="history-hero-content">
          <p className="eyebrow">
            <span className="eyebrow-line" />
            CHAPTER 01 — HUMAN ORIGINS
          </p>

          <h1>
            BEFORE
            <br />
            <span>HUMANITY.</span>
          </h1>

          <p>
            A journey millions of years in the making. Meet the
            ancient human relatives whose remarkable adaptations
            shaped the story of our species.
          </p>

          <a href="#evolution-timeline" className="primary-btn">
            MEET OUR ANCESTORS <span>↓</span>
          </a>
        </div>

        <div className="history-hero-footer">
          <span>THE HUMAN STORY — CHAPTER 01</span>
          <span>7+ MILLION YEARS OF HISTORY</span>
        </div>
      </section>

      <section className="history-introduction">
        <p className="eyebrow">THE HUMAN EVOLUTION ARCHIVE</p>

        <h2>
          We did not appear
          <br />
          <span>overnight.</span>
        </h2>

        <div className="history-intro-grid">
          <p>
            The history of humanity stretches across millions of
            years. Our story includes many hominin groups, each
            with different adaptations and ways of life.
          </p>

          <p>
            Evolution is not a ladder with one species turning
            neatly into another. It is a branching tree, with
            different human relatives sometimes living at the
            same time.
          </p>
        </div>

        <div className="history-fact-strip">
          <div>
            <strong>7M+</strong>
            <span>YEARS OF HOMININ HISTORY</span>
          </div>

          <div>
            <strong>12</strong>
            <span>SELECTED EVOLUTIONARY GROUPS</span>
          </div>

          <div>
            <strong>1</strong>
            <span>SURVIVING HUMAN SPECIES</span>
          </div>
        </div>
      </section>

      <section className="timeline-section" id="evolution-timeline">
        <div className="timeline-heading">
          <p className="eyebrow">THE EVOLUTIONARY RECORD</p>

          <h2>
            Meet the faces
            <br />
            <span>of our past.</span>
          </h2>

          <p>
            These facial reconstructions are scientific and artistic
            interpretations based on fossil and genetic evidence.
            They are not photographs of the individuals who lived
            long ago.
          </p>
        </div>

        <div className="history-timeline">
          {stages.map((stage, index) => (
            <article className="history-stage" key={stage.number}>
              <div className="stage-rail">
                <span>{stage.number}</span>
                {index !== stages.length - 1 && (
                  <div className="stage-rail-line" />
                )}
              </div>

              <div className="stage-card">
                <div className="stage-image">
                  {stage.image ? (
                    <img
                      src={stage.image}
                      alt={`Reconstruction of ${stage.name}`}
                      loading="lazy"
                      style={{
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                        objectPosition: "center",
                        position: "absolute",
                        inset: 0,
                      }}
                    />
                  ) : (
                    <div
                      style={{
                        position: "absolute",
                        inset: 0,
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        justifyContent: "center",
                        padding: "25px",
                        textAlign: "center",
                        background:
                          "radial-gradient(circle, #34302a, #111413 75%)",
                      }}
                    >
                      <span
                        style={{
                          color: "#c5a46d",
                          fontSize: "42px",
                          fontFamily: "serif",
                        }}
                      >
                        ?
                      </span>
                      <span
                        style={{
                          color: "#e5c995",
                          fontSize: "10px",
                          letterSpacing: "2px",
                          marginTop: "12px",
                        }}
                      >
                        RECONSTRUCTION NOT AVAILABLE
                      </span>
                    </div>
                  )}

                  <span className="stage-image-number">
                    {stage.number}
                  </span>
                </div>

                <div className="stage-content">
                  <span className="stage-date">{stage.date}</span>

                  <h3>{stage.name}</h3>
                  <h4>{stage.subtitle}</h4>

                  <p>{stage.description}</p>

                  <div className="stage-features">
                    {stage.features.map((feature) => (
                      <span key={feature}>{feature}</span>
                    ))}
                  </div>

                  {stage.note && (
                    <p
                      style={{
                        marginTop: "18px",
                        color: "#c5a46d",
                        fontSize: "11px",
                        lineHeight: 1.7,
                      }}
                    >
                      {stage.note}
                    </p>
                  )}

                  {stage.image && stage.imageCredit && (
                    <p
                      style={{
                        marginTop: "14px",
                        fontSize: "10px",
                        color: "#928b7d",
                      }}
                    >
                      Image credit: {stage.imageCredit}.{" "}
                      <a
                        href={stage.imageSource}
                        target="_blank"
                        rel="noreferrer"
                        style={{
                          color: "#e5c995",
                          textDecoration: "underline",
                        }}
                      >
                        Image source
                      </a>
                    </p>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>

        <p
          style={{
            maxWidth: "850px",
            margin: "30px auto 0",
            color: "#928b7d",
            fontSize: "11px",
            lineHeight: 1.8,
          }}
        >
          Image credits are provided alongside individual
          reconstructions. Please check each source's usage
          conditions before publishing the website.
        </p>
      </section>

      <section className="branching-section">
        <div className="branching-content">
          <p className="eyebrow">UNDERSTANDING OUR PAST</p>

          <h2>
            Evolution was
            <br />
            <span>never a straight line.</span>
          </h2>

          <p>
            Different human relatives lived at overlapping times.
            Some groups disappeared, while others exchanged genes.
            Modern humans are the only surviving human species
            today, but our past includes a much wider family tree.
          </p>
        </div>

        <div className="branching-visual">
          <div className="branch-root">ANCIENT HOMININS</div>

          <div className="branch-lines">
            <span />
            <span />
            <span />
          </div>

          <div className="branch-groups">
            <div>Australopithecus</div>
            <div>Paranthropus</div>
            <div>Early Homo</div>
          </div>

          <div className="branch-lines">
            <span />
            <span />
            <span />
          </div>

          <div className="branch-groups">
            <div>Homo erectus</div>
            <div>Neanderthals</div>
            <div>Homo sapiens</div>
          </div>

          <p className="branch-note">
            Simplified illustration of evolutionary diversity,
            not a precise family tree.
          </p>
        </div>
      </section>

      <section className="history-end">
        <p className="eyebrow">CHAPTER 01 COMPLETE</p>

        <h2>
          From our origins
          <br />
          <span>to our civilizations.</span>
        </h2>

        <p>
          Our journey did not stop with evolution. Humans formed
          communities, developed agriculture, built cities and
          created civilizations that transformed the world.
        </p>

        <Link href="/civilizations" className="primary-btn">
          DISCOVER CIVILIZATIONS <span>↗</span>
        </Link>
      </section>

      <footer className="footer">
        <Link href="/" className="footer-brand">
          HIST<span>O</span>RIA
        </Link>

        <p>AN ARCHIVE OF HUMANITY, THROUGH TIME.</p>

        <Link href="/" className="footer-year">
          BACK TO HOME ↑
        </Link>
      </footer>
    </main>
  );
}
