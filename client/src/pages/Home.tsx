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

const logoSrc = "/logo-tuzec.png";

const articles = [
  {
    category: "Memória",
    date: "12 SET 2026",
    title: "O que o vento conta quando a palha do coqueiro dança",
    excerpt:
      "Um passeio pela memória de Zé do Coco, pelos símbolos que chegam com a brisa e pela escuta que sustenta nossa casa.",
    image:
      "https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&w=1200&q=85",
    accent: "orange",
  },
  {
    category: "Cuidado",
    date: "04 SET 2026",
    title: "Folhas, água e intenção: um guia de cuidado com o sagrado",
    excerpt:
      "Práticas simples para preparar o corpo, a casa e o coração antes de cada encontro no terreiro.",
    image:
      "https://images.unsplash.com/photo-1523731407965-2430cd12f5e4?auto=format&fit=crop&w=1200&q=85",
    accent: "brown",
  },
  {
    category: "Agenda",
    date: "28 AGO 2026",
    title: "Roda aberta: cantos que atravessam gerações",
    excerpt:
      "Em setembro, nossa gira convida a comunidade para cantar, aprender e partilhar histórias.",
    image:
      "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?auto=format&fit=crop&w=1200&q=85",
    accent: "yellow",
  },
];

const categories = ["Todos", "Memória", "Cuidado", "Agenda"];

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
          <a className="brand-lockup" href="#inicio" aria-label="TUZEC início" onClick={closeMenu}>
            <img className="brand-logo" src={logoSrc} alt="Logo do Terreiro de Umbanda Baiano Zé do Coco" />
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
            <a href="#manifesto" onClick={closeMenu}>O terreiro</a>
            <a href="#caderno" onClick={closeMenu}>Caderno</a>
            <a href="#agenda" onClick={closeMenu}>Agenda</a>
            <a href="#contato" onClick={closeMenu}>Contato</a>
            <a className="nav-cta" href="#apoie" onClick={closeMenu}>
              Apoie o terreiro <ArrowRight size={16} />
            </a>
          </nav>
        </div>
      </header>

      <main id="inicio">
        <section className="hero-section">
          <div className="hero-sun" aria-hidden="true" />
          <div className="page-width hero-grid">
            <div className="hero-copy reveal-up">
              <div className="eyebrow"><span className="eyebrow-line" /> UMA CASA DE AXÉ NA BAHIA</div>
              <h1>Onde a<br /><em>memória</em><br />vira caminho.</h1>
              <p className="hero-lead">
                Um lugar de encontro, cuidado e fundamento. Este é o caderno vivo do TUZEC — histórias, saberes e chamados para caminhar junto.
              </p>
              <div className="hero-actions">
                <a className="button button-dark" href="#caderno">Ler o caderno <ArrowDownRight size={17} /></a>
                <a className="text-link" href="#manifesto">Conheça nossa casa <ChevronRight size={16} /></a>
              </div>
              <div className="hero-meta"><span className="meta-dot" /> Atualizado em setembro de 2026</div>
            </div>

            <div className="hero-art reveal-up delay-1">
              <div className="hero-frame frame-back" aria-hidden="true" />
              <div className="hero-frame frame-front">
                <div className="hero-image-wrap">
                  <img src="https://images.unsplash.com/photo-1532629345422-7515f3d16bb6?auto=format&fit=crop&w=1000&q=85" alt="Mãos reunidas em um gesto de cuidado e comunidade" />
                  <div className="image-wash" />
                </div>
                <div className="hero-stamp"><Sparkles size={15} /> CAMINHO ABERTO</div>
              </div>
              <div className="hero-side-note">BAIANO<br />ZÉ DO COCO</div>
              <div className="hero-circle-text" aria-hidden="true">⋒ · ⋒ · ⋒ · ⋒ ·</div>
            </div>
          </div>
          <div className="hero-bottom-line page-width"><span>01</span><span className="line" /><span>um terreiro, muitas histórias</span></div>
        </section>

        <section id="manifesto" className="manifesto-section">
          <div className="page-width manifesto-grid">
            <div className="section-kicker">01 / O TERREIRO</div>
            <div className="manifesto-copy">
              <p className="manifesto-quote">“Nossa gira começa antes do toque. Começa na intenção.”</p>
              <div className="manifesto-columns">
                <p>O TUZEC é uma casa de Umbanda que reconhece na ancestralidade um caminho de presença. Aqui, o cuidado é coletivo: escuta-se a mata, a água, os mais velhos e tudo aquilo que pede passagem.</p>
                <p>Este blog nasce para compartilhar fundamentos com respeito, celebrar nossa cultura e manter acesa a conversa entre quem chega, quem fica e quem caminha longe.</p>
              </div>
              <a className="underlined-link" href="#contato">Venha conhecer <ArrowRight size={16} /></a>
            </div>
            <div className="manifesto-mark" aria-hidden="true">✳</div>
          </div>
        </section>

        <section id="caderno" className="journal-section">
          <div className="page-width">
            <div className="section-heading">
              <div>
                <div className="eyebrow"><span className="eyebrow-line" /> DO NOSSO CADERNO</div>
                <h2>Notas para<br /><em>caminhar junto.</em></h2>
              </div>
              <p>Relatos, cuidados e convites da nossa casa para a sua. Leia no seu tempo.</p>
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
                    <img src={article.image} alt="" className="article-image" />
                    <span className="article-category">{article.category}</span>
                    <span className="article-number">0{index + 1}</span>
                  </div>
                  <div className="article-body">
                    <div className="article-date">{article.date}</div>
                    <h3>{article.title}</h3>
                    <p>{article.excerpt}</p>
                    <a href="#contato" className="card-link">Continuar lendo <ArrowRight size={15} /></a>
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
              <div className="section-kicker light">02 / AGENDA DA CASA</div>
              <h2>O corpo sabe<br /><em>quando é hora.</em></h2>
              <p>Nossos encontros são momentos de escuta e comunidade. Confira os próximos chamados e chegue com o coração aberto.</p>
              <div className="event-list">
                <div className="event-row"><span className="event-day">20 <small>SET</small></span><span><strong>Gira de Caboclos</strong><small>18h · Portas abertas</small></span><ChevronRight size={18} /></div>
                <div className="event-row"><span className="event-day">04 <small>OUT</small></span><span><strong>Roda de cura e canto</strong><small>16h · Inscrições em breve</small></span><ChevronRight size={18} /></div>
              </div>
              <a className="button button-light" href="#contato">Ver agenda completa <CalendarDays size={16} /></a>
            </div>
          </div>
        </section>

        <section id="apoie" className="newsletter-section">
          <div className="page-width newsletter-inner">
            <div>
              <div className="section-kicker">03 / CARTA DO TERREIRO</div>
              <h2>Receba um pouco<br /><em>do nosso axé.</em></h2>
            </div>
            <div className="newsletter-form-wrap">
              <p>Uma carta por mês com histórias, agenda e cuidado — sem pressa, sem ruído.</p>
              {subscribed ? (
                <div className="success-message"><Sparkles size={18} /> Seu nome já está na roda. Axé!</div>
              ) : (
                <form className="newsletter-form" onSubmit={handleSubscribe}>
                  <label className="sr-only" htmlFor="email">Seu melhor e-mail</label>
                  <input id="email" name="email" type="email" required placeholder="seu@email.com" />
                  <button className="button button-orange" type="submit">Quero receber <ArrowRight size={16} /></button>
                </form>
              )}
              <small>Ao assinar, você concorda em receber as cartas do TUZEC. A gente não compartilha seus dados.</small>
            </div>
          </div>
        </section>
      </main>

      <footer id="contato" className="site-footer">
        <div className="page-width footer-main">
          <div className="footer-brand"><img src={logoSrc} alt="" /><div><strong>TUZEC</strong><span>Terreiro de Umbanda<br />Baiano Zé do Coco</span></div></div>
          <div className="footer-location"><MapPin size={17} /><span>Bahia, Brasil<br /><small>Visitas com agendamento</small></span></div>
          <div className="footer-social"><span>acompanhe a casa</span><a href="#contato" aria-label="Instagram do TUZEC"><Instagram size={18} /></a><a href="#contato" aria-label="YouTube do TUZEC"><Youtube size={18} /></a></div>
        </div>
        <div className="page-width footer-bottom"><span>© 2026 TUZEC · Feito com respeito e fundamento</span><span>Axé para todos os caminhos.</span></div>
      </footer>
    </div>
  );
}
