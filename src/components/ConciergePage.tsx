import React from 'react';
import { ArrowRight, Check, Download } from 'lucide-react';
import { useLanguage } from '../lib/i18n';
import { submitLead, preloadRecaptchaEnterprise } from '../lib/leadApi';
import { validateQuoteForm, QUOTE_FORM_FIELDS, type QuoteFormErrors } from '../lib/formValidation';
import '../styles/home.css';
import '../styles/concierge.css';

const COMMISSION = '10%';

const copy = {
  en: {
    tagline: 'Private Chef',
    back: 'Back to home',
    eyebrow: 'Partner program · Villa concierges & property managers',
    title: 'A private chef your guests',
    titleAccent: 'will thank you for.',
    lead: 'Recommend Chef Franko Salgado to your guests in Punta Mita, Puerto Vallarta and Nuevo Nayarit. We handle everything at the villa, and you earn a commission on every confirmed event.',
    ctaRefer: 'Refer a guest',
    ctaPdf: 'Download one-pager (PDF)',
    pdf: '/concierge/chef-franko-salgado-concierge-en.pdf',
    stats: [
      ['From US$500', 'per event · dinner for two US$320'],
      [COMMISSION, 'commission per confirmed event'],
      ['All-inclusive', 'menu, shopping, service, cleanup'],
    ],
    whyEyebrow: 'Why concierges recommend us',
    whyTitle: 'One recommendation, zero headaches.',
    why: [
      ['Your reputation, protected', 'Fine-dining technique, discreet service and a spotless kitchen at the end of the night. Your guests remember the evening, not the logistics.'],
      ['Clear pricing, no surprises', 'Every guest receives a written proposal before booking. Experiences start at US$500 per event (Romantic Dinner for Two: US$320), with ingredients and service included.'],
      ['Bilingual, end to end', 'We coordinate menus, allergies and timing directly with your guests in English or Spanish, so you do not have to.'],
      ['Diets and allergies handled', 'Gluten-free, vegetarian, vegan, shellfish or nut allergies and children’s menus are designed in from the start.'],
    ],
    expEyebrow: 'What your guests can book',
    exp: [
      ['Private Mexican Tasting Dinner', 'Five courses of contemporary Mexican cuisine, served course by course.'],
      ['Pacific Seafood Tasting', 'The catch of the day from Banderas Bay as a tasting menu.'],
      ['Villa Brunch by Franko', 'A signature brunch served on the terrace, unhurried.'],
    ],
    howEyebrow: 'How it works',
    howTitle: 'Three steps. We do the rest.',
    how: [
      ['Send the guest', 'Use the form below or WhatsApp with the date, group size and villa.'],
      ['We take it from there', 'Chef Franko contacts your guest with a personalized proposal and confirms the booking.'],
      ['You get paid', `After the event, you receive ${COMMISSION} of the event total by bank transfer.`],
    ],
    formEyebrow: 'Refer a guest',
    formTitle: 'Send us your guest’s details.',
    formNote: 'Your name is attached to the request so your commission is tracked automatically.',
    fields: {
      conciergeName: 'Your name',
      company: 'Company / villa',
      email: 'Your email',
      phone: 'Your WhatsApp',
      guestName: 'Guest name (optional)',
      date: 'Event date',
      guests: 'Number of guests',
      notes: 'Occasion, villa location or dietary notes (optional)',
    },
    submit: 'Send referral',
    sending: 'Sending…',
    successTitle: 'Referral received. Thank you.',
    successCopy: 'Chef Franko will contact your guest shortly and keep you informed about the booking.',
    another: 'Refer another guest',
    errors: {
      required: 'This field is required.',
      emailInvalid: 'Enter a valid email address.',
      datePast: 'Choose a future date.',
      guestsRange: 'Enter between 1 and 100 guests.',
    },
    genericError: 'We could not send the referral. Your details are kept; please try again or use WhatsApp.',
    waText: 'Hello Chef Franko, I am a concierge and I would like to refer a guest.',
    waLabel: 'Refer by WhatsApp',
    footer: 'Partner program terms are confirmed in writing with each partner.',
  },
  es: {
    tagline: 'Chef Privado',
    back: 'Volver al inicio',
    eyebrow: 'Programa de socios · Concierges y administradores de villas',
    title: 'Un chef privado que tus huéspedes',
    titleAccent: 'te van a agradecer.',
    lead: 'Recomienda al Chef Franko Salgado a tus huéspedes en Punta Mita, Puerto Vallarta y Nuevo Nayarit. Nosotros nos encargamos de todo en la villa y tú recibes una comisión por cada evento confirmado.',
    ctaRefer: 'Referir a un huésped',
    ctaPdf: 'Descargar presentación (PDF)',
    pdf: '/concierge/chef-franko-salgado-concierge-es.pdf',
    stats: [
      ['Desde US$500', 'por evento · cena para dos US$320'],
      [COMMISSION, 'de comisión por evento confirmado'],
      ['Todo incluido', 'menú, compras, servicio y limpieza'],
    ],
    whyEyebrow: 'Por qué nos recomiendan',
    whyTitle: 'Una recomendación, cero dolores de cabeza.',
    why: [
      ['Tu reputación, protegida', 'Técnica de alta cocina, servicio discreto y la cocina impecable al terminar. Tus huéspedes recuerdan la noche, no la logística.'],
      ['Precios claros, sin sorpresas', 'Cada huésped recibe una propuesta por escrito antes de reservar. Las experiencias parten desde US$500 por evento (Cena Romántica para Dos: US$320), con ingredientes y servicio incluidos.'],
      ['Bilingüe de principio a fin', 'Coordinamos menú, alergias y horarios directamente con tus huéspedes en inglés o español, para que tú no tengas que hacerlo.'],
      ['Dietas y alergias resueltas', 'Sin gluten, vegetariano, vegano, alergias a mariscos o nueces y menús para niños se diseñan desde el inicio.'],
    ],
    expEyebrow: 'Lo que tus huéspedes pueden reservar',
    exp: [
      ['Private Mexican Tasting Dinner', 'Cinco tiempos de cocina mexicana contemporánea, servidos tiempo por tiempo.'],
      ['Pacific Seafood Tasting', 'La pesca del día de la bahía de Banderas en un menú degustación.'],
      ['Villa Brunch by Franko', 'Brunch de autor servido en la terraza, sin prisas.'],
    ],
    howEyebrow: 'Cómo funciona',
    howTitle: 'Tres pasos. Nosotros hacemos el resto.',
    how: [
      ['Envía al huésped', 'Usa el formulario o WhatsApp con la fecha, el número de invitados y la villa.'],
      ['Nosotros nos encargamos', 'El Chef Franko contacta a tu huésped con una propuesta personalizada y confirma la reserva.'],
      ['Recibes tu comisión', `Después del evento recibes el ${COMMISSION} del total del evento por transferencia.`],
    ],
    formEyebrow: 'Referir a un huésped',
    formTitle: 'Envíanos los datos de tu huésped.',
    formNote: 'Tu nombre queda registrado en la solicitud para que tu comisión se asigne automáticamente.',
    fields: {
      conciergeName: 'Tu nombre',
      company: 'Empresa / villa',
      email: 'Tu correo',
      phone: 'Tu WhatsApp',
      guestName: 'Nombre del huésped (opcional)',
      date: 'Fecha del evento',
      guests: 'Número de invitados',
      notes: 'Ocasión, ubicación de la villa o dietas (opcional)',
    },
    submit: 'Enviar referido',
    sending: 'Enviando…',
    successTitle: 'Referido recibido. Gracias.',
    successCopy: 'El Chef Franko contactará a tu huésped en breve y te mantendrá al tanto de la reserva.',
    another: 'Referir a otro huésped',
    errors: {
      required: 'Este campo es obligatorio.',
      emailInvalid: 'Escribe un correo válido.',
      datePast: 'Elige una fecha futura.',
      guestsRange: 'Escribe entre 1 y 100 invitados.',
    },
    genericError: 'No pudimos enviar el referido. Tus datos se conservan; inténtalo de nuevo o usa WhatsApp.',
    waText: 'Hola Chef Franko, soy concierge y quiero referir a un huésped.',
    waLabel: 'Referir por WhatsApp',
    footer: 'Las condiciones del programa se confirman por escrito con cada socio.',
  },
} as const;

