/* =================================================================
   STUDIO. — site behaviour (vanilla JS, no dependencies)
   ================================================================= */

/* -----------------------------------------------------------------
   CONTACT — shared by the contact section, footer and legal panels.
   Leave a value empty ('') and its button stays hidden.
   whatsapp: international format, digits only.
   ----------------------------------------------------------------- */
const CONTACT = {
  email: 'daniildrozdov443@gmail.com',
  whatsapp: '37257825507'
};

/* =================================================================
   TRANSLATIONS — Spanish lives in index.html, English lives here.
   ================================================================= */
const EN = {
  'meta.title': 'Studio. — Daniil Drozdov · Web Designer & Developer',
  'meta.desc': 'I’m Daniil Drozdov, an independent web designer and developer. I create custom websites and work remotely with clients anywhere, with no intermediaries.',

  'skip': 'Skip to content',
  'aria.home': 'Studio. — home',
  'aria.mainnav': 'Main',
  'aria.mobilenav': 'Mobile',
  'aria.footnav': 'Footer',
  'aria.menu': 'Open menu',
  'aria.menuClose': 'Close menu',
  'aria.prev': 'Previous project',
  'aria.next': 'Next project',
  'aria.prevscreen': 'Previous screen',
  'aria.nextscreen': 'Next screen',
  'aria.close': 'Close',

  'nav.work': 'Work',
  'nav.services': 'Services',
  'nav.why': 'Why Studio?',
  'nav.about': 'About',
  'nav.process': 'How We Work',
  'nav.maintenance': 'Maintenance',
  'nav.faq': 'Frequently Asked Questions',
  'nav.contact': 'Contact',
  'cta.discuss': 'Discuss a project',

  'hero.meta1': 'Web design & development',
  'hero.meta2': 'Remote · Worldwide',
  'hero.meta3': 'Independent studio',
  'hero.title': 'Your business is already good.<br /> Your website should <em>prove it.</em>',
  'hero.lead': 'I design and build custom websites for restaurants, hotels, estate agents and other businesses. I work remotely, wherever you are, and handle your project personally, from the first conversation to launch.',
  'hero.seework': 'See the work',

  'plan.ref': 'Plan no. 01',
  'plan.scale': 'Mobile + desktop',
  'plan.b1': 'Navigation',
  'plan.b2': 'What you offer, and to whom',
  'plan.b3': 'Services',
  'plan.b4': 'Work',
  'plan.b5': 'Contact',
  'plan.goal': '1 goal: getting you enquiries',
  'plan.caption': 'Every website starts as a plan: structure before decoration.',

  'work.title': 'Concept <em>projects</em>',
  'work.note': 'Design concepts created to show how I would approach the website for different kinds of business. They are not commissioned client work.',
  'work.open': 'Explore website',
  'p.rest.sector': 'Restaurant · Concept',
  'p.barb.sector': 'Barbershop · Concept',
  'p.hotel.sector': 'Boutique hotel · Concept',
  'p.rest.label': 'CONCEPT · RESTAURANT',
  'p.barb.label': 'CONCEPT · BARBERSHOP',
  'p.hotel.label': 'CONCEPT · BOUTIQUE HOTEL',
  'p.rest.cover': 'Market-led cooking,<br />made with care.',
  'p.barb.cover': 'Hair, beard<br />and a little calm.',
  'p.hotel.cover': 'A pause.<br />Room to unwind.',
  'p.rest.desc': 'Seasonal dining, an interactive menu and a table-booking demo.',
  'p.barb.desc': 'Contemporary craft, clear services and a guided appointment demo.',
  'p.hotel.desc': 'Quiet hospitality, room discovery and an interactive stay finder.',
  'pm.back': 'Back to portfolio',

  'serv.title': 'Services',
  'serv.intro': 'I work with you on your website’s development, launch and maintenance.',
  'serv.note': 'Domain and hosting costs are paid separately at their actual price. All prices are indicative; final terms are agreed before work begins.',
  's1.t': 'Web Design & Development',
  's1.d': 'I create modern websites tailored to each business. Every project is built around your goals, brand identity and customers’ needs.',
  's1.more': 'The price depends on the project scope, design, number of pages and required functionality.',
  's1.price': '€100–200',
  's1.caption': 'Indicative development price.',
  's2.t': 'Website Setup & Launch',
  's2.d': 'I prepare your website for publication, configure the domain and hosting, and make sure everything works correctly.',
  's2.price': '€20–25',
  's2.caption': 'One-time launch fee.',
  's3.t': 'Annual Maintenance',
  's3.d': 'After launch, I can take care of your website’s basic technical maintenance throughout the year, including minor updates, fixes and assistance when needed.',
  's3.price': '€30 / year',
  's3.caption': 'One-time payment for the first year.',

  'why.label': 'Why Studio?',
  'why.title': 'Why Studio?',
  'why1.t': 'Direct Communication',
  'why1.d': 'You work directly with me throughout the project. No intermediaries or unnecessary steps.',
  'why2.t': 'Transparent Pricing',
  'why2.d': 'You know the cost before we begin. Every project has a clear estimate tailored to your needs.',
  'why3.t': 'Custom Design',
  'why3.d': 'Each website is created around your business identity, without relying on generic solutions.',
  'why4.t': 'Ongoing Support',
  'why4.d': 'My work doesn’t end at launch. I can also help with maintenance and small website improvements.',

  'sec.label': 'Who I work with',
  'sec.list': 'Restaurants <span>/</span> Hotels <span>/</span> Estate agents <span>/</span> Beauty salons <span>/</span> Barbershops <span>/</span> Construction <span>/</span> Retail',
  'sec.note': 'Small and medium-sized businesses where the first impression matters as much as the service itself.',

  'about.quote': 'You talk to the person who designs and builds your website. <em>No intermediaries.</em>',
  'about.p1': 'I’m <strong>Daniil Drozdov</strong>, an independent Web Designer & Developer. I work remotely with clients wherever they are.',
  'about.p2': 'Studio. is just me, not a large agency. I handle both the design and development of your website, from its structure to launch. You work directly with me throughout the project, with no intermediaries.',
  'pr1.t': 'Clarity',
  'pr1.d': 'Anyone should understand within seconds what you do and how to reach you.',
  'pr2.t': 'Detail',
  'pr2.d': 'Typography, spacing and copy checked on every screen.',
  'pr3.t': 'Lightness',
  'pr3.d': 'Clean, fast code with no unnecessary plugins.',

  'proc.title': 'How We Work',
  'st1.t': 'Discussion',
  'st1.d': 'We talk about your business, your goals and what you need from your website.',
  'st2.t': 'Proposal',
  'st2.d': 'We define the scope, budget and timeline. All terms are agreed in writing before work begins.',
  'st3.t': 'Development',
  'st3.d': 'I design and build your website. You’ll be able to review the result and request up to three agreed rounds of revisions.',
  'st4.t': 'Launch',
  'st4.d': 'Once the project is approved, the final payment is made and I publish your website online.',
  'st5.t': 'Follow-up',
  'st5.d': 'After launch, I can continue helping you with minor improvements, maintenance and technical assistance throughout the agreed period.',

  'maint.label': 'Maintenance',
  'maint.title': 'Your Website, Beyond Launch',
  'maint.intro': 'Maintenance gives you peace of mind after your website goes live. During the agreed period, you can count on me for minor updates and technical assistance.',
  'maint.price': '€30 <small>/ year</small>',
  'maint.terms': '€30 for the first year. Annual renewal is available at the same price and under the same conditions. Domain and hosting costs are not included.',
  'maint.included': 'What’s Included?',
  'maint.i1': 'Minor technical fixes.',
  'maint.i2': 'Text and contact information updates.',
  'maint.i3': 'Small image and content changes.',
  'maint.i4': 'Help with domain and hosting.',
  'maint.i5': 'Assistance with common technical issues.',
  'maint.excluded': 'What’s Not Included?',
  'maint.excludedText': 'New pages, redesigns, new features and major changes are quoted separately.',

  'faq.label': 'Frequently Asked Questions',
  'faq.title': 'Frequently Asked Questions',
  'faq1.q': 'How much does a website cost?',
  'faq1.a': 'Development usually costs between €100 and €200, depending on the scope, design and functionality. You’ll receive a clear quote before work begins.',
  'faq2.q': 'What’s included in the development price?',
  'faq2.a': 'It includes the agreed design and development, mobile and desktop responsiveness, and basic search engine setup. The exact scope is defined in advance.',
  'faq3.q': 'Are domain and hosting included?',
  'faq3.a': 'No. They are paid separately at their actual cost. You can purchase them yourself or I can help you choose and configure them.',
  'faq4.q': 'How long does development take?',
  'faq4.a': 'Usually 7–14 days after I receive all the necessary information and materials. The timeline may vary depending on the project and feedback.',
  'faq5.q': 'Can my website be available in two languages?',
  'faq5.a': 'Yes. I can prepare Spanish and English versions. The scope and amount of content are considered when preparing the quote.',
  'faq6.q': 'Can I request changes during development?',
  'faq6.a': 'Yes. Up to three agreed rounds of revisions are included. You can collect your feedback into one list for each round.',
  'faq7.q': 'What’s included in annual maintenance?',
  'faq7.a': 'It includes technical assistance, minor fixes and small updates to text, contact details and images. Larger tasks are quoted separately.',
  'faq8.q': 'How does payment work?',
  'faq8.a': 'A 30% deposit is paid to start the project, with the remaining 70% due before publication. The terms are included in the project agreement.',
  'faq9.q': 'Do we sign an agreement?',
  'faq9.a': 'Yes. Before work begins, you’ll receive a PDF document outlining the scope, price, timeline and project terms for review and acceptance.',

  'contact.title': 'Have a project <em>in mind?</em>',
  'contact.lead': 'Tell me what you need by email or WhatsApp. You’ll speak directly with me, Daniil—the same person who will design and build your website. We can work together remotely, wherever you are.',
  'contact.pending': 'Contact details will be available very soon.',
  'contact.owner': 'Note for the owner (only visible in the preview): add your email and WhatsApp in the CONTACT block at the top of script.js.',
  'contact.form.label': 'Project inquiry form',
  'contact.form.eyebrow': 'Tell me a little more',
  'contact.form.intro': 'These details will help me understand your project. You can also contact me directly using the channels above.',
  'contact.form.name': 'Your name',
  'contact.form.name.placeholder': 'What should I call you?',
  'contact.form.email': 'Your email',
  'contact.form.email.placeholder': 'name@company.com',
  'contact.form.service': 'What do you need?',
  'contact.form.service.placeholder': 'Choose an option',
  'contact.form.service.new': 'A new website',
  'contact.form.service.redesign': 'Website redesign',
  'contact.form.service.landing': 'A landing page',
  'contact.form.service.hospitality': 'Restaurant or hotel website',
  'contact.form.service.presentation': 'Business presentation website',
  'contact.form.service.other': 'Other / Not sure yet',
  'contact.form.business': 'Business name',
  'contact.form.business.placeholder': 'What is your business called?',
  'contact.form.industry': 'Business type or industry',
  'contact.form.industry.placeholder': 'For example, hospitality',
  'contact.form.optional': '(optional)',
  'contact.form.budget': 'Approximate budget',
  'contact.form.budget.placeholder': 'Choose a range',
  'contact.form.budget.under100': 'Under €100',
  'contact.form.budget.100200': '€100–200',
  'contact.form.budget.200500': '€200–500',
  'contact.form.budget.500plus': '€500+',
  'contact.form.budget.unsure': 'Not sure yet',
  'contact.form.timeline': 'Desired timeline',
  'contact.form.timeline.placeholder': 'Choose a timeframe',
  'contact.form.timeline.asap': 'As soon as possible',
  'contact.form.timeline.month': 'Within one month',
  'contact.form.timeline.2to3': 'Within 2–3 months',
  'contact.form.timeline.flexible': 'Flexible',
  'contact.form.language': 'Website language',
  'contact.form.language.placeholder': 'Choose a language',
  'contact.form.language.spanish': 'Spanish',
  'contact.form.language.english': 'English',
  'contact.form.language.both': 'Spanish and English',
  'contact.form.language.other': 'Other',
  'contact.form.features': 'What functionality are you interested in?',
  'contact.form.feature.contact': 'Contact form',
  'contact.form.feature.booking': 'Booking or appointment requests',
  'contact.form.feature.gallery': 'Image gallery',
  'contact.form.feature.services': 'Services or product presentation',
  'contact.form.feature.other': 'Other / Not sure yet',
  'contact.form.message': 'Project description',
  'contact.form.message.placeholder': 'What would you like your website to achieve?',
  'contact.form.submit': 'Send project enquiry',
  'contact.form.privacy.prefix': 'Your details will be used to reply to your enquiry. Read the',
  'contact.form.privacy.button': 'Privacy policy',
  'contact.form.privacy.suffix': '.',
  'contact.form.status.sending': 'Sending your enquiry…',
  "contact.form.status.success": "Thank you for sharing your project! I've received your request and will get back to you as soon as possible.",
  'contact.form.status.failed': 'Your enquiry could not be sent. Please try again or contact me using the links above.',
  'contact.form.status.rateLimited': 'Too many attempts were made from this connection. Please wait a moment and try again.',
  'contact.form.status.notReady': 'The form is not ready to send messages yet. Please contact me using the links above.',
  'contact.form.status.validation': 'Please check the required fields and try again.',
  'contact.form.validation.required': 'Please complete this field.',
  'contact.form.validation.email': 'Enter a valid email address.',
  'ch.email': 'Email',
  'ch.whatsapp': 'WhatsApp',
  'ch.subject': 'Website project enquiry',
  'ch.waText': 'Hi, I’d like to talk about a website project.',

  'footer.tag': 'Daniil Drozdov · Custom web design & development · Remote, worldwide',
  'footer.nav': 'Navigation',
  'footer.legal': 'Legal',
  'footer.lang': 'Language',
  'footer.note': 'This website uses no tracking cookies.',
  'legal.privacy': 'Privacy policy',
  'legal.notice': 'Legal notice',

  'pm.goals': 'Design goals',
  'pm.includes': 'Includes',
  'pm.cta': 'I want a site like this',

  'legal.privacyBody': `
    <h2 id="privTitle">Privacy policy</h2>
    <p class="pending">Draft pending review. Complete the marked details and have it checked by a professional before publishing the website.</p>
    <h3>Data controller</h3>
    <p>Daniil Drozdov<br /><span class="pending">[Pending: tax and address details required under applicable law]</span><br />Email: <span class="pending" data-fill="email">[Pending: contact email]</span></p>
    <h3>What data this website collects</h3>
    <p>The concept-project forms are demonstrations: they do not send or store reservations. This website uses no analytics or advertising cookies or third-party scripts. It only stores your chosen language in your browser (local storage) to remember it on your next visit.</p>
    <h3>Project inquiry form</h3>
    <p>If you submit the project inquiry form, I receive your name, email, selected service and any optional business name, industry, approximate budget, timeline, website language, requested features or project description you provide. I use these details to reply to your enquiry. The Worker sends the request to my contact email through Cloudflare Email Service; this website does not store submissions in a database. Cloudflare processes the email delivery and uses an IP-derived value to limit repeated submissions and help reduce spam.</p>
    <h3>If you contact me</h3>
    <p>If you write to me by email or WhatsApp, I will use your details only to reply to your enquiry and, if we agree to work together, to manage the project. WhatsApp is a Meta Platforms service subject to its own privacy policy.</p>
    <h3>Hosting</h3>
    <p>The website’s hosting provider may log technical data, such as IP addresses, for security and operational purposes.</p>
    <h3>Your rights</h3>
    <p>You can request access to, correction or deletion of your data by writing to the email above. You can also file a complaint with the relevant data protection authority under applicable law.</p>`,
  'legal.noticeBody': `
    <h2 id="legalTitle">Legal notice</h2>
    <p class="pending">Draft pending review. Complete the marked details and review the identification requirements under applicable law before publishing the website.</p>
    <h3>Owner</h3>
    <p>Name: Daniil Drozdov<br />Tax ID, if required: <span class="pending">[Pending]</span><br />Address, if required: <span class="pending">[Pending]</span><br />Email: <span class="pending" data-fill="email">[Pending]</span></p>
    <h3>Activity</h3>
    <p>Website design and development.</p>
    <h3>Intellectual property</h3>
    <p>The portfolio projects are original design concepts created for demonstration purposes. The business names shown in them are fictitious.</p>`
};

