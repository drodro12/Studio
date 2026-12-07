import { useState, type FormEvent } from "react";
import "./StudioPathfinderDaybreak.css";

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
  stamp: string;
};

const sectors: Sector[] = [
  {
    id: "restaurant", number: "01", label: "Restaurante", descriptor: "Carta y reservas",
    brand: "Sal Marina", eyebrow: "Cocina de temporada",
    headline: "El mar, servido sin prisa.", blurb: "Producto de temporada, mesas al sol y una carta que cambia con la estación.",
    cta: "Ver la carta", art: "coast", stamp: "Temporada 01",
  },
  {
    id: "hotel", number: "02", label: "Hotel boutique", descriptor: "Estancias y calma",
    brand: "Casa Llum", eyebrow: "Una casa abierta a la calma",
    headline: "Bajar el ritmo también es viajar.", blurb: "Habitaciones serenas para perder la noción del día.",
    cta: "Encontrar mi estancia", art: "hotel", stamp: "Estancia 01",
  },
  {
    id: "shop", number: "03", label: "Comercio local", descriptor: "Historia y producto",
    brand: "Taller Ocre", eyebrow: "Objetos con historia · Desde 1987",
    headline: "Hecho para durar. Diseñado con oficio.", blurb: "Piezas cotidianas con las manos y el tiempo por delante.",
    cta: "Conocer el taller", art: "shop", stamp: "Archivo · 1987",
  },
  {
    id: "home", number: "04", label: "Inmobiliaria", descriptor: "Espacios y visitas",
    brand: "Ladera", eyebrow: "Arquitectura singular · Colección privada",
    headline: "Hay lugares que ya se sienten tuyos.", blurb: "Una selección pequeña de casas con algo que contar.",
    cta: "Ver propiedades", art: "home", stamp: "Selección 01 / 08",
  },
];

export default function StudioPathfinderDaybreak() {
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
    <div className="spd">
      <header className="spd-shell spd-header">
        <a className="spd-brand" href="#spd-home" aria-label="Studio, inicio">Studio<span>.</span></a>
        <nav className="spd-nav" aria-label="Navegación principal">
          <a href="#spd-explorar">Explorar proyectos</a>
          <a href="#spd-metodo">Cómo trabajo</a>
          <a href="#spd-zona">Alicante y Costa Blanca</a>
        </nav>
        <div className="spd-header-note"><i /> Estudio independiente</div>
        <button className="spd-contact" type="button" onClick={openContact}>Hablemos <span aria-hidden="true">↗</span></button>
      </header>

      <main id="spd-home" className="spd-shell spd-main">
        <div className="spd-kicker">Diseño web a medida <span>·</span> Alicante</div>
        <section className="spd-intro" id="spd-explorar" aria-labelledby="spd-title">
          <h1 className="spd-title" id="spd-title">Una web que se parece<br />a <em>lo que haces.</em></h1>
          <p className="spd-intro-copy"><strong>Empieza por tu negocio.</strong> Explora una dirección posible: estructura, lenguaje y ritmo pensados para tus clientes.</p>
        </section>

        <section className="spd-workbench" aria-label="Explorador de conceptos web">
          <div className="spd-picker">
            <div className="spd-picker-heading">
              <span className="spd-mini-label">Encuentra tu punto de partida</span>
              <span className="spd-step-count">01 / 01</span>
            </div>
            <h2 className="spd-prompt">¿Qué tipo de negocio tienes?</h2>
            <p className="spd-prompt-note">Cada sector necesita contar algo distinto. Elige uno para ver una idea en contexto.</p>
            <div className="spd-options" role="group" aria-label="Selecciona el sector">
              {sectors.map((sector) => (
                <button className={`spd-option${activeId === sector.id ? " is-active" : ""}`} key={sector.id} type="button" aria-pressed={activeId === sector.id} onClick={() => setActiveId(sector.id)}>
                  <span className="spd-option-mark">{sector.number}</span>
                  <span className="spd-option-text"><strong>{sector.label}</strong><small>{sector.descriptor}</small></span>
                  <span className="spd-option-arrow" aria-hidden="true">↗</span>
                </button>
              ))}
            </div>
            <div className="spd-picker-foot">
              <span>Concepto orientativo, no encargo real.</span>
              <button type="button" onClick={openContact}>Tengo otra idea ↗</button>
            </div>
          </div>

          <div className="spd-preview-wrap">
            <div className="spd-preview-label"><span>Dirección de diseño / {active.label}</span><span>Vista previa conceptual ↗</span></div>
            <article className="spd-site-preview" aria-live="polite" aria-label={`Concepto web para ${active.label}`}>
              <div className={`spd-art spd-art--${active.art}`} />
              <div className="spd-preview-shade" />
              <div className="spd-site-top">
                <span className="spd-site-logo">{active.brand}</span>
                <span className="spd-site-menu"><span>La casa</span><span>El lugar</span><span>Contacto&nbsp; ↗</span></span>
              </div>
              <div className="spd-preview-copy">
                <small>{active.eyebrow}</small><h3>{active.headline}</h3><p>{active.blurb}</p>
                <span className="spd-preview-cta">{active.cta}<b aria-hidden="true">↗</b></span>
              </div>
              <span className="spd-preview-stamp">{active.stamp}</span>
              <span className="spd-sun-disc" aria-hidden="true" />
            </article>
          </div>
        </section>

        <section className="spd-proof" id="spd-metodo" aria-label="Enfoque de trabajo">
          <div className="spd-proof-lead">Una persona. De la primera idea a publicar.</div>
          <div className="spd-proof-item"><b>01 / Escuchar</b> &nbsp;Tu negocio, primero.</div>
          <div className="spd-proof-item"><b>02 / Diseñar</b> &nbsp;Estructura con intención.</div>
          <div className="spd-proof-item"><b>03 / Construir</b> &nbsp;Rápida en cada pantalla.</div>
        </section>
        <div className="spd-footer-row" id="spd-zona">
          <p>Studio. — Diseño y desarrollo web para negocios de Alicante y la Costa Blanca.</p>
          <button type="button" onClick={openContact}>¿Lo vemos juntos? <span aria-hidden="true">↗</span></button>
        </div>
      </main>

      {isContactOpen && (
        <div className="spd-modal-backdrop" role="presentation" onMouseDown={(event) => {
          if (event.target === event.currentTarget) setIsContactOpen(false);
        }}>
          <section className="spd-modal" role="dialog" aria-modal="true" aria-labelledby="spd-contact-title">
            <button className="spd-modal-close" type="button" aria-label="Cerrar" onClick={() => setIsContactOpen(false)}>×</button>
            <div className="spd-kicker">Sin intermediarios</div>
            <h2 id="spd-contact-title">{sent ? `Gracias${name ? `, ${name}` : ""}.` : "Cuéntame qué tienes en mente."}</h2>
            {sent ? <div className="spd-success" role="status">Tu idea queda apuntada en esta vista previa. En una web publicada, este paso conectaría directamente contigo.</div> : (
              <>
                <p>Una primera conversación, sin compromiso. Dime lo justo para empezar.</p>
                <form className="spd-form" onSubmit={handleSubmit}>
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
