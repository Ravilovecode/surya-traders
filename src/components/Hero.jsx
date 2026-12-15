import { catalogueUrl, reach } from '../data.js';
import { Icon, icons } from './Icons.jsx';

export default function Hero() {
  return (
    <section id="home" className="hero">
      <svg className="hero-rays" aria-hidden="true" viewBox="0 0 600 600" fill="none" stroke="#E2B93B" strokeWidth="1">
        <g transform="translate(300 330)">
          <path d="M0-80V-300M40-78 110-280M-40-78-110-280M75-62 200-230M-75-62-200-230M100-35 270-140M-100-35-270-140M110 0 300-40M-110 0-300-40" />
        </g>
      </svg>

      <div className="container hero-inner">
        <div className="hero-copy rv">
          <div className="eyebrow eyebrow-light">
            <span className="eyebrow-line" />
            MAKHANA • FOXNUTS — FROM BIHAR, INDIA
          </div>
          <h1 className="hero-title">
            Premium Indian <em>Makhana</em> for Global Markets
          </h1>
          <p className="hero-lead">
            PURE GLOW by Surya Traders — sourcing, grading and supplying high-quality foxnuts from Bihar to buyers
            across India and to importers, distributors and private-label partners worldwide.
          </p>
          <ul className="hero-reach" aria-label="Markets we serve">
            {reach.map((r) => (
              <li key={r.label} className="hero-reach-item">
                <span className="hero-reach-icon">
                  <Icon d={icons[r.icon]} size={22} width={1.7} />
                </span>
                <span>
                  <span className="hero-reach-label">{r.label}</span>
                  <span className="hero-reach-title">{r.title}</span>
                  <span className="hero-reach-text">{r.text}</span>
                </span>
              </li>
            ))}
          </ul>
          <div className="hero-buttons">
            <a href="#contact" className="btn btn-gold btn-lg">
              Get Bulk Pricing <Icon d={icons.arrow} size={18} width={2} />
            </a>
            <a
              href={catalogueUrl || '#catalogue'}
              className="btn btn-outline-light btn-lg"
              {...(catalogueUrl ? { download: true } : {})}
            >
              <Icon d={icons.download} size={18} width={1.8} stroke="#E2B93B" />
              Download Catalogue
            </a>
          </div>
        </div>

        <div className="hero-media rv">
          <div className="hero-glow" aria-hidden="true" />
          <div className="hero-frame">
            <img src="/images/makhana-bowl.jpg" alt="White puffed makhana in a wooden bowl" />
            <div className="hero-badge gi-badge">
              <span className="gi-pin" aria-hidden="true">
                <span className="gi-ping" />
                <svg viewBox="0 0 48 60">
                  <defs>
                    <linearGradient id="gi-gold" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0" stopColor="#f0cc56" />
                      <stop offset="0.55" stopColor="#c9a227" />
                      <stop offset="1" stopColor="#9c7a14" />
                    </linearGradient>
                  </defs>
                  <path d="M24 2C12.4 2 3 11.2 3 22.6 3 38 24 58 24 58s21-20 21-35.4C45 11.2 35.6 2 24 2z" fill="url(#gi-gold)" />
                  <circle cx="24" cy="22.5" r="14.5" fill="#fbf6e8" />
                  <circle cx="24" cy="22.5" r="11.8" fill="none" stroke="#c9a227" strokeWidth="0.8" strokeDasharray="1.4 1.6" />
                  <text x="24" y="27.4" textAnchor="middle">
                    GI
                  </text>
                </svg>
              </span>
              <div>
                <div className="gi-kicker">Geographical Indication</div>
                <div className="hero-badge-title">GI Tag</div>
                <div className="hero-badge-sub">Mithila Makhana · Bihar, India</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* paper-textured fill shaped like the wave, so it blends into the About section below */}
      <div className="hero-wave hero-wave-fill" aria-hidden="true" />
      <svg className="hero-wave" aria-hidden="true" viewBox="0 0 1440 90" preserveAspectRatio="none">
        <path d="M0 60 C 360 10 760 100 1440 30" fill="none" stroke="#C9A227" strokeWidth="2" />
      </svg>
    </section>
  );
}