const ES_EXTRA = {
  'meta.title': document.title,
  'meta.desc': document.querySelector('meta[name="description"]').content,
  'aria.menuClose': 'Cerrar menú',
  'ch.email': 'Email',
  'ch.whatsapp': 'WhatsApp',
  'ch.subject': 'Consulta sobre un proyecto web',
  'ch.waText': 'Hola, me gustaría hablar sobre un proyecto web.'
};
ES_EXTRA['pm.back'] = 'Volver al portfolio';
Object.assign(ES_EXTRA, {
  'nav.why': '¿Por qué Studio?',
  'nav.process': 'Cómo trabajamos',
  'nav.maintenance': 'Mantenimiento',
  'nav.faq': 'Preguntas frecuentes',
  'why.label': '¿Por qué Studio.?',
  'why.title': '¿Por qué Studio.?',
  'serv.note': 'El dominio y el alojamiento se pagan por separado según su coste real. Los precios indicados son orientativos y las condiciones finales se acuerdan antes de comenzar.',
  's1.more': 'El precio depende del alcance, el diseño, el número de páginas y las funcionalidades necesarias.',
  's1.price': '100–200 €',
  's1.caption': 'Precio orientativo de desarrollo.',
  's2.price': '20–25 €',
  's2.caption': 'Pago único por la publicación.',
  's3.price': '30 € / año',
  's3.caption': 'Pago único por el primer año.',
  'st5.t': 'Seguimiento',
  'st5.d': 'Después del lanzamiento, puedo seguir ayudándote con pequeñas mejoras, mantenimiento y asistencia técnica durante el periodo acordado.',
  'maint.label': 'Mantenimiento',
  'maint.title': 'Tu sitio web, también después del lanzamiento',
  'maint.intro': 'El mantenimiento te ofrece tranquilidad después de publicar tu sitio web. Durante el periodo contratado, puedes contar conmigo para pequeñas tareas y asistencia técnica.',
  'maint.price': '30 € <small>/ año</small>',
  'maint.terms': '30 € por el primer año. La renovación anual se ofrece por el mismo precio y bajo las mismas condiciones. Los gastos de dominio y alojamiento no están incluidos.',
  'maint.included': '¿Qué incluye?',
  'maint.i1': 'Pequeñas correcciones técnicas.',
  'maint.i2': 'Actualización de textos e información de contacto.',
  'maint.i3': 'Cambios menores en fotografías y contenido.',
  'maint.i4': 'Ayuda con el dominio y el alojamiento.',
  'maint.i5': 'Asistencia ante problemas técnicos habituales.',
  'maint.excluded': '¿Qué no incluye?',
  'maint.excludedText': 'Nuevas páginas, rediseños, nuevas funcionalidades y cambios importantes se presupuestan por separado.',
  'faq.label': 'Preguntas frecuentes',
  'faq.title': 'Preguntas frecuentes',
  'faq1.q': '¿Cuánto cuesta crear un sitio web?',
  'faq1.a': 'El desarrollo suele costar entre 100 y 200 €, dependiendo del alcance, el diseño y las funcionalidades. Antes de empezar, recibirás un presupuesto claro.',
  'faq2.q': '¿Qué incluye el precio del desarrollo?',
  'faq2.a': 'Incluye el diseño y desarrollo acordados, adaptación a móviles y ordenadores y configuración básica para buscadores. El alcance exacto se define antes de comenzar.',
  'faq3.q': '¿El dominio y el alojamiento están incluidos?',
  'faq3.a': 'No. Se pagan por separado según su coste real. Puedes contratarlos por tu cuenta o puedo ayudarte a elegirlos y configurarlos.',
  'faq4.q': '¿Cuánto tarda el desarrollo?',
  'faq4.a': 'Normalmente entre 7 y 14 días, desde que recibo toda la información y los materiales necesarios. El plazo puede variar según el proyecto y el tiempo de respuesta.',
  'faq5.q': '¿Puedo tener el sitio web en dos idiomas?',
  'faq5.a': 'Sí. Puedo preparar versiones en español e inglés. El alcance y el volumen de contenido se tienen en cuenta al calcular el presupuesto.',
  'faq6.q': '¿Puedo solicitar cambios durante el desarrollo?',
  'faq6.a': 'Sí. Se incluyen hasta tres rondas de cambios acordados. Para cada ronda, puedes reunir tus comentarios en una sola lista.',
  'faq7.q': '¿Qué incluye el mantenimiento anual?',
  'faq7.a': 'Incluye asistencia técnica, pequeñas correcciones y cambios menores en textos, datos de contacto e imágenes. Los trabajos más grandes se presupuestan por separado.',
  'faq8.q': '¿Cómo se realiza el pago?',
  'faq8.a': 'Se abona un 30 % al comenzar y el 70 % restante antes de publicar el sitio web. Las condiciones se detallan en el acuerdo del proyecto.',
  'faq9.q': '¿Firmamos un contrato?',
  'faq9.a': 'Sí. Antes de empezar, recibirás un documento PDF con el alcance, el precio, los plazos y las condiciones del proyecto para su revisión y aceptación.',
  'contact.form.privacy.prefix': 'Los datos del formulario se utilizan para responder a tu consulta. Consulta la',
  'contact.form.status.sending': 'Enviando tu consulta…',
  'contact.form.status.success': '¡Gracias por contarme tu proyecto! He recibido tu solicitud y me pondré en contacto contigo lo antes posible.',
  'contact.form.status.failed': 'No se pudo enviar tu consulta. Inténtalo de nuevo o escríbeme por los canales de arriba.',
  'contact.form.status.rateLimited': 'Se han hecho demasiados intentos desde esta conexión. Espera un momento y vuelve a intentarlo.',
  'contact.form.status.notReady': 'El formulario todavía no está configurado para recibir mensajes. Puedes escribirme por los canales de arriba.',
  'contact.form.status.validation': 'Revisa los campos obligatorios e inténtalo de nuevo.',
  'contact.form.validation.required': 'Completa este campo.',
  'contact.form.validation.email': 'Escribe una dirección de email válida.'
});

