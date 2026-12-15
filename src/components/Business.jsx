import { qaTests, reasons } from '../data.js';
import { Icon, icons } from './Icons.jsx';

export function WhyUs() {
  return (
    <section className="section">
      <div className="container why-inner">
        <div className="why-intro rv">
          <div className="label">WHY SURYA TRADERS</div>
          <h2 className="h2">Why buyers choose PURE GLOW</h2>
          <p className="body">
            We keep the trade simple: the right product, clearly specified, correctly documented and delivered as agreed.
          </p>
          <a href="#contact" className="btn btn-green">
            Contact Our Export Team <Icon d={icons.arrow} size={18} width={2} />
          </a>
        </div>
        <div className="why-list">
          {reasons.map((r) => (
            <div key={r.n} className="why-item rv">
              <span className="why-num">{r.n}</span>
              <div>
                <h3>{r.title}</h3>
                <p>{r.text}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="qa-panel rv">
          <div className="qa-head">
            <span className="qa-emblem" aria-hidden="true">
              <Icon d={icons.shield} size={34} width={1.6} />
            </span>
            <div>
              <div className="label label-light">QUALITY ASSURANCE</div>
              <h3 className="qa-title">Tested at NABL-approved laboratories</h3>
              <p className="qa-text">
                Our quality assurance process includes test reports from NABL-approved laboratories, covering:
              </p>
            </div>
          </div>
          <ul className="qa-tests">
            {qaTests.map((t, i) => (
              <li key={t.name} className="qa-test rv" style={{ '--i': i }}>
                <span className="qa-icon">
                  <Icon d={icons[t.icon]} size={26} width={1.6} />
                </span>
                <span className="qa-name">{t.name}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
