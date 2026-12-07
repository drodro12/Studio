import { useState, type FormEvent } from "react";
import "./StudioPathfinder.css";

type Sector = {
  id: string;
  number: string;
  label: string;
  descriptor: string;
  brand: string;
  eyebrow: string;
  headline: string;
  blurb: string;
  cta: string;
  art: string;
  place: string;
};

const sectors: Sector[] = [
  {
    id: "restaurant", number: "01", label: "Restaurante", descriptor: "Carta y reservas",
    brand: "Sal Marina", eyebrow: "Cocina de temporada · Producto de estación",
    headline: "El mar, servido sin prisa.", blurb: "Producto cercano, mesas al sol y una carta que cambia con la estación.",
    cta: "Ver la carta", art: "coast", place: "Menú de temporada · 01",
  },
  {
    id: "hotel", number: "02", label: "Hotel boutique", descriptor: "Estancias y calma",
    brand: "Casa Llum", eyebrow: "Una casa para ir más despacio",
    headline: "Bajar el ritmo también es viajar.", blurb: "Habitaciones serenas para perder la noción del día.",
    cta: "Encontrar mi estancia", art: "hotel", place: "Habitaciones · 04",
  },
  {
    id: "shop", number: "03", label: "Comercio local", descriptor: "Historia y producto",
    brand: "Taller Ocre", eyebrow: "Objetos hechos a mano · Desde 1987",
    headline: "Hecho para durar. Hecho cerca.", blurb: "Piezas cotidianas con las manos y el tiempo por delante.",
    cta: "Conocer el taller", art: "shop", place: "Taller · Colección 01",
  },
  {
    id: "home", number: "04", label: "Inmobiliaria", descriptor: "Espacios y visitas",
    brand: "Ladera", eyebrow: "Casas singulares · Espacios con carácter",
    headline: "Hay lugares que ya se sienten tuyos.", blurb: "Una selección pequeña de casas con algo que contar.",
    cta: "Ver propiedades", art: "home", place: "Selección 01 / 08",
  },
];