/* Capture the Spanish originals straight from the markup */
const ES = { ...ES_EXTRA };
document.querySelectorAll('[data-i18n]').forEach(el => {
  const k = el.dataset.i18n;
  if (!(k in ES)) ES[k] = el.innerHTML;
});
document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
  const k = el.dataset.i18nPlaceholder;
  if (!(k in ES)) ES[k] = el.getAttribute('placeholder') || '';
});
document.querySelectorAll('[data-i18n-aria]').forEach(el => {
  const k = el.dataset.i18nAria;
  if (!(k in ES)) ES[k] = el.getAttribute('aria-label');
});

let lang = 'es';
const t = key => (lang === 'en' ? EN[key] : ES[key]) ?? ES[key] ?? '';

/* =================================================================
   PROJECTS (fictional concepts, clearly labelled)
   ================================================================= */
const PROJECTS = {
  rest: {
    title: 'Casa Brisa',
    category: 'restaurant',
    cover: 'attached_assets/generated_images/casa-brisa-room.jpg'
  },
  barb: {
    title: 'Navaja',
    category: 'barbershop',
    cover: 'attached_assets/generated_images/navaja-barber.jpg'
  },
  hotel: {
    title: 'Casa Llum',
    category: 'hotel',
    cover: 'attached_assets/generated_images/casa-llum-architecture.jpg'
  }
};

