import { wow } from './parts';
import { counters } from '@/lib/home-content';

/** Figures; HomeScripts counts them up when they come into view. */
export default function CounterSection() {
  return (
    <section className="counter-section section-padding fix pt-0 section-bg" id="figures">
      <div className="container">
        <div className="row g-4">
          {counters.map((c, i) => {
            const delay = `.${2 + i * 2}s`;
            return (
              <div className="col-xl-3 col-lg-4 col-md-6" key={c.label}>
                <div className="counter-items-style-1 wow fadeInUp" {...wow(delay)}>
                  <p className="counter-value">
                    <span className="count" data-fixed={c.fixed || undefined}>{c.value}</span>
                    {c.suffix}
                  </p>
                  <p className="text">{c.label}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