type FormState = {
  conciergeName: string;
  company: string;
  email: string;
  phone: string;
  guestName: string;
  date: string;
  guests: number;
  notes: string;
};

const EMPTY: FormState = { conciergeName: '', company: '', email: '', phone: '', guestName: '', date: '', guests: 4, notes: '' };

const FIELD_ID: Record<string, string> = {
  clientName: 'cp-conciergeName',
  email: 'cp-email',
  phone: 'cp-phone',
  date: 'cp-date',
  guests: 'cp-guests',
};

interface ConciergePageProps {
  onNavigate: (path: string) => void;
}

export const ConciergePage: React.FC<ConciergePageProps> = ({ onNavigate }) => {
  const { lang, setLang } = useLanguage();
  const c = copy[lang];
  const rootRef = React.useRef<HTMLDivElement>(null);
  const [form, setForm] = React.useState<FormState>(EMPTY);
  const [errors, setErrors] = React.useState<QuoteFormErrors>({});
  const [loading, setLoading] = React.useState(false);
  const [success, setSuccess] = React.useState(false);
  const [submitError, setSubmitError] = React.useState<string | null>(null);
  const submittingRef = React.useRef(false);

  const waHref = `https://wa.me/5213221606843?text=${encodeURIComponent(c.waText)}`;
  const today = React.useMemo(() => new Date().toISOString().split('T')[0], []);

  React.useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    root.classList.add('cfs-ready');
    const items = Array.from(root.querySelectorAll<HTMLElement>('[data-reveal]'));
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) {
      items.forEach(el => el.classList.add('in'));
      return;
    }
    const revealObserver = new IntersectionObserver(
      entries => entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          revealObserver.unobserve(entry.target);
        }
      }),
      { threshold: 0.15 }
    );
    items.forEach(el => revealObserver.observe(el));
    return () => revealObserver.disconnect();
  }, []);

  const go = (event: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    event.preventDefault();
    onNavigate(path);
  };

  const update = <K extends keyof FormState>(key: K, value: FormState[K]) => {
    setForm(prev => ({ ...prev, [key]: value }));
    const mapped = key === 'conciergeName' ? 'clientName' : key;
    if (mapped in errors) setErrors(prev => ({ ...prev, [mapped]: undefined }));
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (submittingRef.current) return;
    const found = validateQuoteForm({
      clientName: form.conciergeName,
      email: form.email,
      phone: form.phone,
      date: form.date,
      guests: form.guests,
    });
    setErrors(found);
    const first = QUOTE_FORM_FIELDS.find(field => found[field]);
    if (first) {
      document.getElementById(FIELD_ID[first])?.focus();
      return;
    }

    submittingRef.current = true;
    setLoading(true);
    setSubmitError(null);
    try {
      const referral = [
        `Referido por concierge: ${form.conciergeName.trim()}${form.company.trim() ? ` (${form.company.trim()})` : ''}`,
        `Huésped: ${form.guestName.trim() || 'sin nombre'}`,
        `Comisión acordada: ${COMMISSION}`,
        form.notes.trim() ? `Notas: ${form.notes.trim()}` : '',
      ].filter(Boolean).join('\n');

      const result = await submitLead(
        {
          clientName: form.guestName.trim() ? `${form.guestName.trim()} (vía ${form.conciergeName.trim()})` : `Referido de ${form.conciergeName.trim()}`,
          email: form.email.trim(),
          phone: form.phone.trim(),
          date: form.date,
          guests: form.guests,
          serviceName: `Concierge referral${form.company.trim() ? ` · ${form.company.trim()}` : ''}`,
          notes: referral,
          source: 'concierge_page',
          landingPage: window.location.href,
        },
        'LEAD'
      );
      const track = (window as unknown as { trackGA4Event?: (name: string, params: Record<string, unknown>) => void }).trackGA4Event;
      if (typeof track === 'function') {
        track('generate_lead', { event_category: 'ConciergePage', event_label: form.company || form.conciergeName, value: form.guests, lead_id: result?.leadId });
      }
      setSuccess(true);
    } catch (err) {
      setSubmitError(err instanceof Error && err.message ? err.message : c.genericError);
    } finally {
      submittingRef.current = false;
      setLoading(false);
    }
  };

  const fieldError = (key: keyof QuoteFormErrors) => {
    const code = errors[key];
    return code ? <span className="cp-err" id={`${FIELD_ID[key]}-err`}>{c.errors[code]}</span> : null;
  };

  return (
    <div className="cfs cp" ref={rootRef}>
      <header className="cp-head cfs-wrap">
        <a href="/" onClick={event => go(event, '/')} aria-label="Chef Franko Salgado" className="cfs-logo cp-logo">
          <b>Franko Salgado</b>
          <small>{c.tagline}</small>
        </a>
        <div className="cp-head-actions">
          <div className="cfs-lang cp-lang" role="group" aria-label={lang === 'es' ? 'Idioma' : 'Language'}>
            <button type="button" aria-pressed={lang === 'en'} onClick={() => setLang('en')}>EN</button>
            <button type="button" aria-pressed={lang === 'es'} onClick={() => setLang('es')}>ES</button>
          </div>
          <a className="cp-back" href="/" onClick={event => go(event, '/')}>{c.back}</a>
        </div>
      </header>

      <main id="main-content" tabIndex={-1} className="outline-none">
        <section className="cfs-wrap cp-hero">
          <div className="cp-hero-copy">
            <h1>
              <span className="cfs-eyebrow">{c.eyebrow}</span>
              <span className="cp-display">
                {c.title} <em>{c.titleAccent}</em>
              </span>
            </h1>
            <p className="cp-lead">{c.lead}</p>
            <div className="cfs-hero-actions">
              <a className="cfs-btn cfs-btn-primary" href="#refer">
                {c.ctaRefer} <ArrowRight className="h-4 w-4" />
              </a>
              <a className="cfs-btn cp-btn-outline" href={c.pdf} download>
                <Download className="h-4 w-4" /> {c.ctaPdf}
              </a>
            </div>
          </div>
          <figure className="cp-hero-img">
            <img
              src="/assets/chef_franko_portrait-desktop.webp"
              srcSet="/assets/chef_franko_portrait-mobile.webp 480w, /assets/chef_franko_portrait-desktop.webp 840w"
              sizes="(max-width: 900px) 92vw, 40vw"
              alt={lang === 'es' ? 'El Chef Franko Salgado cocinando' : 'Chef Franko Salgado cooking'}
              width={840}
              height={1050}
              fetchPriority="high"
            />
          </figure>
        </section>

        <div className="cfs-wrap cp-stats">
          {c.stats.map(([big, small]) => (
            <div key={big}>
              <strong>{big}</strong>
              <span>{small}</span>
            </div>
          ))}
        </div>

        <section className="cfs-wrap cfs-section" aria-labelledby="cp-why">
          <div data-reveal>
            <span className="cfs-eyebrow">{c.whyEyebrow}</span>
            <h2 id="cp-why" className="cfs-h2">{c.whyTitle}</h2>
          </div>
          <div className="cp-why">
            {c.why.map(([title, desc], index) => (
              <div key={title} data-reveal style={{ '--d': `${index * 0.08}s` } as React.CSSProperties}>
                <Check className="h-5 w-5" aria-hidden="true" />
                <h3>{title}</h3>
                <p>{desc}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="cfs-inc" aria-labelledby="cp-how">
          <div className="cfs-wrap">
            <div data-reveal>
              <span className="cfs-eyebrow">{c.howEyebrow}</span>
              <h2 id="cp-how" className="cfs-h2">{c.howTitle}</h2>
            </div>
            <ol className="cp-steps">
              {c.how.map(([title, desc], index) => (
                <li key={title} data-reveal style={{ '--d': `${index * 0.1}s` } as React.CSSProperties}>
                  <span className="cp-num">{index + 1}</span>
                  <b>{title}</b>
                  <span>{desc}</span>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="cfs-wrap cfs-section" aria-labelledby="cp-exp">
          <div data-reveal>
            <span className="cfs-eyebrow">{c.expEyebrow}</span>
            <h2 id="cp-exp" className="cfs-h2">Private Mexican · Pacific Seafood · Villa Brunch</h2>
          </div>
          <div className="cp-exp">
            {c.exp.map(([title, desc], index) => (
              <div key={title} data-reveal style={{ '--d': `${index * 0.1}s` } as React.CSSProperties}>
                <h3>{title}</h3>
                <p>{desc}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="cfs-wrap cp-form-wrap" id="refer" aria-labelledby="cp-form-title">
          <div data-reveal>
            <span className="cfs-eyebrow">{c.formEyebrow}</span>
            <h2 id="cp-form-title" className="cfs-h2">{c.formTitle}</h2>
            <p className="cp-note">{c.formNote}</p>
            <a className="cfs-btn cfs-btn-wa" href={waHref} target="_blank" rel="noopener noreferrer">{c.waLabel}</a>
          </div>

          {success ? (
            <div className="cp-card cp-success" role="status">
              <Check className="h-8 w-8" aria-hidden="true" />
              <h3>{c.successTitle}</h3>
              <p>{c.successCopy}</p>
              <button
                type="button"
                className="cfs-btn cfs-btn-primary"
                onClick={() => {
                  setForm(prev => ({ ...EMPTY, conciergeName: prev.conciergeName, company: prev.company, email: prev.email, phone: prev.phone }));
                  setSuccess(false);
                }}
              >
                {c.another}
              </button>
            </div>
          ) : (
            <form className="cp-card cp-form" onSubmit={handleSubmit} noValidate onFocus={() => void preloadRecaptchaEnterprise()}>
              <label>
                {c.fields.conciergeName} *
                <input id="cp-conciergeName" value={form.conciergeName} onChange={e => update('conciergeName', e.target.value)} autoComplete="name" aria-invalid={Boolean(errors.clientName)} aria-describedby={errors.clientName ? 'cp-conciergeName-err' : undefined} />
                {fieldError('clientName')}
              </label>
              <label>
                {c.fields.company}
                <input value={form.company} onChange={e => update('company', e.target.value)} autoComplete="organization" />
              </label>
              <label>
                {c.fields.email} *
                <input id="cp-email" type="email" value={form.email} onChange={e => update('email', e.target.value)} autoComplete="email" aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? 'cp-email-err' : undefined} />
                {fieldError('email')}
              </label>
              <label>
                {c.fields.phone} *
                <input id="cp-phone" type="tel" value={form.phone} onChange={e => update('phone', e.target.value)} autoComplete="tel" aria-invalid={Boolean(errors.phone)} aria-describedby={errors.phone ? 'cp-phone-err' : undefined} />
                {fieldError('phone')}
              </label>
              <label className="cp-full">
                {c.fields.guestName}
                <input value={form.guestName} onChange={e => update('guestName', e.target.value)} />
              </label>
              <label>
                {c.fields.date} *
                <input id="cp-date" type="date" min={today} value={form.date} onChange={e => update('date', e.target.value)} aria-invalid={Boolean(errors.date)} aria-describedby={errors.date ? 'cp-date-err' : undefined} />
                {fieldError('date')}
              </label>
              <label>
                {c.fields.guests} *
                <input id="cp-guests" type="number" min={1} max={100} inputMode="numeric" value={form.guests} onChange={e => update('guests', Number(e.target.value))} aria-invalid={Boolean(errors.guests)} aria-describedby={errors.guests ? 'cp-guests-err' : undefined} />
                {fieldError('guests')}
              </label>
              <label className="cp-full">
                {c.fields.notes}
                <textarea rows={3} value={form.notes} onChange={e => update('notes', e.target.value)} maxLength={1000} />
              </label>
              {submitError && <p className="cp-full cp-err cp-err-box" role="alert">{submitError}</p>}
              <div className="cp-full cp-submit">
                <button type="submit" className="cfs-btn cfs-btn-primary" disabled={loading} aria-busy={loading}>
                  {loading ? c.sending : c.submit} {!loading && <ArrowRight className="h-4 w-4" />}
                </button>
              </div>
            </form>
          )}
        </section>
      </main>

      <footer className="cfs-footer">
        <div className="cfs-wrap">
          <span className="cfs-logo"><b>Franko Salgado</b><small>{c.tagline}</small></span>
          <p style={{ margin: 0, maxWidth: 420 }}>{c.footer}</p>
          <a href="https://wa.me/5213221606843" target="_blank" rel="noopener noreferrer">+52 322 160 6843</a>
        </div>
      </footer>
    </div>
  );
};

export default ConciergePage;