const EXPERIENCE_COPY = {
  es: {
    concept: 'Concepto ficticio · Experiencia demostrativa',
    demo: 'Demostración: no se envían reservas reales.',
    explore: 'Explorar la web',
    book: 'Reservar',
    menu: 'Carta',
    story: 'Filosofía',
    visit: 'Visítanos',
    services: 'Servicios',
    team: 'Equipo',
    gallery: 'Galería',
    rooms: 'Habitaciones',
    amenities: 'La casa',
    experiences: 'Experiencias',
    demoTitle: 'Solo una demostración',
    demoSent: 'Solicitud de ejemplo completada. No se ha enviado ni guardado ninguna reserva.',
    select: 'Selecciona',
    date: 'Fecha',
    time: 'Hora',
    guests: 'Personas',
    name: 'Nombre',
    email: 'Email',
    send: 'Comprobar disponibilidad',
    sendBooking: 'Solicitar cita',
    checkin: 'Entrada',
    checkout: 'Salida',
    room: 'Habitación',
    details: 'Ver detalles',
    hide: 'Ocultar detalles',
    from: 'Desde',
    perNight: '/ noche · precio conceptual',
    perService: 'precio conceptual',
    opens: 'Horario conceptual',
    location: 'Ubicación conceptual',
    instagram: 'Un vistazo más de cerca',
    visitCta: 'Información de visita',
    note: 'Todos los nombres, precios, horarios y datos de este sitio son ficticios y forman parte de un concepto de diseño.',
    choose: 'Elegir habitación',
    selected: 'Seleccionada',
    kind: 'Concepto de diseño',
    phone: 'Sin teléfono real en esta demo',
    address: 'Ubicación por definir',
    opening: 'Mar–dom · 13:00–16:00 y 20:00–23:00',
    barberHours: 'Mar–sáb · 10:00–20:00',
    hotelHours: 'Recepción · 08:00–22:00',
    hotelAddress: 'Ubicación por definir',
    restaurantHero: 'Cocina de mercado,<br>hecha con tiempo.',
    restaurantIntro: 'Producto de temporada, brasas y una mesa bañada por la luz.',
    restaurantStory: 'Cocina honesta,<br>lugar para quedarse.',
    restaurantStoryText: 'Una carta breve que sigue el mercado. Pescado de lonja, arroces hechos al momento y verduras de pequeños productores. Este relato y sus platos son parte del concepto.',
    restaurantFeature: 'Del mercado<br>a la mesa.',
    restaurantFeatureText: 'Pescado de temporada, fuego lento y producto de pequeños productores.',
    menuTitle: 'La carta',
    menuIntro: 'Una selección de temporada. Precios orientativos de este concepto.',
    reserveTitle: 'Guarda sitio<br>en la mesa.',
    reserveIntro: 'Elige día, hora y comensales para probar el flujo de reserva.',
    galleryNote: 'La luz cambia, la mesa permanece.',
    barberHero: 'Precisión.<br>Sin prisa.',
    barberIntro: 'Barbería contemporánea, atención sin prisa y un corte pensado para ti.',
    barberStory: 'El detalle<br>está en el oficio.',
    barberStoryText: 'Una silla, buenas herramientas y tiempo para hacerlo bien. Navaja es una identidad ficticia creada para mostrar una experiencia de barbería directa y actual.',
    barberBookTitle: 'Tu próxima cita,<br>sin llamadas.',
    barberBookIntro: 'Elige un servicio y una hora para probar el flujo. Esta demo no confirma citas reales.',
    barberTeamTitle: 'Quienes están detrás',
    barberTeamIntro: 'Perfiles de equipo ilustrativos, no personas reales.',
    barberRole1: 'Barbero · corte y textura',
    barberRole2: 'Especialista · barba y acabado',
    hotelHero: 'Un lugar para<br>volver a la calma.',
    hotelIntro: 'Arquitectura serena, materiales naturales y un refugio pensado para desconectar.',
    hotelStory: 'La arquitectura<br>de bajar el ritmo.',
    hotelStoryText: 'Casa Llum imagina una pequeña casa de huéspedes entre piedra clara, sombra y luz. Cada estancia está pensada para dejar espacio a la calma.',
    hotelRoomTitle: 'Dormir despacio.',
    hotelRoomIntro: 'Dos maneras de habitar la casa. Tarifas ficticias por noche.',
    hotelBookingTitle: 'Empieza por<br>elegir las fechas.',
    hotelBookingIntro: 'Prueba el buscador de estancias. No consulta disponibilidad real.',
    hotelExperiencesTitle: 'Más allá de la habitación.',
    hotelExperiencesText: 'Desayuno de temporada, una tarde de lectura y paseos sin prisa.',
    hotelDiningTitle: 'Una mesa que forma parte de la estancia.',
    hotelDiningText: 'Una propuesta breve para empezar el día y alargar la sobremesa: producto de temporada, cocina sencilla y una carta que cambia con el mercado.',
    menuCategories: [
      { id:'starters', label:'Para empezar', items:[['Tomate de temporada, salazones y albahaca','14 €'],['Alcachofa a la brasa, almendra','16 €'],['Pan de masa madre y aceite de oliva','6 €']] },
      { id:'main', label:'Del fuego', items:[['Arroz del senyoret (mín. 2 personas)','24 €'],['Pescado de lonja a la brasa','s/m'],['Arroz de verduras de temporada','21 €']] },
      { id:'dessert', label:'Algo dulce', items:[['Tarta tibia de almendra','9 €'],['Fruta de temporada y hierbaluisa','8 €'],['Flan de la casa','7 €']] }
    ],
    servicesList: [['Corte a tijera','45 min','32 €'],['Corte clásico','35 min','27 €'],['Barba y toalla caliente','30 min','22 €'],['Corte + barba','60 min','44 €']],
    roomsList: [
      {id:'patio',name:'Habitación Patio',detail:'Una estancia luminosa que se abre al patio de olivos. Cama king, ducha de piedra y desayuno de temporada.',price:'210 €',image:'attached_assets/generated_images/casa-llum-room.jpg',alt:'Interior sereno de una habitación del concepto hotel Casa Llum'},
      {id:'mar',name:'Suite Llum',detail:'Una estancia amplia, cama baja y piezas artesanales en tonos de oliva y piedra.',price:'285 €',image:'attached_assets/generated_images/casa-llum-suite.jpg',alt:'Suite serena del concepto de hotel Casa Llum'}
    ]
  },
  en: {
    concept: 'Fictional concept · Demonstration',
    demo: 'Demo only: reservations are not sent.',
    explore: 'Explore website',
    book: 'Book',
    menu: 'Menu',
    story: 'Our approach',
    visit: 'Visit',
    services: 'Services',
    team: 'Team',
    gallery: 'Gallery',
    rooms: 'Rooms',
    amenities: 'The house',
    experiences: 'Experiences',
    demoTitle: 'Demonstration only',
    demoSent: 'Example request complete. No reservation was sent or stored.',
    select: 'Choose',
    date: 'Date',
    time: 'Time',
    guests: 'Guests',
    name: 'Name',
    email: 'Email',
    send: 'Check availability',
    sendBooking: 'Request an appointment',
    checkin: 'Check-in',
    checkout: 'Check-out',
    room: 'Room',
    details: 'View details',
    hide: 'Hide details',
    from: 'From',
    perNight: '/ night · concept price',
    perService: 'concept price',
    opens: 'Concept opening hours',
    location: 'Concept location',
    instagram: 'A closer look',
    visitCta: 'Visitor information',
    note: 'All names, prices, opening times and details on this website are fictional and part of a design concept.',
    choose: 'Choose room',
    selected: 'Selected',
    kind: 'Design concept',
    phone: 'No real phone number in this demo',
    address: 'Location to be determined',
    opening: 'Tue–Sun · 1–4 pm and 8–11 pm',
    barberHours: 'Tue–Sat · 10 am–8 pm',
    hotelHours: 'Reception · 8 am–10 pm',
    hotelAddress: 'Location to be determined',
    restaurantHero: 'Market-led cooking,<br>made with care.',
    restaurantIntro: 'Seasonal produce, open fire and a table in soft natural light.',
    restaurantStory: 'Honest cooking,<br>room to linger.',
    restaurantStoryText: 'A short menu shaped by the market. Fresh-caught fish, rice made to order and vegetables from small growers. This story and its dishes are part of the concept.',
    restaurantFeature: 'From the market<br>to the table.',
    restaurantFeatureText: 'Seasonal fish, slow fire and produce from small growers.',
    menuTitle: 'The menu',
    menuIntro: 'A seasonal selection. Concept prices for demonstration.',
    reserveTitle: 'Save your place<br>at the table.',
    reserveIntro: 'Choose a date, time and party size to try the booking flow.',
    galleryNote: 'The light changes; the table remains.',
    barberHero: 'Precision.<br>No rush.',
    barberIntro: 'Contemporary barbering, unhurried service and a cut made for you.',
    barberStory: 'The detail<br>is in the craft.',
    barberStoryText: 'One chair, good tools and time to do things properly. Navaja is a fictional identity showing a direct, contemporary barbershop experience.',
    barberBookTitle: 'Your next appointment,<br>without a phone call.',
    barberBookIntro: 'Choose a service and time to try the flow. This demo does not confirm real appointments.',
    barberTeamTitle: 'The people behind it',
    barberTeamIntro: 'Illustrative team profiles, not real people.',
    barberRole1: 'Barber · cut and texture',
    barberRole2: 'Specialist · beard and finish',
    hotelHero: 'A place to<br>find your quiet.',
    hotelIntro: 'Calm architecture, natural materials and a place designed to slow down.',
    hotelStory: 'Architecture<br>for slowing down.',
    hotelStoryText: 'Casa Llum imagines a small guesthouse of pale stone, shade and light. Each room is designed to give you space to unwind.',
    hotelRoomTitle: 'Sleep a little slower.',
    hotelRoomIntro: 'Two ways to stay in the house. Fictional rates per night.',
    hotelBookingTitle: 'Start with<br>your dates.',
    hotelBookingIntro: 'Try the stay finder. It does not check real availability.',
    hotelExperiencesTitle: 'Beyond the room.',
    hotelExperiencesText: 'A seasonal breakfast, an afternoon with a book and unhurried walks.',
    hotelDiningTitle: 'A table that is part of the stay.',
    hotelDiningText: 'A small menu for breakfast and leisurely lunches: seasonal produce, simple cooking and dishes shaped by the market.',
    menuCategories: [
      { id:'starters', label:'To begin', items:[['Seasonal tomato, cured fish and basil','€14'],['Charred artichoke, almond','€16'],['Sourdough and olive oil','€6']] },
      { id:'main', label:'From the fire', items:[['Senyoret rice (min. 2 people)','€24'],['Market fish from the grill','m.p.'],['Seasonal vegetable rice','€21']] },
      { id:'dessert', label:'Something sweet', items:[['Warm almond cake','€9'],['Seasonal fruit and lemon verbena','€8'],['House flan','€7']] }
    ],
    servicesList: [['Scissor cut','45 min','€32'],['Classic cut','35 min','€27'],['Beard & hot towel','30 min','€22'],['Cut + beard','60 min','€44']],
    roomsList: [
      {id:'patio',name:'Patio Room',detail:'A light-filled room opening onto an olive courtyard. King bed, stone shower and seasonal breakfast.',price:'€210',image:'attached_assets/generated_images/casa-llum-room.jpg',alt:'Quiet interior of a Casa Llum concept hotel room'},
      {id:'mar',name:'Llum Suite',detail:'A generous room, low bed and crafted details in olive and stone tones.',price:'€285',image:'attached_assets/generated_images/casa-llum-suite.jpg',alt:'Quiet suite in the Casa Llum hotel concept'}
    ]
  }
};

/* =================================================================
   HELPERS
   ================================================================= */
const $  = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const EMAIL_RE = /^[^\s@<>()[\]\\,;:"]+@[^\s@<>()[\]\\,;:"]+\.[a-z]{2,}$/i;
const validEmail = v => typeof v === 'string' && v.length <= 254 && EMAIL_RE.test(v.trim());
const cleanPhone = v => String(v || '').replace(/[^\d]/g, '');
const validPhone = v => /^\d{8,15}$/.test(cleanPhone(v));

let scrollLocks = 0;
function lockScroll()   { scrollLocks++; document.body.classList.add('locked'); }
function unlockScroll() { scrollLocks = Math.max(0, scrollLocks - 1); if (!scrollLocks) document.body.classList.remove('locked'); }

/* =================================================================
   NAV — scroll state & mobile drawer
   ================================================================= */
const nav    = $('#nav');
const burger = $('#burger');
const drawer = $('#drawer');

window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 24);
}, { passive: true });
nav.classList.toggle('scrolled', window.scrollY > 24);

function setDrawer(open) {
  const isOpen = drawer.classList.contains('open');
  if (open === isOpen) return;
  drawer.classList.toggle('open', open);
  nav.classList.toggle('menu-open', open);
  burger.setAttribute('aria-expanded', String(open));
  burger.setAttribute('aria-label', t(open ? 'aria.menuClose' : 'aria.menu'));
  open ? lockScroll() : unlockScroll();
}
burger.addEventListener('click', () => setDrawer(!drawer.classList.contains('open')));
$$('a', drawer).forEach(a => a.addEventListener('click', () => setDrawer(false)));
window.addEventListener('resize', () => { if (window.innerWidth > 900) setDrawer(false); }, { passive: true });

/* =================================================================
   REVEAL ON SCROLL
   ================================================================= */
const revealObs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in'); revealObs.unobserve(e.target); }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
$$('.reveal').forEach(el => revealObs.observe(el));

/* =================================================================
   HERO HEADLINE — word-by-word reveal (DOM-based, CSP-safe)
   ================================================================= */
const heroTitle = $('#heroTitle');
let heroShown = false;

