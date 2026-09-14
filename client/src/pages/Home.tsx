import { FormEvent, useMemo, useState } from "react";
import {
  ArrowDownRight,
  ArrowRight,
  CalendarDays,
  ChevronRight,
  Instagram,
  Menu,
  MapPin,
  Sparkles,
  X,
  Youtube,
} from "lucide-react";

const articles = [
  {
    category: "Lorem",
    date: "12 SET 2026",
    title: "Lorem ipsum dolor sit amet consectetur",
    excerpt:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer posuere erat a ante.",
    image: "",
    accent: "orange",
  },
  {
    category: "Ipsum",
    date: "04 SET 2026",
    title: "Lorem ipsum dolor sit amet, cuidado",
    excerpt:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt.",
    image: "",
    accent: "brown",
  },
  {
    category: "Dolor",
    date: "28 AGO 2026",
    title: "Lorem ipsum dolor sit amet, consectetur",
    excerpt:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut enim ad minim veniam.",
    image: "",
    accent: "yellow",
  },
];

const categories = ["Todos", "Lorem", "Ipsum", "Dolor"];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState("Todos");
  const [subscribed, setSubscribed] = useState(false);

  const filteredArticles = useMemo(
    () =>
      activeCategory === "Todos"
        ? articles
        : articles.filter((article) => article.category === activeCategory),
    [activeCategory],
  );

  function handleSubscribe(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubscribed(true);
  }

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <div className="site-shell">
      <div className="top-strip">
        <div className="page-width top-strip-inner">
          <span>TUZEC · TERREIRO DE UMBANDA BAIANO ZÉ DO COCO</span>
          <span className="top-strip-note">PRESENÇA · MEMÓRIA · AXÉ</span>
        </div>
      </div>

      <header className="site-header">
        <div className="page-width header-inner">
          <a className="brand-lockup" href="#inicio" aria-label="Lorem ipsum" onClick={closeMenu}>
            <div className="brand-logo logo-placeholder" aria-label="Lorem ipsum" />
            <span className="brand-copy">
              <strong>TUZEC</strong>
              <small>Terreiro de Umbanda<br />Baiano Zé do Coco</small>
            </span>
          </a>

          <button
            className="menu-toggle"
            type="button"
            aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((value) => !value)}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>

          <nav className={`main-nav ${menuOpen ? "is-open" : ""}`} aria-label="Navegação principal">
            <a href="#manifesto" onClick={closeMenu}>Lorem ipsum</a>
            <a href="#caderno" onClick={closeMenu}>Lorem ipsum</a>
            <a href="#agenda" onClick={closeMenu}>Lorem ipsum</a>
            <a href="#contato" onClick={closeMenu}>Lorem ipsum</a>
            <a className="nav-cta" href="#apoie" onClick={closeMenu}>
              Lorem ipsum <ArrowRight size={16} />
            </a>
          </nav>
        </div>
      </header>

      <main id="inicio">
        <section className="hero-section">
          <div className="hero-sun" aria-hidden="true" />
          <div className="page-width hero-grid">
            <div className="hero-copy reveal-up">
              <div className="eyebrow"><span className="eyebrow-line" /> LOREM IPSUM DOLOR</div>
              <h1>Lorem<br /><em>ipsum</em><br />dolor sit.</h1>
              <p className="hero-lead">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer posuere erat a ante, caminhar junto.
              </p>
              <div className="hero-actions">
                <a className="button button-dark" href="#caderno">Lorem ipsum <ArrowDownRight size={17} /></a>
                <a className="text-link" href="#manifesto">Lorem ipsum <ChevronRight size={16} /></a>
              </div>
              <div className="hero-meta"><span className="meta-dot" /> Lorem ipsum dolor 2026</div>
            </div>

            <div className="hero-art reveal-up delay-1">
              <div className="hero-frame frame-back" aria-hidden="true" />
              <div className="hero-frame frame-front">
                <div className="hero-image-wrap">
                  <div className="hero-placeholder" aria-label="Lorem ipsum" />
                  <div className="image-wash" />
                </div>
                <div className="hero-stamp"><Sparkles size={15} /> CAMINHO ABERTO</div>
              </div>
              <div className="hero-side-note">BAIANO<br />ZÉ DO COCO</div>
              <div className="hero-circle-text" aria-hidden="true">⋒ · ⋒ · ⋒ · ⋒ ·</div>
            </div>
          </div>
          <div className="hero-bottom-line page-width"><span>01</span><span className="line" /><span>lorem ipsum dolor sit amet</span></div>
        </section>

        <section id="manifesto" className="manifesto-section">
          <div className="page-width manifesto-grid">
            <div className="section-kicker">01 / LOREM IPSUM</div>
            <div className="manifesto-copy">
              <p className="manifesto-quote">“Lorem ipsum dolor sit amet, consectetur adipiscing elit.”</p>
              <div className="manifesto-columns">
                <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Praesent commodo cursus magna, vel scelerisque nisl consectetur.</p>
                <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec ullamcorper nulla non metus auctor fringilla.</p>
              </div>
              <a className="underlined-link" href="#contato">Lorem ipsum <ArrowRight size={16} /></a>
            </div>
            <div className="manifesto-mark" aria-hidden="true">✳</div>
          </div>
        </section>

        <section id="caderno" className="journal-section">
          <div className="page-width">
            <div className="section-heading">
              <div>
                <div className="eyebrow"><span className="eyebrow-line" /> DO NOSSO LOREM IPSUM</div>
                <h2>Lorem ipsum<br /><em>dolor sit amet.</em></h2>
              </div>
              <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
            </div>

            <div className="category-tabs" role="tablist" aria-label="Filtrar artigos">
              {categories.map((category) => (
                <button
                  key={category}
                  type="button"
                  className={activeCategory === category ? "active" : ""}
                  onClick={() => setActiveCategory(category)}
                  role="tab"
                  aria-selected={activeCategory === category}
                >
                  {category}
                </button>
              ))}
            </div>

            <div className="article-grid">
              {filteredArticles.map((article, index) => (
                <article className={`article-card accent-${article.accent}`} key={article.title}>
                  <div className="article-image-wrap">
                    <div className="article-image blank-image" aria-label="Lorem ipsum" />
                    <span className="article-category">{article.category}</span>
                    <span className="article-number">0{index + 1}</span>
                  </div>
                  <div className="article-body">
                    <div className="article-date">{article.date}</div>
                    <h3>{article.title}</h3>
                    <p>{article.excerpt}</p>
                    <a href="#contato" className="card-link">Lorem ipsum <ArrowRight size={15} /></a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="agenda" className="agenda-section">
          <div className="page-width agenda-grid">
            <div className="agenda-illustration" aria-hidden="true">
              <div className="sun-disc" />
              <div className="agenda-wave wave-one" />
              <div className="agenda-wave wave-two" />
              <div className="agenda-cross"><span /><b /></div>
              <div className="agenda-palm palm-one"><i /><i /><i /><i /><i /></div>
              <div className="agenda-palm palm-two"><i /><i /><i /><i /><i /></div>
              <span className="agenda-spark spark-one">✦</span><span className="agenda-spark spark-two">✦</span>
            </div>
            <div className="agenda-copy">
              <div className="section-kicker light">02 / AGENDA LOREM</div>
              <h2>Lorem ipsum<br /><em>dolor sit amet.</em></h2>
              <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Curabitur blandit tempus porttitor.</p>
              <div className="event-list">
                <div className="event-row"><span className="event-day">20 <small>SET</small></span><span><strong>Lorem ipsum dolor</strong><small>18h · Lorem ipsum dolor</small></span><ChevronRight size={18} /></div>
                <div className="event-row"><span className="event-day">04 <small>OUT</small></span><span><strong>Lorem ipsum dolor</strong><small>16h · Lorem ipsum dolor</small></span><ChevronRight size={18} /></div>
              </div>
              <a className="button button-light" href="#contato">Lorem ipsum <CalendarDays size={16} /></a>
            </div>
          </div>
        </section>

        <section id="apoie" className="newsletter-section">
          <div className="page-width newsletter-inner">
            <div>
              <div className="section-kicker">03 / CARTA LOREM</div>
              <h2>Lorem ipsum<br /><em>dolor sit amet.</em></h2>
            </div>
            <div className="newsletter-form-wrap">
              <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
              {subscribed ? (
                <div className="success-message"><Sparkles size={18} /> Lorem ipsum dolor sit amet!</div>
              ) : (
                <form className="newsletter-form" onSubmit={handleSubscribe}>
                  <label className="sr-only" htmlFor="email">Seu melhor e-mail</label>
                  <input id="email" name="email" type="email" required placeholder="lorem@ipsum.com" />
                  <button className="button button-orange" type="submit">Lorem ipsum <ArrowRight size={16} /></button>
                </form>
              )}
              <small>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</small>
            </div>
          </div>
        </section>
      </main>

      <footer id="contato" className="site-footer">
        <div className="page-width footer-main">
          <div className="footer-brand"><div className="footer-logo-placeholder" aria-hidden="true" /><div><strong>TUZEC</strong><span>Terreiro de Umbanda<br />Baiano Zé do Coco</span></div></div>
          <div className="footer-location"><MapPin size={17} /><span>Lorem ipsum, Brasil<br /><small>Lorem ipsum dolor</small></span></div>
          <div className="footer-social"><span>lorem ipsum</span><a href="#contato" aria-label="Instagram do TUZEC"><Instagram size={18} /></a><a href="#contato" aria-label="YouTube do TUZEC"><Youtube size={18} /></a></div>
        </div>
        <div className="page-width footer-bottom"><span>© 2026 TUZEC · Lorem ipsum dolor sit amet</span><span>Lorem ipsum dolor sit amet.</span></div>
      </footer>
    </div>
  );
}
