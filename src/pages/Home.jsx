import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import ProductCard from '../components/ProductCard';
import { PRODUCTS } from '../data/products';
import {
  BRAND_PILLARS,
  CUSTOM_CAPABILITIES,
  PROCESS_STEPS,
} from '../data/navigation';
import '../styles/home.css';

export default function Home({ onSelectProduct }) {
  const featuredProducts = PRODUCTS.filter((product) => product.featured);

  return (
    <>
      {/* 1. Editorial Full-Width Hero */}
      <section className="hero" aria-label="Hero showcase">
        <div className="hero__media">
          <img
            src="/images/hero-matchday.jpg"
            alt="Football players competing under matchday light in dark athletic kits"
            fetchPriority="high"
            width="1600"
            height="1067"
          />
          <div className="hero__scrim" aria-hidden="true" />
        </div>

        <div className="container hero__inner">
          <div>
            <span className="eyebrow eyebrow--light hero__eyebrow">
              Custom Teamwear Studio
            </span>
            <h1 className="display-title hero__title">
              BUILT FOR THE
              <br />
              ONES WHO PLAY.
            </h1>
            <p className="hero__subtitle">
              Performance-driven teamwear. Made to represent every player, every
              club, every ambition.
            </p>
            <div className="hero__actions">
              <Link to="/shop" className="btn btn--accent">
                <span>Explore Collection</span>
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
              <Link to="/contact" className="btn btn--outline-light">
                Build Your Team Kit
              </Link>
            </div>
          </div>

          <aside className="hero__spec-card" aria-label="Kit specialisations">
            <p className="hero__spec-label">Disciplines</p>
            <p className="hero__spec-list">
              Football &bull; Basketball &bull; Cricket &bull; Training
            </p>
            <p className="hero__spec-meta">
              Matchday uniforms, warm-up trackwear, and sideline accessories built
              to your club&rsquo;s exact colourway.
            </p>
          </aside>
        </div>
      </section>

      {/* 2. Brand Introduction */}
      <section className="brand-intro">
        <div className="container brand-intro__grid">
          <div className="brand-intro__copy">
            <SectionHeading
              eyebrow="Identity &amp; Purpose"
              title="UNIFORMS THAT EARN THE BADGE."
            />
            <p className="brand-intro__body">
              A team kit is more than matchday fabric. It is the visual shorthand
              for shared preparation, discipline, and pride the moment a squad
              steps onto the pitch or court.
            </p>
            <p className="brand-intro__body">
              FORM ATHLETICS pairs breathable technical textiles with clean
              editorial garment proportions—giving local clubs, academies, and
              competitive teams access to custom-engineered kits without off-the-rack
              compromises.
            </p>
            <Link to="/about" className="btn btn--outline-dark brand-intro__link">
              <span>Read Our Approach</span>
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>

          <div className="brand-intro__visuals">
            <div className="brand-intro__frame brand-intro__frame--primary">
              <img
                src="/images/court-action.jpg"
                alt="Basketball players competing for a rebound on an indoor hardwood court"
                loading="lazy"
                width="900"
                height="1125"
              />
            </div>
            <div className="brand-intro__frame brand-intro__frame--secondary">
              <img
                src="/images/road-training.jpg"
                alt="Distance athlete striding during outdoor conditioning training"
                loading="lazy"
                width="750"
                height="1000"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 3. Featured Collection */}
      <section className="featured-section" aria-labelledby="featured-heading">
        <div className="container">
          <div className="featured-section__header">
            <SectionHeading
              eyebrow="Featured Collection"
              title="CORE MATCHDAY ESSENTIALS."
              subtitle="Ready as team-order bases or individual training staples. Select any piece to inspect fabric weight, fit, and customisation options."
            />
            <Link to="/shop" className="btn btn--outline-dark">
              <span>View Full Collection</span>
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>

          <div className="featured-grid">
            {featuredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onSelect={onSelectProduct}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 4. Custom Teamwear Showcase */}
      <section id="custom-teamwear" className="custom-showcase">
        <div className="container custom-showcase__grid">
          <div className="custom-showcase__media-stack">
            <div className="custom-showcase__image">
              <img
                src="/images/locker-prep.jpg"
                alt="Athlete preparing custom jersey and team kit bag inside a locker room"
                loading="lazy"
                width="960"
                height="720"
              />
            </div>
            <div className="custom-showcase__caption">
              <span>Bespoke Squad Architecture</span>
              <span>Home &bull; Away &bull; Training</span>
            </div>
          </div>

          <div className="custom-showcase__content">
            <SectionHeading
              dark
              eyebrow="Custom Teamwear"
              title={
                <>
                  YOUR TEAM.
                  <br />
                  YOUR COLOURS.
                  <br />
                  YOUR IDENTITY.
                </>
              }
              subtitle="Every detail is configured around your squad roster—from base colour blocking down to sponsor zoning and player typography."
            />

            <ul className="capability-list">
              {CUSTOM_CAPABILITIES.map((item) => (
                <li key={item.code} className="capability-list__item">
                  <span className="capability-list__code">{item.code}</span>
                  <div>
                    <h3 className="capability-list__title">{item.title}</h3>
                    <p className="capability-list__detail">{item.detail}</p>
                  </div>
                </li>
              ))}
            </ul>

            <Link to="/contact" className="btn btn--accent custom-showcase__cta">
              <span>Create Your Team Kit</span>
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 5. How It Works */}
      <section className="process-section" aria-label="Custom kit ordering process">
        <div className="container">
          <div className="process-section__header">
            <SectionHeading
              eyebrow="How It Works"
              title="FROM BRIEF TO MATCHDAY."
              subtitle="A clear, three-step workflow designed for club captains, coaches, and sports directors."
            />
          </div>

          <ol className="process-grid">
            {PROCESS_STEPS.map((item) => (
              <li key={item.step} className="process-step">
                <span className="process-step__number">{item.step}</span>
                <h3 className="process-step__title">{item.title}</h3>
                <p className="process-step__desc">{item.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 6. Why Choose Us */}
      <section className="pillars-section" aria-label="Why choose FORM ATHLETICS">
        <div className="container pillars-layout">
          <div className="pillars-layout__intro">
            <SectionHeading
              dark
              eyebrow="Why FORM Athletics"
              title="ENGINEERED WITHOUT SHORTCUTS."
              subtitle="We treat grassroots clubs and competitive academies with the same pattern discipline and garment standards as top-flight squads."
            />
          </div>

          <div className="pillars-grid">
            {BRAND_PILLARS.map((pillar) => (
              <article key={pillar.index} className="pillar-cell">
                <span className="pillar-cell__index">{pillar.index}</span>
                <h3 className="pillar-cell__title">{pillar.title}</h3>
                <p className="pillar-cell__desc">{pillar.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Final CTA */}
      <section className="final-cta" aria-label="Start custom order">
        <div className="container final-cta__inner">
          <div>
            <span className="eyebrow final-cta__eyebrow">Next Season Starts Here</span>
            <h2 className="display-title final-cta__title">READY TO REPRESENT?</h2>
          </div>

          <Link to="/contact" className="btn final-cta__button">
            <span>Start Your Custom Order</span>
            <ArrowRight size={17} aria-hidden="true" />
          </Link>
        </div>
      </section>
    </>
  );
}