function splitWords(root) {
  let i = 0;
  (function walk(node) {
    [...node.childNodes].forEach(child => {
      if (child.nodeType === Node.TEXT_NODE) {
        const frag = document.createDocumentFragment();
        child.textContent.split(/(\s+)/).forEach(part => {
          if (!part) return;
          if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(' ')); return; }
          const outer = document.createElement('span');
          const inner = document.createElement('span');
          outer.className = 'w';
          inner.textContent = part;
          inner.style.transitionDelay = `${i++ * 55}ms`;
          outer.appendChild(inner);
          frag.appendChild(outer);
        });
        child.replaceWith(frag);
      } else if (child.nodeType === Node.ELEMENT_NODE) {
        walk(child);
      }
    });
  })(root);
}

function showHero() {
  heroShown = true;
  requestAnimationFrame(() => requestAnimationFrame(() => heroTitle.classList.add('words-in')));
}

/* =================================================================
   CONTACT CHANNELS
   ================================================================= */
const ARROW = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9"/></svg>';

function contactLinks() {
  const out = [];
  if (validEmail(CONTACT.email)) {
    const email = CONTACT.email.trim();
    out.push({
      label: t('ch.email'),
      value: email,
      href: `mailto:${email}?subject=${encodeURIComponent(t('ch.subject'))}`,
      external: false
    });
  }
  if (validPhone(CONTACT.whatsapp)) {
    const digits = cleanPhone(CONTACT.whatsapp);
    out.push({
      label: t('ch.whatsapp'),
      value: `+${digits}`,
      href: `https://wa.me/${digits}?text=${encodeURIComponent(t('ch.waText'))}`,
      external: true
    });
  }
  return out;
}

function makeLink(c, className) {
  const a = document.createElement('a');
  a.href = c.href;
  a.className = className;
  if (c.external) { a.target = '_blank'; a.rel = 'noopener noreferrer'; }
  return a;
}

function renderContact() {
  const links = contactLinks();
  const list  = $('#channels');
  list.textContent = '';

  links.forEach(c => {
    const li = document.createElement('li');
    const a  = makeLink(c, 'channel');
    const l  = document.createElement('span'); l.className = 'channel__label'; l.textContent = c.label;
    const v  = document.createElement('span'); v.className = 'channel__value'; v.textContent = c.value;
    a.append(l, v);
    a.insertAdjacentHTML('beforeend', ARROW);
    li.appendChild(a);
    list.appendChild(li);
  });

  const fc = $('#footerChannels');
  fc.textContent = '';
  links.forEach(c => {
    const a = makeLink(c, '');
    a.textContent = c.value;
    fc.appendChild(a);
  });
  $('#footerContact').hidden = links.length === 0;

  const isPreview = /(\.replit\.dev|\.repl\.co|localhost|127\.0\.0\.1)$/.test(location.hostname);
  list.hidden = links.length === 0;
  $('#contactPending').hidden = links.length > 0;
  $('#ownerNote').hidden = links.length > 0 || !isPreview;

  /* Fill the email into the legal texts once it is configured */
  if (validEmail(CONTACT.email)) {
    $$('[data-fill="email"]').forEach(el => {
      const link = makeLink(links.find(c => !c.external), '');
      link.textContent = CONTACT.email.trim();
      el.replaceChildren(link);
      el.classList.remove('pending');
    });
  }
}

/* =================================================================
   LANGUAGE SWITCHING
   ================================================================= */
function applyLang(next, persist) {
  lang = next === 'en' ? 'en' : 'es';
  document.documentElement.lang = lang;

  $$('[data-i18n]').forEach(el => { el.innerHTML = t(el.dataset.i18n); });
  $$('[data-i18n-aria]').forEach(el => { el.setAttribute('aria-label', t(el.dataset.i18nAria)); });
  $$('[data-i18n-placeholder]').forEach(el => { el.setAttribute('placeholder', t(el.dataset.i18nPlaceholder)); });
  $$('#projectInquiry input, #projectInquiry select, #projectInquiry textarea').forEach(el => el.setCustomValidity(''));
  const inquiryStatus = $('#inquiryStatus');
  if (inquiryStatus?.dataset.statusKey) {
    inquiryStatus.textContent = t(inquiryStatus.dataset.statusKey);
  }
  burger.setAttribute('aria-label', t(drawer.classList.contains('open') ? 'aria.menuClose' : 'aria.menu'));

  document.title = t('meta.title');
  $('meta[name="description"]').content = t('meta.desc');
  $('meta[property="og:title"]').content = t('meta.title');
  $('meta[property="og:description"]').content = t('meta.desc');
  $('meta[property="og:locale"]').content = lang === 'en' ? 'en_GB' : 'es_ES';
  $('meta[property="og:locale:alternate"]').content = lang === 'en' ? 'es_ES' : 'en_GB';

  $$('[data-lang]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.lang === lang)));

  splitWords(heroTitle);
  if (heroShown) heroTitle.classList.add('words-in');

  renderContact();
  if (openKey) renderExperience(openKey);

  if (persist) { try { localStorage.setItem('lang', lang); } catch (_) { /* storage unavailable */ } }
}

document.addEventListener('click', e => {
  const button = e.target.closest('[data-lang]');
  if (button && button.dataset.lang !== lang) applyLang(button.dataset.lang, true);
});

/* FAQ accordion: native buttons provide keyboard activation and focus behavior. */
$('#faqList')?.addEventListener('click', e => {
  const button = e.target.closest('.faq__question');
  if (!button) return;
  const shouldOpen = button.getAttribute('aria-expanded') !== 'true';
  $$('.faq__question').forEach(item => {
    const open = item === button && shouldOpen;
    item.setAttribute('aria-expanded', String(open));
    item.closest('.faq__item').classList.toggle('is-open', open);
    const panel = document.getElementById(item.getAttribute('aria-controls'));
    panel.setAttribute('aria-hidden', String(!open));
    panel.toggleAttribute('inert', !open);
  });
});

/* Project enquiry form: the Worker validates and delivers submissions server-side. */
const projectInquiryForm = $('#projectInquiry');
if (projectInquiryForm) {
  const inquiryStatus = $('#inquiryStatus');
  const inquirySubmit = $('button[type="submit"]', projectInquiryForm);
  const setInquiryStatus = (key, state) => {
    inquiryStatus.dataset.statusKey = key;
    inquiryStatus.textContent = t(key);
    inquiryStatus.dataset.state = state;
  };

  projectInquiryForm.addEventListener('invalid', event => {
    const field = event.target;
    if (!field.validity?.valid) {
      field.setCustomValidity(t(field.validity.typeMismatch
        ? 'contact.form.validation.email'
        : 'contact.form.validation.required'));
    }
  }, true);
  const clearInquiryValidity = event => {
    if (event.target.matches('input, select, textarea')) event.target.setCustomValidity('');
  };
  projectInquiryForm.addEventListener('input', clearInquiryValidity);
  projectInquiryForm.addEventListener('change', clearInquiryValidity);

  projectInquiryForm.addEventListener('submit', async event => {
    event.preventDefault();
    if (projectInquiryForm.dataset.submitting === 'true') return;

    projectInquiryForm.dataset.submitting = 'true';
    projectInquiryForm.setAttribute('aria-busy', 'true');
    inquirySubmit.disabled = true;
    setInquiryStatus('contact.form.status.sending', 'sending');

    const formData = new FormData(projectInquiryForm);
    const payload = Object.fromEntries(formData.entries());
    payload.features = formData.getAll('features');
    payload.uiLanguage = lang;

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        credentials: 'same-origin',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      const result = await response.json().catch(() => null);
      if (!response.ok) {
        const key = response.status === 429
          ? 'contact.form.status.rateLimited'
          : response.status === 503
            ? 'contact.form.status.notReady'
            : response.status === 400 && result?.error === 'invalid_submission'
              ? 'contact.form.status.validation'
              : 'contact.form.status.failed';
        setInquiryStatus(key, 'error');
        return;
      }

      projectInquiryForm.reset();
      setInquiryStatus('contact.form.status.success', 'success');
    } catch (_) {
      setInquiryStatus('contact.form.status.failed', 'error');
    } finally {
      delete projectInquiryForm.dataset.submitting;
      projectInquiryForm.removeAttribute('aria-busy');
      inquirySubmit.disabled = false;
    }
  });
}

/* =================================================================
   PORTFOLIO SLIDER
   ================================================================= */
const stage   = $('.work__stage');
const track   = $('#track');
const slides  = $$('.slide', track);
const prevBtn = $('#prevBtn');
const nextBtn = $('#nextBtn');
const countEl = $('#workCount');
const barEl   = $('#workBar');
const total   = slides.length;
let current   = 0;

const pad = n => String(n).padStart(2, '0');

function slideStep() {
  const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
  return slides[0].getBoundingClientRect().width + gap;
}

function goTo(i) {
  current = Math.max(0, Math.min(i, total - 1));
  track.style.transform = `translateX(${-current * slideStep()}px)`;
  prevBtn.disabled = current === 0;
  nextBtn.disabled = current === total - 1;
  countEl.textContent = `${pad(current + 1)} / ${pad(total)}`;
  barEl.style.width = `${100 / total}%`;
  barEl.style.transform = `translateX(${current * 100}%)`;
}

prevBtn.addEventListener('click', () => goTo(current - 1));
nextBtn.addEventListener('click', () => goTo(current + 1));
window.addEventListener('resize', () => goTo(current), { passive: true });