export default function StudioPathfinder() {
  const [activeId, setActiveId] = useState(sectors[0].id);
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [sent, setSent] = useState(false);
  const [name, setName] = useState("");
  const active = sectors.find((sector) => sector.id === activeId) ?? sectors[0];

  const openContact = () => {
    setSent(false);
    setIsContactOpen(true);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSent(true);
  };

  return (
    <div className="sp">
      <header className="sp-shell sp-header">
        <a className="sp-brand" href="#home" aria-label="Studio, inicio">Studio<b>.</b></a>
        <nav className="sp-nav" aria-label="Navegación principal">
          <a href="#explorar">Explorar proyectos</a>
          <a href="#metodo">Cómo trabajo</a>
          <a href="#zona">Estudio independiente</a>
        </nav>
        <div className="sp-header-note"><span className="sp-live-dot" /> Estudio independiente</div>
        <button className="sp-contact" type="button" onClick={openContact}>Hablemos <span aria-hidden="true">↗</span></button>
      </header>

      <main id="home" className="sp-shell sp-main">
        <div className="sp-kicker">Diseño web a medida · Estudio independiente</div>
        <section className="sp-intro" id="explorar" aria-labelledby="sp-title">
          <h1 className="sp-title" id="sp-title">Una web que se parece<br />a <em>lo que haces.</em></h1>
          <p className="sp-intro-copy">
            <strong>Empieza por tu negocio.</strong> Explora una dirección posible:
            estructura, lenguaje y ritmo pensados para las personas que te eligen.
          </p>
        </section>

        <section className="sp-workbench" aria-label="Explorador de conceptos web">
          <div className="sp-picker">
            <div className="sp-picker-heading">
              <span className="sp-mini-label">Encuentra tu punto de partida</span>
              <span className="sp-step-count">01 / 01</span>
            </div>
            <h2 className="sp-prompt">¿Qué tipo de negocio tienes?</h2>
            <p className="sp-prompt-note">Cada sector necesita contar algo distinto. Elige uno para ver una idea en contexto.</p>
            <div className="sp-options" role="group" aria-label="Selecciona el sector">
              {sectors.map((sector) => (
                <button
                  className={`sp-option${activeId === sector.id ? " is-active" : ""}`}
                  key={sector.id}
                  type="button"
                  aria-pressed={activeId === sector.id}
                  onClick={() => setActiveId(sector.id)}
                >
                  <span className="sp-option-mark">{sector.number}</span>
                  <span className="sp-option-text"><strong>{sector.label}</strong><small>{sector.descriptor}</small></span>
                  <span className="sp-option-arrow" aria-hidden="true">↗</span>
                </button>
              ))}
            </div>
            <div className="sp-picker-foot">
              <span>Concepto orientativo, no encargo real.</span>
              <button type="button" onClick={openContact}>Tengo otra idea ↗</button>
            </div>
          </div>

          <div className="sp-preview-wrap">
            <div className="sp-preview-label">
              <span>Dirección de diseño / {active.label}</span>
              <span>Vista previa conceptual ↗</span>
            </div>
            <article className="sp-site-preview" aria-live="polite" aria-label={`Concepto web para ${active.label}`}>
              <div className={`sp-art sp-art--${active.art}`} />
              <div className="sp-preview-shade" />
              <div className="sp-site-top">
                <span className="sp-site-logo">{active.brand}</span>
                <span className="sp-site-menu"><span>La casa</span><span>El lugar</span><span>Contacto&nbsp; ↗</span></span>
              </div>
              <div className="sp-preview-copy">
                <small>{active.eyebrow}</small>
                <h3>{active.headline}</h3>
                <p>{active.blurb}</p>
                <span className="sp-preview-cta">{active.cta}<b aria-hidden="true">↗</b></span>
              </div>
              <span className="sp-preview-stamp">{active.place}</span>
            </article>
          </div>
        </section>

        <section className="sp-proof" id="metodo" aria-label="Enfoque de trabajo">
          <div className="sp-proof-lead">Una persona. De la primera idea a publicar.</div>
          <div className="sp-proof-item"><b>01 / Escuchar</b> &nbsp;Tu negocio, primero.</div>
          <div className="sp-proof-item"><b>02 / Diseñar</b> &nbsp;Estructura con intención.</div>
          <div className="sp-proof-item"><b>03 / Construir</b> &nbsp;Rápida en cada pantalla.</div>
        </section>
        <div className="sp-footer-row" id="zona">
          <p>Studio. — Diseño y desarrollo web para negocios con algo propio que contar.</p>
          <button type="button" onClick={openContact}>¿Lo vemos juntos? <span aria-hidden="true">↗</span></button>
        </div>
      </main>

      {isContactOpen && (
        <div className="sp-modal-backdrop" role="presentation" onMouseDown={(event) => {
          if (event.target === event.currentTarget) setIsContactOpen(false);
        }}>
          <section className="sp-modal" role="dialog" aria-modal="true" aria-labelledby="sp-contact-title">
            <button className="sp-modal-close" type="button" aria-label="Cerrar" onClick={() => setIsContactOpen(false)}>×</button>
            <div className="sp-kicker">Sin intermediarios</div>
            <h2 id="sp-contact-title">{sent ? `Gracias${name ? `, ${name}` : ""}.` : "Cuéntame qué tienes en mente."}</h2>
            {sent ? (
              <div className="sp-success" role="status">Tu idea queda apuntada en esta vista previa. En una web publicada, este paso conectaría directamente contigo.</div>
            ) : (
              <>
                <p>Una primera conversación, sin compromiso. Dime lo justo para empezar.</p>
                <form className="sp-form" onSubmit={handleSubmit}>
                  <label>Tu nombre<input required value={name} onChange={(event) => setName(event.target.value)} placeholder="¿Cómo te llamas?" /></label>
                  <label>Email de contacto<input required type="email" placeholder="tu@email.es" /></label>
                  <label>Una pista sobre el proyecto<textarea required placeholder="Qué haces y qué te gustaría mejorar…" /></label>
                  <button type="submit">Preparar mi consulta ↗</button>
                </form>
              </>
            )}
          </section>
        </div>
      )}
    </div>
  );
}
