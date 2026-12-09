import React, { useEffect, useState } from 'react';
import {
  CheckCircle2,
  Clock,
  ExternalLink,
  Facebook,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import { getWhatsAppUrl, STUDIO_CONFIG } from '../config/studioConfig';
import { ResilientImage } from './ResilientImage';

interface ConsultationFormState {
  fullName: string;
  email: string;
  phone: string;
  projectType: string;
  propertyType: string;
  projectLocation: string;
  budget: string;
  designStyle: string;
  timeline: string;
  message: string;
  companyWebsite: string;
}

interface ConsultationAndContactSectionProps {
  preselectedProjectType?: string;
  preselectedStyle?: string;
}

const INITIAL_FORM: ConsultationFormState = {
  fullName: '',
  email: '',
  phone: '',
  projectType: 'Residential Interior Design',
  propertyType: 'Private Residence / Villa',
  projectLocation: '',
  budget: '$100,000 – $250,000',
  designStyle: 'Modern Minimalism',
  timeline: '3 – 6 Months',
  message: '',
  companyWebsite: '',
};

const PROJECT_TYPE_OPTIONS = [
  'Residential Interior Design',
  'Luxury Living Room Design',
  'Bedroom Interior Design',
  'Kitchen Design',
  'Bathroom Design',
  'Office & Commercial Interiors',
  'Space Planning',
  '3D Visualization & Rendering',
  'Furniture Selection & Styling',
  'Renovation & Remodeling',
  'Turnkey Interior Solutions',
  'Custom Interior Concepts',
];

const PROPERTY_TYPE_OPTIONS = [
  'Private Residence / Villa',
  'Penthouse / Luxury Apartment',
  'Townhouse / Brownstone',
  'Commercial Office / Executive Suite',
  'Hospitality / Boutique Retail',
  'New Architectural Build',
];

const BUDGET_OPTIONS = [
  '$25,000 – $60,000',
  '$60,000 – $100,000',
  '$100,000 – $250,000',
  '$250,000 – $500,000',
  '$500,000+',
];

const STYLE_OPTIONS = [
  'Modern Minimalism',
  'Contemporary Luxury',
  'Scandinavian Interiors',
  'Japandi Style',
  'Classic Elegance',
  'Industrial Design',
  'Bespoke Studio Direction',
];

const TIMELINE_OPTIONS = [
  'Immediate (Within 1 Month)',
  '1 – 3 Months',
  '3 – 6 Months',
  '6 – 12 Months',
  'Planning / Exploratory',
];

export const ConsultationAndContactSection: React.FC<
  ConsultationAndContactSectionProps
> = ({ preselectedProjectType, preselectedStyle }) => {
  const [form, setForm] = useState<ConsultationFormState>(INITIAL_FORM);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successReceipt, setSuccessReceipt] = useState<{
    referenceId: string;
    message: string;
  } | null>(null);

  useEffect(() => {
    if (preselectedProjectType) {
      setForm((prev) => ({
        ...prev,
        projectType: PROJECT_TYPE_OPTIONS.includes(preselectedProjectType)
          ? preselectedProjectType
          : prev.projectType,
        message: prev.message
          ? prev.message
          : `Interested in discussing: ${preselectedProjectType}.`,
      }));
      setSuccessReceipt(null);
    }
  }, [preselectedProjectType]);

  useEffect(() => {
    if (preselectedStyle) {
      setForm((prev) => ({
        ...prev,
        designStyle: STYLE_OPTIONS.includes(preselectedStyle)
          ? preselectedStyle
          : prev.designStyle,
      }));
      setSuccessReceipt(null);
    }
  }, [preselectedStyle]);

  const validateClientForm = (): string | null => {
    if (form.fullName.trim().length < 2) {
      return 'Please enter your full name.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim())) {
      return 'Please enter a valid email address.';
    }
    const digits = form.phone.replace(/[^\d]/g, '');
    if (digits.length < 7 || digits.length > 16) {
      return 'Please enter a valid phone or WhatsApp number.';
    }
    return null;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (form.companyWebsite.trim().length > 0) {
      setSuccessReceipt({
        referenceId: 'AT-FILTERED',
        message: 'Thank you for your inquiry! Our design team will contact you shortly.',
      });
      return;
    }

    const validationError = validateClientForm();
    if (validationError) {
      setErrorMsg(validationError);
      return;
    }

    setSubmitting(true);
    window.setTimeout(() => {
      const referenceId = `AT-${Date.now().toString(36).toUpperCase().slice(-6)}`;
      try {
        const saved = JSON.parse(
          localStorage.getItem('atelier_consultation_receipts') || '[]'
        );
        saved.unshift({
          referenceId,
          fullName: form.fullName.trim(),
          projectType: form.projectType,
          submittedAt: new Date().toISOString(),
        });
        localStorage.setItem(
          'atelier_consultation_receipts',
          JSON.stringify(saved.slice(0, 5))
        );
      } catch {
        // Ignore storage quota errors
      }

      setSubmitting(false);
      setSuccessReceipt({
        referenceId,
        message: 'Thank you for your inquiry! Our design team will contact you shortly.',
      });
      setForm(INITIAL_FORM);
    }, 350);
  };

  const inputClass =
    'w-full bg-white rounded-xl border border-[#252525]/18 px-4 py-3 text-sm text-[#252525] placeholder:text-[#252525]/40 focus:outline-none focus:border-[#252525] transition-colors';
  const labelClass =
    'block text-[11px] font-bold tracking-[0.14em] uppercase text-[#252525]/75 mb-2';

  return (
    <>
      {/* 14. Lead Generation / Consultation Section */}
      <section
        id="consultation"
        className="relative py-20 sm:py-28 lg:py-32 bg-[#252525] text-[#252525] overflow-hidden"
      >
        <div className="absolute inset-0">
          <ResilientImage
            src="/src/assets/images/portfolio_penthouse_kitchen_1796818534828.jpg"
            alt="Luxury kitchen consultation backdrop"
            fallbackVariant="kitchen-monolith"
            className="w-full h-full object-cover"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[#191816]/80 backdrop-blur-[2px]"
          />
        </div>

        <div className="relative z-10 max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            {/* Left Intro */}
            <div className="lg:col-span-5 text-white pt-2">
              <p className="text-xs font-bold tracking-[0.2em] uppercase text-[#E9E2D8] mb-4">
                Private Consultation
              </p>
              <h2 className="font-serif text-[clamp(2.2rem,3.8vw,3.5rem)] leading-[1.08] font-bold text-white text-balance mb-6">
                Let&apos;s Create Something Beautiful Together.
              </h2>
              <p className="text-base text-[#E9E2D8]/90 leading-relaxed mb-8 max-w-md">
                Have a space in mind? Tell us about your project and let&apos;s bring your vision to life.
              </p>

              <div className="space-y-4 pt-6 border-t border-white/15 text-sm text-[#E9E2D8]">
                <p>Complimentary 30-minute architectural discovery review</p>
                <p>Preliminary scope, timeline &amp; investment alignment</p>
                <p>Direct response from a Senior Design Director within 24 hours</p>
              </div>

              <div className="mt-9">
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 px-6 py-3.5 rounded-full bg-[#25D366] text-[#111111] text-xs tracking-[0.14em] uppercase font-bold hover:brightness-95 transition-all"
                >
                  <MessageCircle className="w-4 h-4" />
                  Chat Directly on WhatsApp
                </a>
              </div>
            </div>

            {/* Right Form Card */}
            <div className="lg:col-span-7 bg-[#F7F5F0] rounded-3xl p-6 sm:p-10 lg:p-12 border border-[#252525]/15">
              {successReceipt ? (
                <div className="py-10 text-center space-y-5">
                  <CheckCircle2 className="w-11 h-11 text-[#252525] mx-auto" strokeWidth={1.5} />
                  <p className="text-xs font-bold tracking-[0.2em] uppercase text-[#A99B8A]">
                    Inquiry Confirmed · Ref {successReceipt.referenceId}
                  </p>
                  <h3 className="font-serif text-3xl font-bold">
                    {successReceipt.message}
                  </h3>
                  <p className="text-sm text-[#252525]/75 max-w-md mx-auto">
                    Your project brief is ready. For immediate scheduling, you can also open a direct WhatsApp conversation with our senior studio team.
                  </p>
                  <div className="pt-4 flex flex-wrap items-center justify-center gap-4">
                    <button
                      type="button"
                      onClick={() => setSuccessReceipt(null)}
                      className="px-6 py-3 rounded-full bg-[#252525] text-[#F7F5F0] text-xs font-bold tracking-[0.14em] uppercase cursor-pointer"
                    >
                      Submit Another Inquiry
                    </button>
                    <a
                      href={getWhatsAppUrl(
                        `Hello! I just completed consultation reference ${successReceipt.referenceId} on your website.`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-[#252525]/25 text-xs font-bold tracking-[0.14em] uppercase"
                    >
                      <MessageCircle className="w-4 h-4 text-[#25D366]" />
                      Follow Up on WhatsApp
                    </a>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="hidden" aria-hidden="true">
                    <label htmlFor="companyWebsite">Company Website</label>
                    <input
                      id="companyWebsite"
                      name="companyWebsite"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={form.companyWebsite}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, companyWebsite: e.target.value }))
                      }
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="fullName" className={labelClass}>
                        Full Name *
                      </label>
                      <input
                        id="fullName"
                        type="text"
                        required
                        placeholder="e.g., Claire Sterling"
                        value={form.fullName}
                        onChange={(e) =>
                          setForm((prev) => ({ ...prev, fullName: e.target.value }))
                        }
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className={labelClass}>
                        Email Address *
                      </label>
                      <input
                        id="email"
                        type="email"
                        required
                        placeholder="claire@domain.com"
                        value={form.email}
                        onChange={(e) =>
                          setForm((prev) => ({ ...prev, email: e.target.value }))
                        }
                        className={inputClass}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="phone" className={labelClass}>
                        Phone / WhatsApp Number *
                      </label>
                      <input
                        id="phone"
                        type="tel"
                        required
                        placeholder="+1 (212) 555-0194"
                        value={form.phone}
                        onChange={(e) =>
                          setForm((prev) => ({ ...prev, phone: e.target.value }))
                        }
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label htmlFor="projectLocation" className={labelClass}>
                        Project Location
                      </label>
                      <input
                        id="projectLocation"
                        type="text"
                        placeholder="City / Neighborhood"
                        value={form.projectLocation}
                        onChange={(e) =>
                          setForm((prev) => ({
                            ...prev,
                            projectLocation: e.target.value,
                          }))
                        }
                        className={inputClass}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="projectType" className={labelClass}>
                        Project Type *
                      </label>
                      <select
                        id="projectType"
                        value={form.projectType}
                        onChange={(e) =>
                          setForm((prev) => ({ ...prev, projectType: e.target.value }))
                        }
                        className={inputClass}
                      >
                        {PROJECT_TYPE_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label htmlFor="propertyType" className={labelClass}>
                        Property Type
                      </label>
                      <select
                        id="propertyType"
                        value={form.propertyType}
                        onChange={(e) =>
                          setForm((prev) => ({ ...prev, propertyType: e.target.value }))
                        }
                        className={inputClass}
                      >
                        {PROPERTY_TYPE_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                    <div>
                      <label htmlFor="budget" className={labelClass}>
                        Approximate Budget
                      </label>
                      <select
                        id="budget"
                        value={form.budget}
                        onChange={(e) =>
                          setForm((prev) => ({ ...prev, budget: e.target.value }))
                        }
                        className={inputClass}
                      >
                        {BUDGET_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label htmlFor="designStyle" className={labelClass}>
                        Preferred Design Style
                      </label>
                      <select
                        id="designStyle"
                        value={form.designStyle}
                        onChange={(e) =>
                          setForm((prev) => ({ ...prev, designStyle: e.target.value }))
                        }
                        className={inputClass}
                      >
                        {STYLE_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label htmlFor="timeline" className={labelClass}>
                        Project Timeline
                      </label>
                      <select
                        id="timeline"
                        value={form.timeline}
                        onChange={(e) =>
                          setForm((prev) => ({ ...prev, timeline: e.target.value }))
                        }
                        className={inputClass}
                      >
                        {TIMELINE_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="message" className={labelClass}>
                      Message / Project Requirements
                    </label>
                    <textarea
                      id="message"
                      rows={4}
                      placeholder="Tell us about your property size, scope, key rooms, or architectural aspirations..."
                      value={form.message}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, message: e.target.value }))
                      }
                      className={inputClass}
                    />
                  </div>

                  {errorMsg && (
                    <div
                      role="alert"
                      className="p-3.5 rounded-xl bg-[#252525] text-[#F7F5F0] text-xs font-semibold tracking-wide"
                    >
                      {errorMsg}
                    </div>
                  )}

                  <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
                    <button
                      type="submit"
                      disabled={submitting}
                      className="inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full bg-[#252525] text-[#F7F5F0] text-xs tracking-[0.14em] uppercase font-bold hover:bg-[#3a3835] disabled:opacity-60 transition-colors cursor-pointer"
                    >
                      <Send className="w-3.5 h-3.5" />
                      {submitting
                        ? 'Submitting Inquiry...'
                        : 'Request a Free Consultation'}
                    </button>
                    <span className="text-xs font-medium text-[#252525]/60">
                      Confidential · No obligation
                    </span>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 16. Dedicated Contact Section */}
      <section id="contact" className="py-20 sm:py-28 bg-[#F7F5F0] text-[#252525]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
            <div className="lg:col-span-5 flex flex-col justify-between">
              <div>
                <p className="text-xs font-bold tracking-[0.2em] uppercase text-[#A99B8A] mb-3">
                  Visit Our Studio
                </p>
                <h2 className="font-serif text-[clamp(2rem,3.4vw,3.1rem)] leading-[1.1] font-bold mb-8">
                  Contact &amp; Private Studio Appointments.
                </h2>

                <dl className="divide-y divide-[#252525]/12 rounded-2xl border border-[#252525]/12 bg-white/75 px-6">
                  <div className="py-5 flex items-start gap-4">
                    <MapPin className="w-4 h-4 text-[#A99B8A] mt-1 shrink-0" />
                    <div>
                      <dt className="text-xs font-bold tracking-[0.14em] uppercase text-[#A99B8A] mb-1">
                        Studio Address
                      </dt>
                      <dd className="text-sm font-medium text-[#252525]">
                        {STUDIO_CONFIG.contact.address}
                      </dd>
                    </div>
                  </div>

                  <div className="py-5 flex items-start gap-4">
                    <Phone className="w-4 h-4 text-[#A99B8A] mt-1 shrink-0" />
                    <div>
                      <dt className="text-xs font-bold tracking-[0.14em] uppercase text-[#A99B8A] mb-1">
                        Studio Phone &amp; WhatsApp
                      </dt>
                      <dd className="text-sm font-medium text-[#252525] space-y-1">
                        <p>{STUDIO_CONFIG.contact.phone}</p>
                        <a
                          href={getWhatsAppUrl()}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-bold tracking-[0.12em] uppercase text-[#252525] underline underline-offset-4 hover:text-[#A99B8A]"
                        >
                          <MessageCircle className="w-3.5 h-3.5 text-[#25D366]" />
                          Message via WhatsApp
                        </a>
                      </dd>
                    </div>
                  </div>

                  <div className="py-5 flex items-start gap-4">
                    <Mail className="w-4 h-4 text-[#A99B8A] mt-1 shrink-0" />
                    <div>
                      <dt className="text-xs font-bold tracking-[0.14em] uppercase text-[#A99B8A] mb-1">
                        Email Inquiries
                      </dt>
                      <dd className="text-sm font-medium text-[#252525]">
                        <a
                          href={`mailto:${STUDIO_CONFIG.contact.email}`}
                          className="hover:text-[#A99B8A] transition-colors"
                        >
                          {STUDIO_CONFIG.contact.email}
                        </a>
                      </dd>
                    </div>
                  </div>

                  <div className="py-5 flex items-start gap-4">
                    <Clock className="w-4 h-4 text-[#A99B8A] mt-1 shrink-0" />
                    <div>
                      <dt className="text-xs font-bold tracking-[0.14em] uppercase text-[#A99B8A] mb-1">
                        Working Hours
                      </dt>
                      <dd className="text-sm font-medium text-[#252525]">
                        {STUDIO_CONFIG.contact.workingHours}
                      </dd>
                    </div>
                  </div>
                </dl>
              </div>

              <div className="pt-8 flex flex-wrap items-center gap-3">
                <span className="text-xs font-bold tracking-[0.16em] uppercase text-[#A99B8A] mr-1">
                  Connect
                </span>
                {[
                  { name: 'Instagram', href: STUDIO_CONFIG.social.instagram, Icon: Instagram },
                  { name: 'Facebook', href: STUDIO_CONFIG.social.facebook, Icon: Facebook },
                  { name: 'LinkedIn', href: STUDIO_CONFIG.social.linkedin, Icon: Linkedin },
                ].map(({ name, href, Icon }) => (
                  <a
                    key={name}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={name}
                    className="w-10 h-10 rounded-full border border-[#252525]/20 flex items-center justify-center hover:bg-[#252525] hover:text-[#F7F5F0] transition-colors"
                  >
                    <Icon className="w-4 h-4" />
                  </a>
                ))}
                <a
                  href={STUDIO_CONFIG.social.pinterest}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 h-10 rounded-full border border-[#252525]/20 inline-flex items-center text-xs font-bold tracking-[0.12em] uppercase hover:bg-[#252525] hover:text-[#F7F5F0] transition-colors"
                >
                  Pinterest
                </a>
              </div>
            </div>

            {/* Right: Architectural Studio Map Card */}
            <div className="lg:col-span-7 bg-[#E9E2D8] rounded-3xl border border-[#252525]/15 relative min-h-[380px] flex flex-col justify-between p-7 sm:p-10 overflow-hidden">
              <svg
                viewBox="0 0 800 500"
                preserveAspectRatio="xMidYMid slice"
                aria-hidden="true"
                className="absolute inset-0 w-full h-full opacity-45 pointer-events-none"
              >
                <defs>
                  <pattern id="soho-grid" width="80" height="80" patternUnits="userSpaceOnUse">
                    <path d="M 80 0 L 0 0 0 80" fill="none" stroke="#252525" strokeWidth="0.6" strokeOpacity="0.25" />
                  </pattern>
                </defs>
                <rect width="800" height="500" fill="url(#soho-grid)" />
                <line x1="0" y1="240" x2="800" y2="210" stroke="#252525" strokeWidth="1.4" strokeOpacity="0.3" />
                <line x1="420" y1="0" x2="395" y2="500" stroke="#252525" strokeWidth="1.4" strokeOpacity="0.3" />
                <circle cx="408" cy="226" r="54" fill="none" stroke="#252525" strokeWidth="1" strokeDasharray="4 4" />
                <circle cx="408" cy="226" r="8" fill="#252525" />
              </svg>

              <div className="relative z-10 flex items-center justify-between gap-4">
                <span className="px-4 py-1.5 rounded-full bg-[#F7F5F0] text-[#252525] text-[11px] font-bold tracking-[0.16em] uppercase border border-[#252525]/15">
                  SoHo Flagship Studio
                </span>
                <span className="font-mono text-xs font-semibold text-[#252525]/70 tabular-nums">
                  {STUDIO_CONFIG.contact.mapCoordinates}
                </span>
              </div>

              <div className="relative z-10 bg-[#F7F5F0]/95 backdrop-blur-sm p-6 sm:p-7 rounded-2xl border border-[#252525]/15 max-w-md mt-auto">
                <p className="text-xs font-bold tracking-[0.16em] uppercase text-[#A99B8A] mb-1.5">
                  Material Library &amp; Gallery
                </p>
                <p className="font-serif text-2xl font-bold mb-2">
                  458 Mercer Street, Penthouse Suite
                </p>
                <p className="text-xs text-[#252525]/75 leading-relaxed mb-4">
                  Private client appointments include curated stone, timber, and bespoke upholstery archive reviews in our SoHo showroom.
                </p>
                <a
                  href={`https://maps.google.com/?q=${encodeURIComponent(
                    STUDIO_CONFIG.contact.address
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.14em] uppercase text-[#252525] border-b border-[#252525] pb-1 hover:text-[#A99B8A] hover:border-[#A99B8A] transition-colors"
                >
                  Open in Google Maps
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