/* Drag / swipe with pointer events */
let dragX = null, dragged = false;
stage.addEventListener('pointerdown', e => {
  if (e.pointerType === 'mouse' && e.button !== 0) return;
  dragX = e.clientX; dragged = false;
});
window.addEventListener('pointermove', e => {
  if (dragX === null) return;
  const dx = e.clientX - dragX;
  if (Math.abs(dx) > 8) stage.classList.add('dragging');
  if (Math.abs(dx) > 60) {
    dragged = true; dragX = null; stage.classList.remove('dragging');
    goTo(dx < 0 ? current + 1 : current - 1);
  }
});
window.addEventListener('pointerup', () => { dragX = null; stage.classList.remove('dragging'); });
window.addEventListener('pointercancel', () => { dragX = null; stage.classList.remove('dragging'); });

/* Gentle autoplay — only while visible, idle and motion is allowed */
let hovering = false, stageVisible = false;
stage.addEventListener('mouseenter', () => { hovering = true; });
stage.addEventListener('mouseleave', () => { hovering = false; });
stage.addEventListener('focusin',   () => { hovering = true; });
stage.addEventListener('focusout',  () => { hovering = false; });
new IntersectionObserver(([e]) => { stageVisible = e.isIntersecting; }, { threshold: 0.4 }).observe(stage);
if (!reducedMotion) {
  setInterval(() => {
    if (stageVisible && !hovering && !openKey && !document.hidden) goTo(current < total - 1 ? current + 1 : 0);
  }, 6000);
}

/* Keyboard arrows when the portfolio is on screen */
document.addEventListener('keydown', e => {
  if (openKey || $('dialog[open]') || !stageVisible) return;
  if (/^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement?.tagName)) return;
  if (e.key === 'ArrowRight') goTo(current + 1);
  if (e.key === 'ArrowLeft')  goTo(current - 1);
});

/* =================================================================
   INTERACTIVE CONCEPT WEBSITES
   ================================================================= */
const overlay  = $('#pmOverlay');
const pmClose  = $('#pmClose');
const experienceRoot = $('#experienceRoot');
let openKey    = null;
let lastFocus  = null;

function expHeader(key, nav) {
  const project = PROJECTS[key];
  const copy = EXPERIENCE_COPY[lang];
  return `
    <header class="exp-nav exp-nav--${project.category}">
      <a href="#exp-top" class="exp-brand" data-exp-link>${project.title}<span>.</span></a>
      <nav aria-label="${lang === 'es' ? 'Navegación del concepto' : 'Concept navigation'}">
        ${nav.map(item => `<a href="#${item[0]}" data-exp-link>${item[1]}</a>`).join('')}
      </nav>
      <div class="exp-tools">
        <span class="exp-demo-tag">${lang === 'es' ? 'Concepto' : 'Concept'}</span>
        <div class="lang exp-lang" role="group" aria-label="Idioma / Language">
          <button type="button" data-lang="es" aria-pressed="${lang === 'es'}">ES</button><span aria-hidden="true">/</span><button type="button" data-lang="en" aria-pressed="${lang === 'en'}">EN</button>
        </div>
      </div>
    </header>`;
}

function expFooter(key, copy) {
  return `<footer class="exp-footer exp-footer--${PROJECTS[key].category}">
    <a href="#exp-top" class="exp-footer__brand" data-exp-link>${PROJECTS[key].title}<span>.</span></a>
    <p>${copy.note} ${lang === 'es' ? 'Imágenes generadas con IA. Las vistas sociales son ilustrativas, sin conexión a cuentas reales.' : 'AI-generated imagery. Social previews are illustrative and not connected to real accounts.'}</p><span>${copy.concept}</span>
  </footer>`;
}

function renderRestaurant(copy) {
  const categories = copy.menuCategories;
  const first = categories[0];
  const menuMarkup = first.items.map(([dish, price]) => `<li><span>${dish}</span><b>${price}</b></li>`).join('');
  const categoryButtons = categories.map((cat, i) => `<button type="button" class="exp-tab" data-menu-category="${cat.id}" aria-pressed="${i === 0}">${cat.label}</button>`).join('');
  return `
    <div class="experience experience--restaurant" id="exp-top">
      ${expHeader('rest', [['exp-menu',copy.menu],['exp-story',copy.story],['exp-visit',copy.visit],['exp-booking',copy.book]])}
      <main>
        <section class="exp-hero exp-hero--restaurant">
          <img class="exp-hero__image" src="${PROJECTS.rest.cover}" alt="${lang === 'es' ? 'Interior de un restaurante ficticio' : 'Interior of a fictional restaurant'}" fetchpriority="high" />
          <div class="exp-hero__wash"></div>
          <div class="exp-hero__content"><p class="exp-eyebrow">${copy.concept}</p><h1 id="experienceTitle">${copy.restaurantHero}</h1><p>${copy.restaurantIntro}</p><a class="exp-button exp-button--light" href="#exp-booking" data-exp-link>${copy.book}<span aria-hidden="true">↗</span></a></div>
          <span class="exp-hero__index">01 / 03</span>
        </section>
        <section class="exp-section exp-menu" id="exp-menu">
          <div class="exp-section__head"><p class="exp-eyebrow">01 — ${copy.menu}</p><div><h2>${copy.menuTitle}</h2><p>${copy.menuIntro}</p></div></div>
          <div class="exp-tabs" role="group" aria-label="${copy.menu}">${categoryButtons}</div>
          <ul class="exp-menu-list" id="expMenuList">${menuMarkup}</ul>
        </section>
        <section class="exp-feature">
          <div class="exp-feature__text"><p class="exp-eyebrow">DEL MERCADO · DE TEMPORADA</p><h2>${copy.restaurantFeature}</h2><p>${copy.restaurantFeatureText}</p><a class="exp-text-link" href="#exp-booking" data-exp-link>${copy.book} <span aria-hidden="true">↗</span></a></div>
          <img src="attached_assets/generated_images/casa-brisa-dish.jpg" alt="${lang === 'es' ? 'Pescado a la brasa con verduras de temporada' : 'Grilled fish with seasonal vegetables'}" loading="lazy" />
        </section>
        <section class="exp-story exp-story--restaurant" id="exp-story">
          <img src="attached_assets/generated_images/casa-brisa-room.jpg" alt="${lang === 'es' ? 'Mesa preparada en el comedor del concepto Casa Brisa' : 'Set table in the Casa Brisa concept dining room'}" loading="lazy" />
          <div><p class="exp-eyebrow">02 — ${copy.story}</p><h2>${copy.restaurantStory}</h2><p>${copy.restaurantStoryText}</p></div>
        </section>
        <section class="exp-booking exp-booking--restaurant" id="exp-booking">
          <div><p class="exp-eyebrow">03 — ${copy.book}</p><h2>${copy.reserveTitle}</h2><p>${copy.reserveIntro}</p><p class="exp-demo-note">${copy.demo}</p></div>
          <form class="exp-form" data-booking="restaurant">
            <label>${copy.date}<input type="date" name="date" required data-min-today /></label>
            <label>${copy.time}<select name="time" required><option value="">${copy.select}</option><option>13:30</option><option>14:30</option><option>20:00</option><option>21:00</option></select></label>
            <label>${copy.guests}<select name="guests" required><option value="">${copy.select}</option>${[1,2,3,4,5,6].map(n => `<option value="${n}">${n}</option>`).join('')}</select></label>
            <button class="exp-button exp-button--dark" type="submit">${copy.send}<span aria-hidden="true">↗</span></button>
            <p class="exp-form-status" role="status" aria-live="polite"></p>
          </form>
        </section>
        <section class="exp-visit exp-visit--restaurant" id="exp-visit">
          <div><p class="exp-eyebrow">04 — ${copy.visit}</p><h2>${copy.galleryNote}</h2></div>
          <div class="exp-visit__details"><p><b>${copy.location}</b><br>${copy.address}</p><p><b>${copy.opens}</b><br>${copy.opening}</p><p><b>${lang === 'es' ? 'Contacto' : 'Contact'}</b><br>${copy.phone}</p></div>
          <div class="exp-social"><p class="exp-eyebrow">INSTAGRAM · ${lang === 'es' ? 'VISTA DE CONCEPTO' : 'CONCEPT PREVIEW'}</p><p>${copy.instagram}</p><div><img src="attached_assets/generated_images/casa-brisa-dish.jpg" alt="" loading="lazy" /><img src="attached_assets/generated_images/casa-brisa-room.jpg" alt="" loading="lazy" /><img src="attached_assets/generated_images/casa-brisa-dish.jpg" alt="" loading="lazy" /></div></div>
        </section>
      </main>
      ${expFooter('rest',copy)}
    </div>`;
}

