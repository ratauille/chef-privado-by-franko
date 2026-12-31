import React, { useState, useEffect, useRef } from 'react';
import { Calendar, Users, Mail, Phone, User, FileText, CheckCircle2, AlertCircle, Sparkles, ShieldCheck, ArrowRight, MessageCircle } from 'lucide-react';
import { useLanguage } from '../lib/i18n';
import { leadWhatsAppUrl } from '../lib/leadFallback';
import { submitLead, preloadRecaptchaEnterprise } from '../lib/leadApi';
import { generateLeadId } from '../lib/leadDispatcher';
import { validateQuoteForm, QUOTE_FORM_FIELDS } from '../lib/formValidation';
import type { QuoteFormErrors, QuoteFormField } from '../lib/formValidation';

const DRAFT_KEY = 'chef4you_reservation_draft_v1';
const SMS_REMINDER_BOOKING_URL =
  'https://www.smsreminder.co/book/tiVbGssvDw6CtX6t/franko-salgado?utm_source=inline-button-embed&utm_medium=embed';
const SMS_REMINDER_SCRIPT_ID = 'smsreminder-inline-button-script';

export const ReservationPage: React.FC = () => {
  const { t, lang } = useLanguage();
  const today = new Date().toLocaleDateString('en-CA');
  const submittingRef = useRef(false);

  const [formData, setFormData] = useState(() => {
    if (typeof window !== 'undefined') {
      try {
        const saved = localStorage.getItem(DRAFT_KEY);
        if (saved) {
          const parsed = JSON.parse(saved);
          return {
            ...parsed,
            lead_id: parsed.lead_id || generateLeadId(),
          };
        }
      } catch (e) {
        console.warn('Could not restore reservation draft from localStorage');
      }
    }
    return {
      lead_id: generateLeadId(),
      clientName: '',
      email: '',
      phone: '',
      date: '',
      guests: 6,
      serviceName: t.forms.servicesList[0],
      notes: '',
    };
  });

  // Keep the chosen experience in the visitor's language (same position in the list).
  const servicesRef = useRef(t.forms.servicesList);
  useEffect(() => {
    const previous = servicesRef.current;
    const current = t.forms.servicesList;
    servicesRef.current = current;
    setFormData((prev: typeof formData) =>
      current.includes(prev.serviceName)
        ? prev
        : { ...prev, serviceName: current[Math.max(0, previous.indexOf(prev.serviceName))] }
    );
  }, [t]);

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // a11y: custom validation state. Errors are only populated on submit or when a
  // field is blurred, so no field is marked invalid before interaction.
  const [errors, setErrors] = useState<QuoteFormErrors>({});
  const [touched, setTouched] = useState<Partial<Record<QuoteFormField, boolean>>>({});
  const fieldRefs = useRef<Partial<Record<QuoteFormField, HTMLElement | null>>>({});

  const handleBlur = (field: QuoteFormField) => {
    setTouched(prev => ({ ...prev, [field]: true }));
    setErrors(prev => {
      const next = validateQuoteForm(formData);
      if (next[field] === prev[field]) return prev;
      const copy = { ...prev };
      if (next[field]) copy[field] = next[field];
      else delete copy[field];
      return copy;
    });
  };

  useEffect(() => {
    preloadRecaptchaEnterprise();
  }, []);

  // Auto-save form draft to localStorage
  useEffect(() => {
    if (typeof window !== 'undefined' && !success) {
      try {
        localStorage.setItem(DRAFT_KEY, JSON.stringify(formData));
      } catch (e) {}
    }
  }, [formData, success]);

  // Defer third-party booking widget script so it never blocks mobile rendering
  useEffect(() => {
    if (document.getElementById(SMS_REMINDER_SCRIPT_ID)) return;
    const timer = setTimeout(() => {
      if (document.getElementById(SMS_REMINDER_SCRIPT_ID)) return;
      const script = document.createElement('script');
      script.id = SMS_REMINDER_SCRIPT_ID;
      script.async = true;
      script.src = 'https://www.smsreminder.co/embed/inline-button.js';
      document.body.appendChild(script);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  const handleChange = (field: string, value: any) => {
    setFormData((prev: any) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    // Custom validation (the form is noValidate): show inline errors and move
    // focus to the first invalid field instead of submitting.
    const foundErrors = validateQuoteForm(formData);
    setErrors(foundErrors);
    setTouched({ clientName: true, email: true, phone: true, date: true, guests: true });
    const firstInvalid = QUOTE_FORM_FIELDS.find(field => foundErrors[field]);
    if (firstInvalid) {
      fieldRefs.current[firstInvalid]?.focus();
      return;
    }
    if (submittingRef.current || loading) return; // Protección estricta contra doble clic
    submittingRef.current = true;
    setLoading(true);
    setError(null);

    try {
      const result = await submitLead(
        {
          ...formData,
          source: 'reservation_page',
          landingPage: typeof window !== 'undefined' ? window.location.href : '',
        },
        'RESERVATION'
      );

      if (typeof (window as any).trackGA4Event === 'function') {
        (window as any).trackGA4Event('generate_lead', {
          event_category: 'ReservationPage',
          event_label: formData.serviceName,
          value: formData.guests,
          lead_id: result?.leadId || formData.lead_id,
        });
      }

      try {
        localStorage.removeItem(DRAFT_KEY);
      } catch (e) {}

      setSuccess(true);
    } catch (err: any) {
      setError(
        err.message ||
          'Ocurrió un error al enviar tu solicitud. Se han conservado tus datos para que reintentes.'
      );
    } finally {
      submittingRef.current = false;
      setLoading(false);
    }
  };

  const waUrl = leadWhatsAppUrl(formData, lang);

  return (
    <div className="min-h-screen bg-[#0b2a2b] text-[#eef3f1] py-16 px-4 sm:px-6 lg:px-8 flex flex-col justify-center relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_center,rgba(226,196,143,0.12),transparent_50%)] pointer-events-none" />

      <div className="max-w-4xl mx-auto w-full relative z-10">
        <div className="text-center space-y-4 mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0f3537] border border-[#e2c48f]/40 text-[#ebd6ac] text-xs font-semibold uppercase tracking-[0.2em]">
            <Sparkles className="w-3.5 h-3.5 text-[#e2c48f]" />
            <span>{t.forms.reservationBadge}</span>
          </div>

          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-light text-white tracking-tight">
            {t.forms.reservationTitle + ' '}
            <span className="italic text-[#ebd6ac]">{t.forms.reservationTitleAccent}</span>
          </h1>

          <p className="text-[#a9bfbc] text-base sm:text-lg max-w-xl mx-auto font-light">
            {t.forms.reservationSubtitle}
          </p>

          <div className="pt-2 flex flex-col items-center gap-3">
            {/* CTA primario: WhatsApp ("Check Availability"). El formulario queda como secundario. */}
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-xl bg-[#25D366] hover:bg-[#1ebe5d] text-[#0b2a2b] font-bold text-xs uppercase tracking-wider shadow-lg active:scale-95 transition-all"
            >
              <MessageCircle className="w-4 h-4" />
              <span>{t.nav.whatsappCta}</span>
            </a>
            <span className="text-xs uppercase tracking-[0.18em] text-[#a9bfbc]">
              {lang === 'en' ? 'Already have a date and time?' : '¿Ya tienes fecha y horario?'}
            </span>
            {/* TODO(Franko): ¿se queda el botón de agenda smsreminder ("Book Now") o se quita?
                De momento se conserva tal cual, pendiente de tu decisión. */}
            <a
              href={SMS_REMINDER_BOOKING_URL}
              target="_blank"
              rel="noopener noreferrer"
              data-bwm
              data-bwm-label="Book Now"
              data-bwm-color="#2b4c9b"
              data-bwm-text-color="#ffffff"
              data-bwm-size="normal"
              data-bwm-position="centered"
            >
              {lang === 'es' ? 'Agendar ahora' : 'Book Now'}
            </a>
          </div>
        </div>

        <div className="bg-[#0f3537] border border-[#1d4e50] rounded-3xl p-6 sm:p-10 shadow-2xl relative">
          {success ? (
            <div className="text-center py-12 space-y-6">
              <div className="w-20 h-20 rounded-full bg-[#1c2a1e] border border-emerald-500/40 text-emerald-400 mx-auto flex items-center justify-center shadow-lg">
                <CheckCircle2 className="w-12 h-12" />
              </div>

              <h2 className="font-serif text-3xl sm:text-4xl font-light text-white">
                {t.forms.successTitle}
              </h2>

              <p className="text-[#c9d8d5] text-sm sm:text-base max-w-md mx-auto leading-relaxed">
                {t.forms.successSubmsg}
              </p>

              <div className="p-4 rounded-2xl bg-[#134143] border border-[#1d4e50] max-w-md mx-auto text-xs text-[#a9bfbc] space-y-1">
                <p>{t.forms.directContactNote}</p>
                <p className="font-mono text-[#ebd6ac] font-bold text-sm">{formData.phone}</p>
              
                <div className="pt-2 border-t border-[#1d4e50]/80 text-[#c9d8d5] flex items-start gap-2 text-left">
                  <ShieldCheck className="w-4 h-4 text-[#e2c48f] shrink-0 mt-0.5" />
                  <p>{t.forms.paypalDepositNote}</p>
                </div>
              </div>

              <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-3 rounded-xl bg-[#25D366] hover:bg-[#1ebe5d] text-[#0b2a2b] font-bold text-sm transition-all shadow-lg inline-flex items-center gap-2"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>{t.forms.whatsappDirect}</span>
                </a>
                <a
                  href="/"
                  className="px-6 py-3 rounded-xl bg-gradient-to-r from-[#e2c48f] via-[#ebd6ac] to-[#b89263] text-[#0b2a2b] font-bold text-sm hover:brightness-110 transition-all shadow-lg"
                >
                  {lang === 'en' ? 'Back to Home' : 'Volver al Inicio'}
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setSuccess(false);
                    let freshLeadId = '';
                    try {
                      freshLeadId = generateLeadId();
                    } catch (e) {}
                    setFormData({
                      lead_id: freshLeadId,
                      clientName: '',
                      email: '',
                      phone: '',
                      date: '',
                      guests: 6,
                      serviceName: t.forms.servicesList[0],
                      notes: '',
                    });
                  }}
                  className="px-6 py-3 rounded-xl bg-[#0f3537] border border-[#2b6163] text-[#c9d8d5] text-sm hover:text-white transition-colors"
                >
                  {lang === 'en' ? 'Request Another Quote' : 'Realizar otra cotización'}
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-6">
              <h2 className="sr-only">
                {lang === 'es' ? 'Formulario de Solicitud de Reserva' : 'Reservation Request Form'}
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="res-clientName" className="block text-xs font-semibold uppercase tracking-wider text-[#c9d8d5] mb-2">
                    {t.forms.nameLabel} *
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 text-[#e2c48f] absolute left-4 top-3.5" />
                    <input
                      id="res-clientName"
                      type="text"
                      name="clientName"
                      autoComplete="name"
                      required
                      placeholder={t.forms.namePlaceholder}
                      value={formData.clientName}
                      onChange={e => handleChange('clientName', e.target.value)}
                      onBlur={() => handleBlur('clientName')}
                      ref={el => { fieldRefs.current.clientName = el; }}
                      aria-invalid={Boolean(touched.clientName && errors.clientName)}
                      aria-describedby={errors.clientName ? 'res-clientName-error' : undefined}
                      className={`w-full pl-11 pr-4 py-3 rounded-xl bg-[#134143] border ${errors.clientName ? 'border-red-500' : 'border-[#2b6163]'} focus:border-[#e2c48f] text-white placeholder-[#a9bfbc] text-sm outline-none transition-colors`}
                    />
                  </div>
                  {errors.clientName && (
                    <p id="res-clientName-error" role="alert" className="mt-1 text-xs text-red-300">
                      {t.forms.formErrors[errors.clientName]}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="res-email" className="block text-xs font-semibold uppercase tracking-wider text-[#c9d8d5] mb-2">
                    {t.forms.emailLabel} *
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-[#e2c48f] absolute left-4 top-3.5" />
                    <input
                      id="res-email"
                      type="email"
                      name="email"
                      autoComplete="email"
                      required
                      placeholder={t.forms.emailPlaceholder}
                      value={formData.email}
                      onChange={e => handleChange('email', e.target.value)}
                      onBlur={() => handleBlur('email')}
                      ref={el => { fieldRefs.current.email = el; }}
                      aria-invalid={Boolean(touched.email && errors.email)}
                      aria-describedby={errors.email ? 'res-email-error' : undefined}
                      className={`w-full pl-11 pr-4 py-3 rounded-xl bg-[#134143] border ${errors.email ? 'border-red-500' : 'border-[#2b6163]'} focus:border-[#e2c48f] text-white placeholder-[#a9bfbc] text-sm outline-none transition-colors`}
                    />
                  </div>
                  {errors.email && (
                    <p id="res-email-error" role="alert" className="mt-1 text-xs text-red-300">
                      {t.forms.formErrors[errors.email]}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                  <label htmlFor="res-phone" className="block text-xs font-semibold uppercase tracking-wider text-[#c9d8d5] mb-2">
                    {t.forms.phoneLabel} *
                  </label>
                  <div className="relative">
                    <Phone className="w-4 h-4 text-[#e2c48f] absolute left-4 top-3.5" />
                    <input
                      id="res-phone"
                      type="tel"
                      name="phone"
                      autoComplete="tel"
                      required
                      placeholder={t.forms.phonePlaceholder}
                      value={formData.phone}
                      onChange={e => handleChange('phone', e.target.value)}
                      onBlur={() => handleBlur('phone')}
                      ref={el => { fieldRefs.current.phone = el; }}
                      aria-invalid={Boolean(touched.phone && errors.phone)}
                      aria-describedby={errors.phone ? 'res-phone-error' : undefined}
                      className={`w-full pl-11 pr-4 py-3 rounded-xl bg-[#134143] border ${errors.phone ? 'border-red-500' : 'border-[#2b6163]'} focus:border-[#e2c48f] text-white placeholder-[#a9bfbc] text-sm outline-none transition-colors`}
                    />
                  </div>
                  {errors.phone && (
                    <p id="res-phone-error" role="alert" className="mt-1 text-xs text-red-300">
                      {t.forms.formErrors[errors.phone]}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="res-date" className="block text-xs font-semibold uppercase tracking-wider text-[#c9d8d5] mb-2">
                    {t.forms.dateLabel} *
                  </label>
                  <div className="relative">
                    <Calendar className="w-4 h-4 text-[#e2c48f] absolute left-4 top-3.5" />
                    <input
                      id="res-date"
                      type="date"
                      name="eventDate"
                      min={today}
                      autoComplete="off"
                      required
                      value={formData.date}
                      onChange={e => handleChange('date', e.target.value)}
                      onBlur={() => handleBlur('date')}
                      ref={el => { fieldRefs.current.date = el; }}
                      aria-invalid={Boolean(touched.date && errors.date)}
                      aria-describedby={errors.date ? 'res-date-error' : undefined}
                      className={`w-full pl-11 pr-4 py-3 rounded-xl bg-[#134143] border ${errors.date ? 'border-red-500' : 'border-[#2b6163]'} focus:border-[#e2c48f] text-white text-sm outline-none transition-colors`}
                    />
                  </div>
                  {errors.date && (
                    <p id="res-date-error" role="alert" className="mt-1 text-xs text-red-300">
                      {t.forms.formErrors[errors.date]}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="res-guests" className="block text-xs font-semibold uppercase tracking-wider text-[#c9d8d5] mb-2">
                    {t.forms.guestsLabel} *
                  </label>
                  <div className="relative">
                    <Users className="w-4 h-4 text-[#e2c48f] absolute left-4 top-3.5" />
                    <input
                      id="res-guests"
                      type="number"
                      name="guests"
                      inputMode="numeric"
                      min={1}
                      max={100}
                      required
                      value={Number.isFinite(formData.guests) ? formData.guests : ''}
                      onChange={e => handleChange('guests', parseInt(e.target.value, 10))}
                      onBlur={() => handleBlur('guests')}
                      ref={el => { fieldRefs.current.guests = el; }}
                      aria-invalid={Boolean(touched.guests && errors.guests)}
                      aria-describedby={errors.guests ? 'res-guests-error' : undefined}
                      className={`w-full pl-11 pr-4 py-3 rounded-xl bg-[#134143] border ${errors.guests ? 'border-red-500' : 'border-[#2b6163]'} focus:border-[#e2c48f] text-white text-sm outline-none transition-colors`}
                    />
                  </div>
                  {errors.guests && (
                    <p id="res-guests-error" role="alert" className="mt-1 text-xs text-red-300">
                      {t.forms.formErrors[errors.guests]}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label htmlFor="res-serviceName" className="block text-xs font-semibold uppercase tracking-wider text-[#c9d8d5] mb-2">
                  {t.forms.serviceLabel}
                </label>
                <select
                  id="res-serviceName"
                  name="serviceName"
                  value={formData.serviceName}
                  onChange={e => handleChange('serviceName', e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-[#134143] border border-[#2b6163] focus:border-[#e2c48f] text-white text-sm outline-none transition-colors"
                >
                  {t.forms.servicesList.map(svc => (
                    <option key={svc} value={svc}>
                      {svc}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="res-notes" className="block text-xs font-semibold uppercase tracking-wider text-[#c9d8d5] mb-2">
                  {t.forms.notesLabel}
                </label>
                <div className="relative">
                  <FileText className="w-4 h-4 text-[#e2c48f] absolute left-4 top-3.5" />
                  <textarea
                    id="res-notes"
                    name="notes"
                    rows={3}
                    placeholder={t.forms.notesPlaceholder}
                    value={formData.notes}
                    onChange={e => handleChange('notes', e.target.value)}
                    className="w-full pl-11 pr-4 py-3 rounded-xl bg-[#134143] border border-[#2b6163] focus:border-[#e2c48f] text-white placeholder-[#a9bfbc] text-sm outline-none transition-colors resize-none"
                  />
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-[#0f3537] border border-[#e2c48f]/30 text-[#c9d8d5] text-xs sm:text-sm flex items-start gap-3">
                <ShieldCheck className="w-5 h-5 text-[#e2c48f] shrink-0 mt-0.5" />
                <div className="space-y-2 leading-relaxed">
                  <p className="font-semibold text-[#e6cf93]">{t.forms.minimumNote}</p>
                  <p>{t.forms.paypalDepositNote}</p>
                </div>
              </div>

              {error && (
                <div className="p-4 rounded-xl bg-red-950/80 border border-red-800/80 text-red-200 text-xs space-y-2" role="alert">
                  <p className="flex items-center gap-3">
                    <AlertCircle className="w-5 h-5 text-red-400 shrink-0" />
                    {error}
                  </p>
                  <a
                    href={waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 underline font-semibold text-emerald-300"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>{t.forms.whatsappDirect}</span>
                  </a>
                </div>
              )}

              <div className="pt-4 border-t border-[#1d4e50]/80 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="flex flex-col sm:flex-row sm:items-center gap-3 text-xs text-[#a9bfbc]">
                  <span className="inline-flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-[#e2c48f]" />
                    <span>
                      {lang === 'en'
                        ? 'Your draft is saved in this browser until submitted.'
                        : 'Tu borrador se conserva en este navegador hasta que envíes la solicitud.'}
                    </span>
                  </span>
                  <a
                    href={waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-semibold text-[#4ade80] hover:underline"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    <span>{t.forms.whatsappDirect}</span>
                  </a>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full sm:w-auto px-8 py-4 rounded-xl bg-gradient-to-r from-[#e2c48f] via-[#ebd6ac] to-[#b89263] text-[#0b2a2b] font-bold text-sm shadow-xl hover:brightness-110 transition-all flex items-center justify-center gap-2 disabled:opacity-50"
                >
                  <span>{loading ? t.forms.submittingBtn : t.forms.submitBtn}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </form>
          )}
        </div>


      </div>
    </div>
  );
};
