import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Activity,
  ArrowRight,
  Layers,
  Pause,
  Play,
  Ruler,
  ShieldCheck,
} from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import ProductCard from '../components/ProductCard';
import { PRODUCTS } from '../data/products';
import {
  BRAND_PILLARS,
  CUSTOM_CAPABILITIES,
  CUSTOM_KIT_TIERS,
  PROCESS_STEPS,
} from '../data/navigation';
import '../styles/home.css';

const PILLAR_ICONS = {
  TEXTILES: Layers,
  IDENTITY: ShieldCheck,
  CONSTRUCTION: Activity,
  FINISHING: Ruler,
};

const HERO_DISCIPLINES = ['Football', 'Basketball', 'Cricket', 'Training'];

export default function Home({ onSelectProduct }) {
  const featuredProducts = PRODUCTS.filter((product) => product.featured);
  const videoRef = useRef(null);
  const [videoPaused, setVideoPaused] = useState(false);
  const [activeTierId, setActiveTierId] = useState(CUSTOM_KIT_TIERS[0].id);

  const activeTier =
    CUSTOM_KIT_TIERS.find((tier) => tier.id === activeTierId) || CUSTOM_KIT_TIERS[0];

  // Respect user's reduced-motion preference automatically on mount.
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReducedMotion && videoRef.current) {
      videoRef.current.pause();
      setVideoPaused(true);
    }
  }, []);

  const toggleHeroVideo = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      video.play();
      setVideoPaused(false);
    } else {
      video.pause();
      setVideoPaused(true);
    }
  };

  return (
    <>
      {/* 1. Editorial Full-Width Hero */}
      <section className="hero" aria-label="Hero showcase">
        <div className="hero__media">
          <video
            ref={videoRef}
            className="hero__video"
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            poster="/images/hero-matchday.jpg"
            width="1280"
            height="720"
            aria-hidden="true"
          >
            <source src="/videos/hero-matchday.mp4" type="video/mp4" />
          </video>
          <div className="hero__scrim" aria-hidden="true" />
        </div>

        <button
          type="button"
          className="hero__video-toggle"
          onClick={toggleHeroVideo}
          aria-pressed={videoPaused}
          aria-label={videoPaused ? 'Play background video' : 'Pause background video'}
        >
          {videoPaused ? (
            <>
              <Play size={12} aria-hidden="true" />
              <span>Play Reel</span>
            </>
          ) : (
            <>
              <Pause size={12} aria-hidden="true" />
              <span>Pause Reel</span>
            </>
          )}
        </button>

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

          <aside className="hero__spec-card" aria-label="Kit disciplines">
            <p className="hero__spec-label">Browse By Sport</p>
            <div className="hero__spec-links">
              {HERO_DISCIPLINES.map((discipline) => (
                <Link
                  key={discipline}
                  to={`/shop?category=${encodeURIComponent(discipline)}`}
                  className="hero__spec-chip"
                >
                  {discipline}
                </Link>
              ))}
            </div>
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
            <div className="brand-intro__right-col">
              <div className="brand-intro__note">
                <span className="brand-intro__note-label">Squad Standards</span>
                <p className="brand-intro__note-text">
                  Tailored fits graded from Youth to 3XL with uniform crest sizing
                  across every shirt.
                </p>
              </div>
              <div className="brand-intro__frame brand-intro__frame--secondary">
                <img
                  src="/images/night-pitch-action.jpg"
                  alt="Football player striking a ball toward goal under stadium floodlights at night"
                  loading="lazy"
                  width="750"
                  height="600"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Featured Collection */}
      <section className="featured-section" aria-labelledby="featured-heading">
        <div className="container">
          <div className="featured-section__header">
            <SectionHeading
              id="featured-heading"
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

      {/* 4. Custom Teamwear Editorial Lookbook & Spec Explorer */}
      <section id="custom-teamwear" className="custom-showcase">
        <div className="container">
          <div className="custom-showcase__top">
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
            />

            <div className="custom-showcase__intro">
              <p>
                We engineer bespoke squad apparel from the textile up—never generic
                stock shirts with pasted numbers. Explore each garment tier and
                personalisation zone below.
              </p>
              <Link to="/contact" className="btn btn--accent">
                <span>Create Your Team Kit</span>
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="custom-showcase__split">
            {/* Left: Interactive Garment Tier Photo & Technical Spec Card */}
            <div className="kit-explorer">
              <div
                className="kit-explorer__tabs"
                role="tablist"
                aria-label="Custom kit categories"
              >
                {CUSTOM_KIT_TIERS.map((tier, index) => (
                  <button
                    key={tier.id}
                    type="button"
                    role="tab"
                    id={`kit-tab-${tier.id}`}
                    aria-selected={activeTier.id === tier.id}
                    aria-controls="kit-explorer-panel"
                    tabIndex={activeTier.id === tier.id ? 0 : -1}
                    className={`kit-explorer__tab ${
                      activeTier.id === tier.id ? 'kit-explorer__tab--active' : ''
                    }`}
                    onClick={() => setActiveTierId(tier.id)}
                    onKeyDown={(e) => {
                      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
                        const offset = e.key === 'ArrowRight' ? 1 : -1;
                        const nextIndex =
                          (index + offset + CUSTOM_KIT_TIERS.length) %
                          CUSTOM_KIT_TIERS.length;
                        const nextTier = CUSTOM_KIT_TIERS[nextIndex];
                        setActiveTierId(nextTier.id);
                        document.getElementById(`kit-tab-${nextTier.id}`)?.focus();
                      }
                    }}
                  >
                    {tier.tabLabel}
                  </button>
                ))}
              </div>

              <div
                id="kit-explorer-panel"
                className="kit-explorer__stage"
                role="tabpanel"
                aria-labelledby={`kit-tab-${activeTier.id}`}
              >
                <div className="kit-explorer__media">
                  <img
                    src={activeTier.image}
                    alt={activeTier.imageAlt}
                    loading="lazy"
                    width="960"
                    height="640"
                    style={{ objectPosition: activeTier.imagePosition }}
                  />
                  <span className="kit-explorer__sport-tag">{activeTier.sportTag}</span>
                </div>

                <div className="kit-explorer__details">
                  <h3 className="kit-explorer__headline">{activeTier.headline}</h3>
                  <dl className="kit-explorer__specs">
                    {activeTier.specs.map((spec) => (
                      <div key={spec.key} className="kit-explorer__spec-row">
                        <dt>{spec.key}</dt>
                        <dd>{spec.value}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>
            </div>

            {/* Right: 5-Row Personalisation Architecture */}
            <div className="custom-matrix">
              <div className="custom-matrix__header">
                <span className="custom-matrix__eyebrow">Personalisation Scope</span>
                <p>Five elements tailored around your club identity</p>
              </div>

              <ul className="capability-list">
                {CUSTOM_CAPABILITIES.map((item) => (
                  <li key={item.id} className="capability-list__item">
                    <span className="capability-list__label">{item.label}</span>
                    <div>
                      <h3 className="capability-list__title">{item.title}</h3>
                      <p className="capability-list__detail">{item.detail}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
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
            {BRAND_PILLARS.map((pillar) => {
              const Icon = PILLAR_ICONS[pillar.tag] || Layers;
              return (
                <article key={pillar.tag} className="pillar-cell">
                  <div className="pillar-cell__top">
                    <span className="pillar-cell__tag">{pillar.tag}</span>
                    <Icon size={18} aria-hidden="true" />
                  </div>
                  <h3 className="pillar-cell__title">{pillar.title}</h3>
                  <p className="pillar-cell__desc">{pillar.description}</p>
                </article>
              );
            })}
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