function renderBarbershop(copy) {
  const serviceRows = copy.servicesList.map(([name, duration, price], i) => `<li><span class="exp-service__num">0${i + 1}</span><span class="exp-service__name">${name}<small>${duration}</small></span><b>${price}</b></li>`).join('');
  return `
    <div class="experience experience--barbershop" id="exp-top">
      ${expHeader('barb', [['exp-services',copy.services],['exp-team',copy.team],['exp-gallery',copy.gallery],['exp-booking',copy.book]])}
      <main>
        <section class="exp-hero exp-hero--barber">
          <img class="exp-hero__image" src="${PROJECTS.barb.cover}" alt="${lang === 'es' ? 'Barbero trabajando en un corte en el concepto Navaja' : 'Barber working on a haircut in the Navaja concept'}" fetchpriority="high" />
          <div class="exp-hero__wash"></div>
          <div class="exp-hero__content"><p class="exp-eyebrow">${copy.concept}</p><h1 id="experienceTitle">${copy.barberHero}</h1><p>${copy.barberIntro}</p><a class="exp-button exp-button--light" href="#exp-booking" data-exp-link>${copy.book}<span aria-hidden="true">↗</span></a></div>
          <span class="exp-hero__index">Nº 01 · NAVAJA</span>
        </section>
        <section class="exp-section exp-services" id="exp-services">
          <div class="exp-section__head"><p class="exp-eyebrow">01 — ${copy.services}</p><div><h2>${lang === 'es' ? 'Un buen corte empieza escuchando.' : 'A good cut starts by listening.'}</h2><p>${lang === 'es' ? 'Servicios y tarifas ficticias para este concepto.' : 'Fictional services and prices for this concept.'}</p></div></div>
          <ul class="exp-service-list">${serviceRows}</ul>
        </section>
        <section class="exp-story exp-story--barber" id="exp-team">
          <div><p class="exp-eyebrow">02 — ${copy.team}</p><h2>${copy.barberStory}</h2><p>${copy.barberStoryText}</p><p class="exp-demo-note">${copy.barberTeamIntro}</p></div>
          <div class="exp-barber-team">
            <h3>${copy.barberTeamTitle}</h3>
            <div class="exp-barber-team__grid">
              <article class="exp-barber-card"><img src="attached_assets/generated_images/navaja-barber.jpg" alt="${lang === 'es' ? 'Barbero trabajando, perfil ilustrativo del concepto Navaja' : 'Barber at work, an illustrative profile for the Navaja concept'}" loading="lazy" /><div><span>01</span><b>${copy.barberRole1}</b></div></article>
              <article class="exp-barber-card"><img src="attached_assets/generated_images/navaja-detail.jpg" alt="${lang === 'es' ? 'Detalle de un corte, perfil ilustrativo del concepto Navaja' : 'Haircut detail, an illustrative profile for the Navaja concept'}" loading="lazy" /><div><span>02</span><b>${copy.barberRole2}</b></div></article>
            </div>
          </div>
        </section>
        <section class="exp-gallery exp-gallery--barber" id="exp-gallery">
          <div class="exp-gallery__head"><p class="exp-eyebrow">03 — ${copy.gallery}</p><h2>${lang === 'es' ? 'Un espacio hecho para el oficio.' : 'A space made for the craft.'}</h2></div>
          <div class="exp-gallery__grid"><img src="attached_assets/generated_images/navaja-barber.jpg" alt="${lang === 'es' ? 'Sesión de barbería del concepto Navaja' : 'Barber session in the Navaja concept'}" loading="lazy" /><img src="attached_assets/generated_images/navaja-detail.jpg" alt="${lang === 'es' ? 'Detalle de tijeras y corte' : 'Scissors and haircut detail'}" loading="lazy" /></div>
        </section>
        <section class="exp-booking exp-booking--barber" id="exp-booking">
          <div><p class="exp-eyebrow">04 — ${copy.book}</p><h2>${copy.barberBookTitle}</h2><p>${copy.barberBookIntro}</p><p class="exp-demo-note">${copy.demo}</p></div>
          <form class="exp-form" data-booking="barber">
            <label>${lang === 'es' ? 'Servicio' : 'Service'}<select name="service" required><option value="">${copy.select}</option>${copy.servicesList.map(([name,,price]) => `<option value="${name}">${name} — ${price}</option>`).join('')}</select></label>
            <label>${copy.date}<input type="date" name="date" required data-min-today /></label>
            <label>${copy.time}<select name="time" required><option value="">${copy.select}</option><option>10:00</option><option>11:30</option><option>14:00</option><option>16:30</option><option>18:00</option></select></label>
            <button class="exp-button exp-button--brass" type="submit">${copy.sendBooking}<span aria-hidden="true">↗</span></button>
            <p class="exp-form-status" role="status" aria-live="polite"></p>
          </form>
        </section>
        <section class="exp-visit exp-visit--barber" id="exp-visit">
          <div><p class="exp-eyebrow">05 — ${copy.visit}</p><h2>${lang === 'es' ? 'El barrio también forma parte del corte.' : 'The neighbourhood is part of the cut.'}</h2></div>
          <div class="exp-visit__details"><p><b>${copy.location}</b><br>${copy.address}</p><p><b>${copy.opens}</b><br>${copy.barberHours}</p><p><b>${lang === 'es' ? 'Redes' : 'Social'}</b><br>${lang === 'es' ? 'Galería de concepto, sin cuenta real' : 'Concept gallery, no real account'}</p></div>
        </section>
      </main>
      ${expFooter('barb',copy)}
    </div>`;
}

function renderHotel(copy) {
  const rooms = copy.roomsList.map((room, i) => `
    <article class="exp-room">
      <img src="${room.image}" alt="${room.alt}" loading="lazy" />
      <div class="exp-room__info"><p class="exp-eyebrow">0${i + 1} · ${copy.rooms}</p><h3>${room.name}</h3><p>${copy.from} <b>${room.price}</b> ${copy.perNight}</p>
        <button class="exp-room__details" type="button" data-room-details="${room.id}" aria-expanded="false">${copy.details}<span aria-hidden="true">+</span></button>
        <p class="exp-room__description" id="room-detail-${room.id}" hidden>${room.detail}</p>
        <button class="exp-text-link" type="button" data-room-choose="${room.id}">${copy.choose} <span aria-hidden="true">↗</span></button>
      </div>
    </article>`).join('');
  const amenities = lang === 'es'
    ? ['Desayuno de temporada','Patio de olivos','Rincón de lectura','Bicicletas para huéspedes']
    : ['Seasonal breakfast','Olive courtyard','Reading nook','Guest bicycles'];
  return `
    <div class="experience experience--hotel" id="exp-top">
      ${expHeader('hotel', [['exp-rooms',copy.rooms],['exp-house',copy.amenities],['exp-gallery',copy.gallery],['exp-booking',copy.book]])}
      <main>
        <section class="exp-hero exp-hero--hotel">
          <img class="exp-hero__image" src="${PROJECTS.hotel.cover}" alt="${lang === 'es' ? 'Patio de piedra y olivo en el concepto Casa Llum' : 'Stone courtyard and olive tree in the Casa Llum concept'}" fetchpriority="high" />
          <div class="exp-hero__wash"></div>
          <div class="exp-hero__content"><p class="exp-eyebrow">${copy.concept}</p><h1 id="experienceTitle">${copy.hotelHero}</h1><p>${copy.hotelIntro}</p><a class="exp-button exp-button--light" href="#exp-booking" data-exp-link>${copy.book}<span aria-hidden="true">↗</span></a></div>
          <span class="exp-hero__index">CASA LLUM · 03</span>
        </section>
        <section class="exp-stay-search" id="exp-booking">
          <div><p class="exp-eyebrow">01 — ${copy.book}</p><h2>${copy.hotelBookingTitle}</h2><p>${copy.hotelBookingIntro}</p></div>
          <form class="exp-form exp-form--hotel" data-booking="hotel">
            <label>${copy.checkin}<input type="date" name="checkin" required data-min-today /></label>
            <label>${copy.checkout}<input type="date" name="checkout" required data-min-today /></label>
            <label>${copy.guests}<select name="guests" required><option value="">${copy.select}</option>${[1,2,3,4].map(n => `<option value="${n}">${n}</option>`).join('')}</select></label>
            <label>${copy.room}<select name="room" id="hotelRoom" required><option value="">${copy.select}</option>${copy.roomsList.map(r => `<option value="${r.id}">${r.name}</option>`).join('')}</select></label>
            <button class="exp-button exp-button--dark" type="submit">${copy.send}<span aria-hidden="true">↗</span></button>
            <p class="exp-form-status" role="status" aria-live="polite"></p>
          </form>
        </section>
        <section class="exp-section exp-rooms" id="exp-rooms">
          <div class="exp-section__head"><p class="exp-eyebrow">02 — ${copy.rooms}</p><div><h2>${copy.hotelRoomTitle}</h2><p>${copy.hotelRoomIntro}</p></div></div>
          <div class="exp-room-grid">${rooms}</div>
        </section>
        <section class="exp-story exp-story--hotel" id="exp-house">
          <div><p class="exp-eyebrow">03 — ${copy.amenities}</p><h2>${copy.hotelStory}</h2><p>${copy.hotelStoryText}</p><ul class="exp-amenities">${amenities.map(item => `<li>${item}</li>`).join('')}</ul></div>
          <img src="attached_assets/generated_images/casa-llum-room.jpg" alt="${lang === 'es' ? 'Habitación clara del concepto hotel Casa Llum' : 'Bright room in the Casa Llum hotel concept'}" loading="lazy" />
        </section>
        <section class="exp-hotel-dining">
          <img src="attached_assets/generated_images/casa-llum-dining.jpg" alt="${lang === 'es' ? 'Mesa de desayuno en el comedor del concepto Casa Llum' : 'Breakfast table in the Casa Llum concept dining room'}" loading="lazy" />
          <div><p class="exp-eyebrow">04 — ${lang === 'es' ? 'Restaurante' : 'Restaurant'}</p><h2>${copy.hotelDiningTitle}</h2><p>${copy.hotelDiningText}</p><a class="exp-text-link" href="#exp-booking" data-exp-link>${copy.book} <span aria-hidden="true">↗</span></a></div>
        </section>
        <section class="exp-hotel-experience">
          <p class="exp-eyebrow">05 — ${copy.experiences}</p><h2>${copy.hotelExperiencesTitle}</h2><p>${copy.hotelExperiencesText}</p><a class="exp-text-link" href="#exp-visit" data-exp-link>${copy.visitCta} <span aria-hidden="true">↗</span></a>
        </section>
        <section class="exp-hotel-gallery" id="exp-gallery">
          <div class="exp-hotel-gallery__heading"><p class="exp-eyebrow">06 — ${copy.gallery}</p><h2>${copy.instagram}</h2><div class="exp-gallery-controls"><button type="button" data-gallery-step="-1" aria-label="${lang === 'es' ? 'Foto anterior' : 'Previous photo'}">←</button><button type="button" data-gallery-step="1" aria-label="${lang === 'es' ? 'Foto siguiente' : 'Next photo'}">→</button></div></div>
          <figure class="exp-gallery-feature"><img data-hotel-gallery src="attached_assets/generated_images/casa-llum-architecture.jpg" alt="${lang === 'es' ? 'Arquitectura de piedra clara del hotel conceptual' : 'Pale stone architecture of the concept hotel'}" loading="lazy" /><figcaption data-hotel-caption>${lang === 'es' ? 'La casa · 01 / 02' : 'The house · 01 / 02'}</figcaption></figure>
        </section>
        <section class="exp-visit exp-visit--hotel" id="exp-visit">
          <div><p class="exp-eyebrow">07 — ${copy.visit}</p><h2>${lang === 'es' ? 'A otro ritmo.' : 'At another pace.'}</h2></div>
          <div class="exp-visit__details"><p><b>${copy.location}</b><br>${copy.hotelAddress}</p><p><b>${copy.opens}</b><br>${copy.hotelHours}</p><p><b>${lang === 'es' ? 'Contacto' : 'Contact'}</b><br>${copy.phone}</p></div>
        </section>
      </main>
      ${expFooter('hotel',copy)}
    </div>`;
}

