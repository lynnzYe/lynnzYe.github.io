import PianoFrame from "../component/PianoFrame";
import realtimePm2s from "../assets/publications/realtime-pm2s-figure2.png";
import musicQuill from "../assets/publications/music-quill-figure1.png";
import maskedExpressiveness from "../data/maskexp.png";
import "./Publications.css";

interface PublicationLink {
  label: string;
  href: string;
}

interface Publication {
  title: string;
  authors: string;
  venue: string;
  image: string;
  imageAlt: string;
  links: PublicationLink[];
}

const publications: Publication[] = [
  {
    title: "Real-Time Hybrid Performance-MIDI-to-Score Transcription with Offline-to-Online Knowledge Distillation",
    authors: "Linzan Ye, Roger Dannenberg, Chris Donahue",
    venue: "Manuscript under review, 2026",
    image: realtimePm2s,
    imageAlt: "Performance MIDI and score alignment visualization",
    links: [
      { label: "Preprint", href: "https://arxiv.org/abs/2611.38049" },
    ],
  },
  {
    title: "Music Quill: A Real-time Score Engraving System for Live MIDI Performances",
    authors: "Linzan Ye, Roger Dannenberg, Chris Donahue",
    venue: "NeurIPS 2026 Creative AI Track: Agency - Accepted",
    image: musicQuill,
    imageAlt: "Music score engraving visualization",
    links: [
      { label: "Paper", href: "https://openreview.net/forum?id=O9ZOnF0ABH" },
      { label: "Code", href: "https://github.com/lynnzye/MusicQuill" },
      { label: "Demo", href: "https://gclef-cmu.org/musicquill/" },
    ],
  },
  {
    title: "Masked Expressiveness: Conditioned Generation of Piano Key Striking Velocity Using Masked Language Modeling",
    authors: "Linzan Ye",
    venue: "Highlights in Science, Engineering and Technology, 120, 81-87, 2024",
    image: maskedExpressiveness,
    imageAlt: "Masked Expressiveness model visualization",
    links: [
      { label: "Paper", href: "https://drpress.org/ojs/index.php/HSET/article/view/28800" },
      { label: "Code", href: "https://github.com/lynnzYe/MaskedExpressiveness" },
      { label: "Demo", href: "#/proj/maskexp" },
    ],
  },
];

const Publications = () => (
  <PianoFrame title="Selected Publications" id="publications-frame" hideOutline>
    <div className="publication-list">
      {publications.map((publication) => (
        <article className="publication-card" key={publication.title}>
          <img src={publication.image} alt={publication.imageAlt} />
          <div className="publication-card__details">
            <h2>{publication.title}</h2>
            <p className="publication-card__authors">{publication.authors}</p>
            <p className="publication-card__venue">{publication.venue}</p>
            {publication.links.length > 0 ? (
              <div className="publication-card__links" aria-label={`${publication.title} links`}>
                {publication.links.map((link) => (
                  <a
                    href={link.href}
                    key={link.label}
                    target={link.href.startsWith("http") ? "_blank" : undefined}
                    rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            ) : null}
          </div>
        </article>
      ))}
    </div>
  </PianoFrame>
);

export default Publications;
