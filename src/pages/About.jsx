import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import '../styles/about.css';

const QUALITY_STANDARDS = [
  {
    code: '01',
    title: 'Sport-Specific Textiles',
    text: 'Football kits use lightweight micro-mesh for airflow, basketball jerseys use dual-knit structure for drape, and training layers use 4-way stretch interlock.',
  },
  {
    code: '02',
    title: 'Permanent Graphic Integration',
    text: 'Full-sublimation printing fuses team colours, patterns, and numbers directly into the yarn so graphics stay breathable and never crack under tension.',
  },
  {
    code: '03',
    title: 'Balanced Team Proportions',
    text: 'Crests, collars, and sponsor zones are scaled proportionally across youth, women’s, and men’s size runs so the whole squad looks cohesive.',
  },
];

export default function About() {
  return (
    <>
      <section className="about-hero">
        <div className="container about-hero__grid">
          <SectionHeading
            dark
            as="h1"
            eyebrow="About FORM Athletics"
            title="BUILT FOR THE SQUAD, NOT THE HYPE."
          />
          <p className="about-hero__lead">
            FORM ATHLETICS is a custom sportswear concept created around a simple
            standard: teams at every level deserve sharp, functional, unified kits
            that hold up through full seasons of play.
          </p>
        </div>
      </section>

      <div className="about-media-band">
        <div className="container">
          <div className="about-media-band__frame">
            <img
              src="/images/stadium-wide.jpg"
              alt="Full football stadium pitch and supporters under overcast matchday floodlights"
              loading="lazy"
              width="1600"
              height="686"
            />
          </div>
        </div>
      </div>

      <section className="about-story">
        <div className="container about-story__grid">
          <div className="about-story__block">
            <SectionHeading
              eyebrow="Brand Philosophy"
              title="DISCIPLINED DESIGN ON EVERY PITCH."
            />
            <p>
              Too much custom teamwear forces clubs into noisy templates with
              stiff plastisol prints and inconsistent sizing. We focus on clean
              athletic geometry—letting club colours, crest work, and player
              numbers command attention without visual clutter.
            </p>
          </div>

          <div className="about-story__block">
            <SectionHeading
              eyebrow="Custom Sportswear Approach"
              title="FROM FIRST SKETCH TO KIT BAG."
            />
            <p>
              Our process starts with how a team moves and competes. Whether it is
              a football XI, a basketball rotation, or a weekend cricket squad, we
              specify fabric weights, collar cuts, and seam placements before
              finalising visual artwork.
            </p>
            <p>
              Every project is reviewed through clear technical mockups so captains
              and kit managers approve exact layouts and player rosters with zero
              guesswork.
            </p>
          </div>
        </div>
      </section>

      <section className="about-standards">
        <div className="container">
          <div className="about-standards__header">
            <SectionHeading
              eyebrow="Commitment to Quality"
              title="THREE NON-NEGOTIABLES."
            />
          </div>

          <div className="about-standards__grid">
            {QUALITY_STANDARDS.map((item) => (
              <article key={item.code} className="standard-item">
                <span className="standard-item__code">{item.code}</span>
                <h3 className="standard-item__title">{item.title}</h3>
                <p className="standard-item__text">{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="about-cta">
        <div className="container about-cta__inner">
          <SectionHeading
            dark
            eyebrow="Start A Conversation"
            title="OUTFIT YOUR TEAM FOR THE SEASON."
          />
          <Link to="/contact" className="btn btn--accent">
            <span>Build Your Team Kit</span>
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </section>
    </>
  );
}