function renderExperience(key) {
  if (!key || !PROJECTS[key]) return;
  const copy = EXPERIENCE_COPY[lang];
  const renderers = { rest: renderRestaurant, barb: renderBarbershop, hotel: renderHotel };
  experienceRoot.innerHTML = renderers[key](copy);
  $('#pm').setAttribute('aria-label', `${PROJECTS[key].title} · ${copy.kind}`);
  experienceRoot.querySelectorAll('[data-min-today]').forEach(input => {
    const today = new Date();
    const localDate = new Date(today.getTime() - today.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
    input.min = localDate;
  });
}

function openModal(key) {
  if (!PROJECTS[key]) return;
  lastFocus = document.activeElement;
  openKey = key;
  renderExperience(key);
  $('#pm').scrollTop = 0;
  overlay.classList.add('open');
  overlay.setAttribute('aria-hidden', 'false');
  lockScroll();
  setTimeout(() => pmClose.focus(), 50);
}

function closeModal() {
  if (!openKey) return;
  openKey = null;
  overlay.classList.remove('open');
  overlay.setAttribute('aria-hidden', 'true');
  unlockScroll();
  if (lastFocus && document.contains(lastFocus)) lastFocus.focus({ preventScroll: true });
}

pmClose.addEventListener('click', closeModal);
overlay.addEventListener('click', e => { if (e.target === overlay) closeModal(); });

document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && drawer.classList.contains('open')) { setDrawer(false); burger.focus(); return; }
  if (!openKey) return;
  if (e.key === 'Escape') { closeModal(); return; }
  if (e.key === 'Tab') {
    const f = $$('button:not(:disabled), a[href], input:not(:disabled), select:not(:disabled)', $('#pm')).filter(el => el.offsetParent !== null);
    const first = f[0], last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }
});

experienceRoot.addEventListener('click', e => {
  const link = e.target.closest('[data-exp-link]');
  if (link) {
    const target = link.getAttribute('href');
    if (target && target.startsWith('#')) {
      e.preventDefault();
      experienceRoot.querySelector(target)?.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'start' });
    }
    return;
  }

  const contactLink = e.target.closest('[data-exp-contact]');
  if (contactLink) {
    closeModal();
    $('#contacto').scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' });
    return;
  }

  const category = e.target.closest('[data-menu-category]');
  if (category) {
    const section = EXPERIENCE_COPY[lang].menuCategories.find(item => item.id === category.dataset.menuCategory);
    if (!section) return;
    experienceRoot.querySelectorAll('[data-menu-category]').forEach(button => button.setAttribute('aria-pressed', String(button === category)));
    $('#expMenuList', experienceRoot).innerHTML = section.items.map(([dish, price]) => `<li><span>${dish}</span><b>${price}</b></li>`).join('');
    return;
  }

  const detailsButton = e.target.closest('[data-room-details]');
  if (detailsButton) {
    const detail = $(`#room-detail-${detailsButton.dataset.roomDetails}`, experienceRoot);
    const expanded = detailsButton.getAttribute('aria-expanded') !== 'true';
    detailsButton.setAttribute('aria-expanded', String(expanded));
    detailsButton.querySelector('span').textContent = expanded ? '−' : '+';
    detail.hidden = !expanded;
    detailsButton.firstChild.textContent = expanded ? EXPERIENCE_COPY[lang].hide : EXPERIENCE_COPY[lang].details;
    return;
  }

  const chooseButton = e.target.closest('[data-room-choose]');
  if (chooseButton) {
    const roomSelect = $('#hotelRoom', experienceRoot);
    roomSelect.value = chooseButton.dataset.roomChoose;
    experienceRoot.querySelector('#exp-booking').scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'center' });
    roomSelect.focus({ preventScroll: true });
    return;
  }

  const galleryButton = e.target.closest('[data-gallery-step]');
  if (galleryButton) {
    const images = [
      ['attached_assets/generated_images/casa-llum-architecture.jpg', lang === 'es' ? 'La casa · 01 / 02' : 'The house · 01 / 02', lang === 'es' ? 'Arquitectura de piedra clara del hotel conceptual' : 'Pale stone architecture of the concept hotel'],
      ['attached_assets/generated_images/casa-llum-room.jpg', lang === 'es' ? 'La habitación · 02 / 02' : 'The room · 02 / 02', lang === 'es' ? 'Habitación serena del concepto Casa Llum' : 'Quiet room in the Casa Llum concept']
    ];
    const image = $('[data-hotel-gallery]', experienceRoot);
    const current = images.findIndex(item => item[0] === image.getAttribute('src'));
    const next = (current + Number(galleryButton.dataset.galleryStep) + images.length) % images.length;
    image.src = images[next][0];
    image.alt = images[next][2];
    $('[data-hotel-caption]', experienceRoot).textContent = images[next][1];
  }
});

experienceRoot.addEventListener('change', e => {
  if (e.target.name === 'checkin') {
    const checkout = experienceRoot.querySelector('[name="checkout"]');
    checkout.min = e.target.value || e.target.min;
    if (checkout.value && checkout.value <= e.target.value) checkout.value = '';
  }
});

experienceRoot.addEventListener('submit', e => {
  const form = e.target.closest('[data-booking]');
  if (!form) return;
  e.preventDefault();
  const copy = EXPERIENCE_COPY[lang];
  if (form.dataset.booking === 'hotel') {
    const checkin = form.elements.checkin.value;
    const checkout = form.elements.checkout.value;
    if (checkout <= checkin) {
      form.elements.checkout.setCustomValidity(lang === 'es' ? 'La fecha de salida debe ser posterior a la entrada.' : 'Check-out must be after check-in.');
      form.elements.checkout.reportValidity();
      form.elements.checkout.addEventListener('change', () => form.elements.checkout.setCustomValidity(''), { once: true });
      return;
    }
  }
  form.querySelector('.exp-form-status').textContent = `${copy.demoTitle}. ${copy.demoSent}`;
});

slides.forEach(slide => {
  const key = slide.dataset.project;
  $('.slide__trigger', slide).addEventListener('click', () => { if (!dragged) openModal(key); dragged = false; });
  $('.slide__open', slide).addEventListener('click', () => openModal(key));
});

/* =================================================================
   LEGAL DIALOGS
   ================================================================= */
$$('[data-dialog]').forEach(btn => {
  const dlg = document.getElementById(btn.dataset.dialog);
  if (!dlg || typeof dlg.showModal !== 'function') return;
  btn.addEventListener('click', () => { dlg.showModal(); lockScroll(); });
});
$$('dialog.legal').forEach(dlg => {
  dlg.addEventListener('close', unlockScroll);
  dlg.addEventListener('click', e => {
    if (e.target.closest('[data-close]') || e.target === dlg) dlg.close();
  });
});

/* =================================================================
   MOBILE CTA BAR — visible after the hero, hidden at contact
   ================================================================= */
const sticky = $('#stickyCta');
const seen = { hero: true, contact: false, footer: false };
const syncSticky = () => sticky.classList.toggle('show', !seen.hero && !seen.contact && !seen.footer);
[['hero', '.hero__actions'], ['contact', '#contacto'], ['footer', '.footer']].forEach(([k, sel]) => {
  new IntersectionObserver(([e]) => { seen[k] = e.isIntersecting; syncSticky(); }).observe($(sel));
});

/* =================================================================
   INIT
   ================================================================= */
$('#year').textContent = new Date().getFullYear();

let saved = null;
try { saved = localStorage.getItem('lang'); } catch (_) { /* storage unavailable */ }
applyLang(saved === 'en' ? 'en' : 'es', false);
goTo(0);
showHero();
