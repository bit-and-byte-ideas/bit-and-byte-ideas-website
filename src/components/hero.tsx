import { site } from '../content/site';
import './hero.css';

export function Hero() {
  return (
    <section className="hero" aria-label="Hero">
      <div className="atmosphere" aria-hidden="true" />
      <div className="hero-icon-bg" aria-hidden="true">
        {/* Decorative bulb mark (5% opacity), drawn inline rather than as an image file:
            inline SVG is never a Largest Contentful Paint candidate, so this
            ornament can't be what LCP measures. It also costs no request.
            Same 600×900 box the old bandb-icon-600.webp occupied. */}
        <svg width="600" height="900" viewBox="0 0 600 900" focusable="false">
          <defs>
            <linearGradient id="hero-bulb-gradient" x1="0" y1="1" x2="1" y2="0">
              <stop offset="0" className="hero-bulb-stop-start" />
              <stop offset="1" className="hero-bulb-stop-end" />
            </linearGradient>
          </defs>
          <g transform="translate(205 270) scale(0.3333)">
            <path
              className="hero-bulb-glass"
              d="M185 210C120 250 88 320 90 390C92 460 140 510 165 560C178 590 180 610 180 625Q180 640 195 640L360 640Q375 640 375 625C375 610 378 590 392 560C420 510 470 460 470 380C470 310 440 255 400 230Q390 226 383 234L380 250L312 250L312 300L352 300L352 372L305 372L305 410L287 410L287 362L225 362L225 335L205 335L205 222Q203 205 185 210Z"
            />
            <rect className="hero-bulb-bit" x="220" y="175" width="65" height="65" rx="10" />
            <rect className="hero-bulb-bit" x="305" y="155" width="78" height="70" rx="10" />
            <rect className="hero-bulb-bit" x="405" y="75" width="67" height="65" rx="10" />
            <rect className="hero-bulb-bit" x="443" y="180" width="60" height="60" rx="9" />
            <rect className="hero-bulb-bit hero-bulb-bit-alt" x="220" y="265" width="65" height="65" rx="10" />
            <rect className="hero-bulb-bit hero-bulb-bit-alt" x="508" y="115" width="54" height="55" rx="8" />
            <rect className="hero-bulb-bit" x="540" y="28" width="48" height="47" rx="8" />
            <rect className="hero-bulb-base" x="185" y="668" width="190" height="37" rx="18" />
            <rect className="hero-bulb-base" x="210" y="725" width="135" height="35" rx="17" />
          </g>
        </svg>
      </div>
      <div className="container hero-content">
        <div className="hero-label">
          <span className="label-dot" aria-hidden="true" />
          {site.heroEyebrow}
        </div>
        <h1 className="hero-headline">
          We Build
          <br />
          Custom
          <br />
          <em>Websites</em>
          <br />
          &amp; Web Apps.
          <span className="caret" aria-hidden="true" />
        </h1>
        <div className="hero-sub-row">
          <p className="hero-description">{site.heroDescription}</p>
          <div className="hero-ctas">
            <a href={site.bookingUrl} className="btn btn-primary" target="_blank" rel="noopener noreferrer">
              Book a Call
              <span className="sr-only"> (opens in new tab)</span>
            </a>
            <a href="#services" className="btn btn-ghost">
              Explore Services
            </a>
          </div>
        </div>
      </div>
      <div className="hero-scroll-indicator" aria-hidden="true">
        <span className="scroll-line" />
        <span className="scroll-text">scroll</span>
      </div>
    </section>
  );
}
